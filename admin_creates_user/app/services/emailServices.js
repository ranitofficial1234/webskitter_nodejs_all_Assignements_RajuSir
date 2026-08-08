const transporter = require("../config/mailConfig");

const sendCredentialsMail = async ({ name, email, tempPassword }) => {
  const loginUrl = `${process.env.APP_URL}/login`;

  const htmlBody = `
      <div style="font-family:Arial;padding:20px">
        <h2>Welcome ${name}</h2>
        <p>Your account is created successfully.</p>
  
        <p><b>Email:</b> ${email}</p>
        <p><b>Password:</b> ${tempPassword}</p>
  
        <a href="${loginUrl}">Login Here</a>
  
        <p style="color:red">
          Please change your password after login.
        </p>
      </div>
    `;

  await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to: email,
    subject: `Your Account Credentials - ${process.env.APP_NAME}`,
    html: htmlBody,
  });
};

const sendPasswordResetMail = async ({ name, email, tempPassword }) => {
  const htmlBody = `
      <div style="font-family:Arial;padding:20px">
        <h2>Password Reset</h2>
        <p>Hello ${name}, your password has been reset.</p>
  
        <p><b>Email:</b> ${email}</p>
        <p><b>New Password:</b> ${tempPassword}</p>
  
        <p style="color:red">
          Please login and update your password immediately.
        </p>
      </div>
    `;

  await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to: email,
    subject: `Password Reset - ${process.env.APP_NAME}`,
    html: htmlBody,
  });
};

module.exports = {
  sendCredentialsMail,
  sendPasswordResetMail,
};
