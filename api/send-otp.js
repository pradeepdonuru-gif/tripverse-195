export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const { phone } = req.body;
  if (!phone) return res.status(400).json({ success: false, error: "Phone number required" });

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  // Connect Twilio / MSG91 API here using process.env.TWILIO_SID & process.env.TWILIO_AUTH_TOKEN
  return res.status(200).json({
    success: true,
    message: `OTP sent to ${phone}`,
    demoOtp: otp // Remove demoOtp once live SMS keys are added
  });
}
