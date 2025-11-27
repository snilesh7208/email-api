const express = require("express");
const transporter = require("../config/mailer");

const router = express.Router();

router.post("/", async (req, res) => {
  const { name, email, message } = req.body;

  try {
    await transporter.sendMail({
      from: process.env.FROM_EMAIL,
      to: process.env.FROM_EMAIL,      // your inbox
      subject: "New Contact Form Submission",
      html: `
        <h3>New Message from Website</h3>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Message:</b> ${message}</p>
      `
    });

    res.json({ success: true, message: "Message sent" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Mail not sent" });
  }
});

module.exports = router;
