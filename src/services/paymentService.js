export async function simulateDeploymentPayment({
  amount = 29,
  currency = "USD",
  delayMs = 1700,
} = {}) {
  await new Promise((resolve) => setTimeout(resolve, delayMs));

  return {
    paymentId: `tmp_${Date.now()}`,
    amount,
    currency,
    status: "paid",
    provider: "temporary-mock-gateway",
    paidAt: new Date().toISOString(),
  };
}
