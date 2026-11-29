export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const { gateway, amount, currency, item } = req.body;

  // Replace with live Razorpay or Stripe SDK call using Vercel Environment Variables
  return res.status(200).json({
    success: true,
    gateway,
    referenceId: `TXN_${Date.now()}`,
    amount,
    currency,
    item
  });
}
