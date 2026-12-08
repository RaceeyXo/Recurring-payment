import { type CSSProperties } from "react";

export const parallaxSpeed = (value: number) => ({ "--speed": `${value}px` }) as CSSProperties;
