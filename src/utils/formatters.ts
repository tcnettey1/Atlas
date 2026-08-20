import { University, StudentVerificationState } from '../types';

export interface PriceCalculationResult {
  formattedFinal: string;
  formattedOriginal: string;
  formattedSurcharge: string;
  finalUsd: number;
  originalUsd: number;
  surchargeUsd: number;
  isGracePeriod: boolean;
  pricingLabel: string;
  badgeText: string;
}

export function calculateStudentPrice(
  baseUsdAmount: number,
  studentState?: StudentVerificationState
): { finalUsd: number; surchargeUsd: number; isGracePeriod: boolean } {
  const isVerified = studentState?.isVerifiedStudent ?? true;

  if (isVerified) {
    // Verified students receive 20% Student Discount
    return {
      finalUsd: baseUsdAmount,
      surchargeUsd: 0,
      isGracePeriod: true
    };
  } else {
    // Unverified guest rate (+25% over student price)
    const surcharge = baseUsdAmount * 0.25;
    return {
      finalUsd: baseUsdAmount + surcharge,
      surchargeUsd: surcharge,
      isGracePeriod: false
    };
  }
}

export function formatPrice(
  usdAmount: number,
  university: University,
  studentState?: StudentVerificationState
): string {
  const { finalUsd } = calculateStudentPrice(usdAmount, studentState);
  const rate = university.rateVsUSD || 1;
  const converted = finalUsd * rate;

  if (converted >= 1000) {
    return `${university.symbol}${Math.round(converted).toLocaleString()}`;
  }
  if (converted >= 100) {
    return `${university.symbol}${converted.toFixed(1)}`;
  }
  return `${university.symbol}${converted.toFixed(2)}`;
}

export function formatPriceDetails(
  usdAmount: number,
  university: University,
  studentState?: StudentVerificationState
): PriceCalculationResult {
  const { finalUsd, surchargeUsd, isGracePeriod } = calculateStudentPrice(usdAmount, studentState);
  const rate = university.rateVsUSD || 1;

  const convertAndFormat = (amount: number) => {
    const converted = amount * rate;
    if (converted >= 1000) {
      return `${university.symbol}${Math.round(converted).toLocaleString()}`;
    }
    if (converted >= 100) {
      return `${university.symbol}${converted.toFixed(1)}`;
    }
    return `${university.symbol}${converted.toFixed(2)}`;
  };

  const isVerified = studentState?.isVerifiedStudent ?? true;

  let pricingLabel = '';
  let badgeText = '';

  if (isVerified) {
    pricingLabel = `Verified Student: 20% Discount Applied`;
    badgeText = `20% STUDENT DISCOUNT`;
  } else {
    pricingLabel = `Standard Rate: Verify Student ID for 20% Discount`;
    badgeText = `Standard Rate (Verify for 20% Off)`;
  }

  const standardPriceUsd = isVerified ? usdAmount * 1.25 : finalUsd;

  return {
    formattedFinal: convertAndFormat(finalUsd),
    formattedOriginal: convertAndFormat(standardPriceUsd),
    formattedSurcharge: convertAndFormat(surchargeUsd),
    finalUsd,
    originalUsd: standardPriceUsd,
    surchargeUsd,
    isGracePeriod: isVerified,
    pricingLabel,
    badgeText
  };
}
