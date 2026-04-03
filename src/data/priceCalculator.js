export const calculateFinalPrice = (
  basePrice,
  deductions,
  bonuses,
  pricingMeta,
  variant
) => {

  let totalDeduction = 0;
  let totalBonus = 0;

  deductions.forEach(d => {
    totalDeduction += d;
  });

  bonuses.forEach(b => {
    totalBonus += b;
  });

  // ✅ Apply maxDeduction from variant
  if (variant?.maxDeduction) {
    totalDeduction = Math.min(totalDeduction, variant.maxDeduction);
  }

  let final = basePrice - totalDeduction + totalBonus;

  // ✅ Never go below min resale value
  if (pricingMeta?.minResaleValue) {
    final = Math.max(final, pricingMeta.minResaleValue);
  }

  // ✅ Absolute safety fallback
  final = Math.max(final, 0);

  return final;
};
