
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD
  }
});

async function sendTestEmail() {
  try {
    console.log("Checking Gmail SMTP connection...");

    await transporter.verify();

    console.log("SMTP connection successful!");

    const info = await transporter.sendMail({
      from: `"SMTP Test" <${process.env.GMAIL_USER}>`,
      to: "websinarodistribution@gmail.com",
      subject: "Gmail SMTP Test - Successful",
      text: `
Hello!

This is a test email sent using Gmail SMTP.

Your Node.js email server is working successfully.

Regards,
SMTP Test Server
      `,
      html: `
        <div style="font-family:Arial;padding:20px">
          <h2>Gmail SMTP Test</h2>
          <p>Hello!</p>
          <p>Your Gmail SMTP email sender is working successfully.</p>
          <p>Sent using Node.js and Nodemailer.</p>
          <strong>SMTP Status: Connected</strong>
        </div>
      `
    });

    console.log("Email sent successfully!");
    console.log("Message ID:", info.messageId);

  } catch (error) {
    console.error("Email sending failed:", error.message);
    process.exitCode = 1;
  }
}

sendTestEmail();
