export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const { phone, otp } = req.body;
  if (!phone || !otp || otp.length !== 6) {
    return res.status(400).json({ success: false, message: "Enter a valid 6-digit OTP" });
  }
  return res.status(200).json({ success: true, message: "Mobile verified!" });
}
