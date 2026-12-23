const https = require("https");
const nodemailer = require("nodemailer");

// Free Render blocks outbound SMTP ports (25, 465, 587), so Gmail SMTP
// cannot send OTP / password-reset mail there. When BREVO_API_KEY is set,
// mail goes through Brevo's HTTPS API instead (free plan, no SMTP ports).
// EMAIL is the verified sender address in Brevo. Without a Brevo key it
// falls back to Gmail SMTP, which works locally and on paid Render.
const sendViaBrevo = (receiverEmail, subject, body) =>
  new Promise((resolve, reject) => {
    const payload = JSON.stringify({
      sender: { name: "Elaura by Elaf", email: process.env.EMAIL },
      to: [{ email: receiverEmail }],
      subject,
      htmlContent: body,
    });

    const req = https.request(
      {
        hostname: "api.brevo.com",
        path: "/v3/smtp/email",
        method: "POST",
        headers: {
          "api-key": process.env.BREVO_API_KEY,
          "Content-Type": "application/json",
          Accept: "application/json",
          "Content-Length": Buffer.byteLength(payload),
        },
      },
      (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => {
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve(data);
          } else {
            reject(
              new Error(
                `Brevo email failed (${res.statusCode}): ${data.slice(0, 300)}`
              )
            );
          }
        });
      }
    );
    req.on("error", reject);
    req.write(payload);
    req.end();
  });

exports.sendMail = async (receiverEmail, subject, body) => {
  if (process.env.BREVO_API_KEY) {
    await sendViaBrevo(receiverEmail, subject, body);
    return;
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL,
      pass: process.env.PASSWORD,
    },
  });

  await transporter.sendMail({
    from: process.env.EMAIL,
    to: receiverEmail,
    subject: subject,
    html: body,
  });
};
