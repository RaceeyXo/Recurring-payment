#![no_std]
// `create` takes eight arguments. The lint also fires on client code that
// `#[contractimpl]` generates from it, which a function-level allow cannot reach.
#![allow(clippy::too_many_arguments)]
//! Recurring payments on Soroban.
//!
//! A subscriber approves this contract to spend a capped amount of a token,
//! then creates a subscription: `amount` to `merchant` every `period_secs`.
//! Anyone (usually the merchant or a keeper bot) can call `charge` once a
//! payment is due. Missed periods are forfeited, never back-charged.
//! Either party can cancel at any time.

use soroban_sdk::{
    contract, contracterror, contractimpl, contracttype, symbol_short, token, Address, Env,
};

const DAY_IN_LEDGERS: u32 = 17_280;
const BUMP_AMOUNT: u32 = 30 * DAY_IN_LEDGERS;
const BUMP_THRESHOLD: u32 = BUMP_AMOUNT - DAY_IN_LEDGERS;

#[contracterror]
#[derive(Copy, Clone, Debug, Eq, PartialEq, PartialOrd, Ord)]
#[repr(u32)]
pub enum Error {
    NotFound = 1,
    Inactive = 2,
    NotDue = 3,
    InvalidAmount = 4,
    InvalidPeriod = 5,
    Unauthorized = 6,
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Subscription {
    pub subscriber: Address,
    pub merchant: Address,
    pub token: Address,
    pub amount: i128,
    pub period_secs: u64,
    pub next_charge_at: u64,
    pub active: bool,
}

#[contracttype]
pub enum DataKey {
    NextId,
    Sub(u64),
}

#[contract]
pub struct RecurringPayments;

#[contractimpl]
impl RecurringPayments {
    /// Create a subscription and approve this contract to spend up to
    /// `allowance` of `token` from the subscriber until
    /// `allowance_expiration_ledger`. Returns the subscription id.
    pub fn create(
        env: Env,
        subscriber: Address,
        merchant: Address,
        token: Address,
        amount: i128,
        period_secs: u64,
        first_charge_at: u64,
        allowance: i128,
        allowance_expiration_ledger: u32,
    ) -> Result<u64, Error> {
        subscriber.require_auth();
        if amount <= 0 || allowance < amount {
            return Err(Error::InvalidAmount);
        }
        if period_secs == 0 {
            return Err(Error::InvalidPeriod);
        }

        token::Client::new(&env, &token).approve(
            &subscriber,
            &env.current_contract_address(),
            &allowance,
            &allowance_expiration_ledger,
        );

        let id: u64 = env.storage().instance().get(&DataKey::NextId).unwrap_or(0);
        env.storage().instance().set(&DataKey::NextId, &(id + 1));
        env.storage()
            .instance()
            .extend_ttl(BUMP_THRESHOLD, BUMP_AMOUNT);

        let sub = Subscription {
            subscriber: subscriber.clone(),
            merchant: merchant.clone(),
            token,
            amount,
            period_secs,
            next_charge_at: first_charge_at,
            active: true,
        };
        save(&env, id, &sub);

        env.events().publish(
            (symbol_short!("created"), id),
            (subscriber, merchant, amount, period_secs),
        );
        Ok(id)
    }

    /// Collect one due payment. Callable by anyone; funds always go to the
    /// merchant. Returns the timestamp of the next charge.
    pub fn charge(env: Env, id: u64) -> Result<u64, Error> {
        let mut sub = load(&env, id)?;
        if !sub.active {
            return Err(Error::Inactive);
        }
        let now = env.ledger().timestamp();
        if now < sub.next_charge_at {
            return Err(Error::NotDue);
        }

        token::Client::new(&env, &sub.token).transfer_from(
            &env.current_contract_address(),
            &sub.subscriber,
            &sub.merchant,
            &sub.amount,
        );

        // Skip past every period that has already started, so a late call
        // collects exactly one payment and never back-charges.
        let elapsed = (now - sub.next_charge_at) / sub.period_secs;
        sub.next_charge_at += (elapsed + 1) * sub.period_secs;
        save(&env, id, &sub);

        env.events().publish(
            (symbol_short!("charged"), id),
            (sub.amount, sub.next_charge_at),
        );
        Ok(sub.next_charge_at)
    }

    /// Cancel a subscription. `caller` must be the subscriber or the merchant.
    pub fn cancel(env: Env, id: u64, caller: Address) -> Result<(), Error> {
        caller.require_auth();
        let mut sub = load(&env, id)?;
        if caller != sub.subscriber && caller != sub.merchant {
            return Err(Error::Unauthorized);
        }
        if !sub.active {
            return Err(Error::Inactive);
        }
        sub.active = false;
        save(&env, id, &sub);
        env.events()
            .publish((symbol_short!("canceled"), id), caller);
        Ok(())
    }

    pub fn get(env: Env, id: u64) -> Result<Subscription, Error> {
        load(&env, id)
    }
}

fn load(env: &Env, id: u64) -> Result<Subscription, Error> {
    env.storage()
        .persistent()
        .get(&DataKey::Sub(id))
        .ok_or(Error::NotFound)
}

fn save(env: &Env, id: u64, sub: &Subscription) {
    let key = DataKey::Sub(id);
    env.storage().persistent().set(&key, sub);
    env.storage()
        .persistent()
        .extend_ttl(&key, BUMP_THRESHOLD, BUMP_AMOUNT);
}

#[cfg(test)]
mod test;
