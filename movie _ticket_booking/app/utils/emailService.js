const nodemailer = require("nodemailer");

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }

  async sendVerificationEmail(email, name, token) {
    const verificationUrl = `${process.env.BASE_URL}/api/auth/verify-email/${token}`;
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: email,
      subject: "Verify Your Email - Movie Booking System",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
          <h2 style="color: #e50914;">Movie Booking System</h2>
          <p>Hi <strong>${name}</strong>,</p>
          <p>Thank you for signing up! Please verify your email by clicking the button below:</p>
          <a href="${verificationUrl}" 
             style="background:#e50914;color:white;padding:12px 24px;text-decoration:none;border-radius:5px;display:inline-block;margin:16px 0;">
            Verify Email
          </a>
          <p>This link will expire in 24 hours.</p>
          <p>If you did not create an account, please ignore this email.</p>
        </div>
      `,
    };
    await this.transporter.sendMail(mailOptions);
  }

  async sendBookingSummaryEmail(email, name, bookings) {
    const tableRows = bookings
      .map(
        (b, i) => `
        <tr style="background:${i % 2 === 0 ? "#f9f9f9" : "#fff"}">
          <td style="padding:8px;border:1px solid #ddd;">${b.bookingReference}</td>
          <td style="padding:8px;border:1px solid #ddd;">${b.movieId?.name || "N/A"}</td>
          <td style="padding:8px;border:1px solid #ddd;">${b.theaterId?.name || "N/A"}</td>
          <td style="padding:8px;border:1px solid #ddd;">${b.showDate?.toDateString()}</td>
          <td style="padding:8px;border:1px solid #ddd;">${b.showTime}</td>
          <td style="padding:8px;border:1px solid #ddd;">${b.numberOfTickets}</td>
          <td style="padding:8px;border:1px solid #ddd;">₹${b.totalAmount}</td>
          <td style="padding:8px;border:1px solid #ddd;color:${b.status === "confirmed" ? "green" : "red"};">${b.status}</td>
        </tr>`
      )
      .join("");

    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: email,
      subject: "Your Booking Summary - Movie Booking System",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 900px; margin: auto;">
          <h2 style="color: #e50914;">Movie Booking System</h2>
          <p>Hi <strong>${name}</strong>, here is your complete booking summary:</p>
          <table style="width:100%;border-collapse:collapse;">
            <thead>
              <tr style="background:#e50914;color:white;">
                <th style="padding:10px;border:1px solid #ddd;">Ref#</th>
                <th style="padding:10px;border:1px solid #ddd;">Movie</th>
                <th style="padding:10px;border:1px solid #ddd;">Theater</th>
                <th style="padding:10px;border:1px solid #ddd;">Date</th>
                <th style="padding:10px;border:1px solid #ddd;">Time</th>
                <th style="padding:10px;border:1px solid #ddd;">Tickets</th>
                <th style="padding:10px;border:1px solid #ddd;">Amount</th>
                <th style="padding:10px;border:1px solid #ddd;">Status</th>
              </tr>
            </thead>
            <tbody>${tableRows}</tbody>
          </table>
          <p style="margin-top:20px;">Thank you for using Movie Booking System!</p>
        </div>
      `,
    };
    await this.transporter.sendMail(mailOptions);
  }
}

module.exports = new EmailService();