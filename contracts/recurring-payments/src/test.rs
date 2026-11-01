#![cfg(test)]

use super::*;
use soroban_sdk::{
    testutils::{Address as _, Ledger},
    token::{Client as TokenClient, StellarAssetClient},
    Address, Env,
};

const MONTH: u64 = 30 * 24 * 60 * 60;
const START: u64 = 1_000_000;

struct Setup<'a> {
    env: Env,
    client: RecurringPaymentsClient<'a>,
    token: TokenClient<'a>,
    subscriber: Address,
    merchant: Address,
}

fn setup() -> Setup<'static> {
    let env = Env::default();
    env.mock_all_auths();
    env.ledger().with_mut(|l| l.timestamp = START);

    let admin = Address::generate(&env);
    let sac = env.register_stellar_asset_contract_v2(admin);
    let token = TokenClient::new(&env, &sac.address());
    let subscriber = Address::generate(&env);
    let merchant = Address::generate(&env);
    StellarAssetClient::new(&env, &sac.address()).mint(&subscriber, &1_000);

    let contract_id = env.register(RecurringPayments, ());
    let client = RecurringPaymentsClient::new(&env, &contract_id);
    Setup {
        env,
        client,
        token,
        subscriber,
        merchant,
    }
}

fn subscribe(s: &Setup, amount: i128, allowance: i128) -> u64 {
    s.client.create(
        &s.subscriber,
        &s.merchant,
        &s.token.address,
        &amount,
        &MONTH,
        &START,
        &allowance,
        &1_000,
    )
}

fn set_time(env: &Env, t: u64) {
    env.ledger().with_mut(|l| l.timestamp = t);
}

#[test]
fn charges_once_per_period() {
    let s = setup();
    let id = subscribe(&s, 100, 1_000);

    assert_eq!(s.client.charge(&id), START + MONTH);
    assert_eq!(s.token.balance(&s.merchant), 100);

    // Same period again: refused.
    assert_eq!(s.client.try_charge(&id), Err(Ok(Error::NotDue)));

    set_time(&s.env, START + MONTH);
    s.client.charge(&id);
    assert_eq!(s.token.balance(&s.merchant), 200);
    assert_eq!(s.token.balance(&s.subscriber), 800);
}

#[test]
fn late_charge_never_back_charges() {
    let s = setup();
    let id = subscribe(&s, 100, 1_000);

    // Merchant shows up 3.5 periods late: one payment, next due at period 4.
    set_time(&s.env, START + 3 * MONTH + MONTH / 2);
    assert_eq!(s.client.charge(&id), START + 4 * MONTH);
    assert_eq!(s.token.balance(&s.merchant), 100);
    assert_eq!(s.client.try_charge(&id), Err(Ok(Error::NotDue)));
}

#[test]
fn not_due_before_first_charge() {
    let s = setup();
    let id = s.client.create(
        &s.subscriber,
        &s.merchant,
        &s.token.address,
        &100,
        &MONTH,
        &(START + 10),
        &1_000,
        &1_000,
    );
    assert_eq!(s.client.try_charge(&id), Err(Ok(Error::NotDue)));
}

#[test]
fn cancel_stops_charges() {
    let s = setup();
    let id = subscribe(&s, 100, 1_000);
    s.client.cancel(&id, &s.subscriber);
    assert_eq!(s.client.try_charge(&id), Err(Ok(Error::Inactive)));
    assert!(!s.client.get(&id).active);
}

#[test]
fn merchant_can_cancel_stranger_cannot() {
    let s = setup();
    let id = subscribe(&s, 100, 1_000);
    let stranger = Address::generate(&s.env);
    assert_eq!(
        s.client.try_cancel(&id, &stranger),
        Err(Ok(Error::Unauthorized))
    );
    s.client.cancel(&id, &s.merchant);
    assert_eq!(
        s.client.try_cancel(&id, &s.merchant),
        Err(Ok(Error::Inactive))
    );
}

#[test]
fn allowance_caps_total_spend() {
    let s = setup();
    let id = subscribe(&s, 100, 150);
    s.client.charge(&id);
    set_time(&s.env, START + MONTH);
    // Only 50 of the allowance left: the token contract rejects the pull.
    assert!(s.client.try_charge(&id).is_err());
    assert_eq!(s.token.balance(&s.merchant), 100);
}

#[test]
fn rejects_bad_parameters() {
    let s = setup();
    let t = &s.token.address;
    assert_eq!(
        s.client.try_create(
            &s.subscriber,
            &s.merchant,
            t,
            &0,
            &MONTH,
            &START,
            &100,
            &1_000
        ),
        Err(Ok(Error::InvalidAmount))
    );
    assert_eq!(
        s.client.try_create(
            &s.subscriber,
            &s.merchant,
            t,
            &100,
            &MONTH,
            &START,
            &50,
            &1_000
        ),
        Err(Ok(Error::InvalidAmount))
    );
    assert_eq!(
        s.client.try_create(
            &s.subscriber,
            &s.merchant,
            t,
            &100,
            &0,
            &START,
            &100,
            &1_000
        ),
        Err(Ok(Error::InvalidPeriod))
    );
}

#[test]
fn unknown_id() {
    let s = setup();
    assert_eq!(s.client.try_charge(&42), Err(Ok(Error::NotFound)));
}
