 import nodemailer from "nodemailer";

export const sendLoginEmail = async (email, name) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, // App password (NOT normal password)
      },
    });

    await transporter.sendMail({
      from: `"BrainBattle AI" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Login Successful 🚀",
      html: `
        <h2>Hello ${name || "User"} 👋</h2>
        <p>You just logged in successfully to BrainBattle AI.</p>
        <p>If this wasn't you, please reset your password.</p>
      `,
    });

    console.log("Login email sent");
  } catch (error) {
    console.log("Email error:", error);
  }
};