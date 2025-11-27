const express = require("express");
const transporter = require("../config/mailer");

const router = express.Router();

router.post("/send", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email)
      return res.status(400).json({ message: "Email required" });

    // generate random 6 digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000);

    // send email
    await transporter.sendMail({
      from: process.env.FROM_EMAIL,
      to: email,
      subject: "Your OTP Code",
      html: `<h2>Your OTP is: <b>${otp}</b></h2>`
    });

    // response
    res.json({ success: true, otp });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Email send failed" });
  }
});

module.exports = router;
