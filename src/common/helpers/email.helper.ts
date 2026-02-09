// import nodemailer from 'nodemailer';
import * as nodemailer from 'nodemailer';


/* ---------- Gateway configs ---------- */
const cfgMap = {
  666: {
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: { user: "codesquadz.education@gmail.com", pass: "trqpujivzgugnimr"},
    from: "codesquadz.education@gmail.com",
    tls: { rejectUnauthorized: false },   // 👈 disable self-signed cert check

  },
  educrypt: {
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: { user: "codesquadz.education@gmail.com", pass: "trqpujivzgugnimr"},
    from: "codesquadz.education@gmail.com",
    tls: { rejectUnauthorized: false },   // 👈 disable self-signed cert check
  },
};

/* ---------- Dispatcher ---------- */
export async function sendEmail(appId: any, to: string, otp: string, appName = 'App') {
  const id = Number(appId);
  const cfg = cfgMap[id] || cfgMap.educrypt;
  try{
        const transporter = nodemailer.createTransport(cfg);
        const mail = {
            from: cfg.from,
            to,
            subject: `Your ${appName} OTP`,
            text: `Dear user,\n\nPlease use ${otp} as your OTP for ${appName}.\n\nThank You,\nTeam ${appName}`,
        };

    try {
        const info = await transporter.sendMail(mail);
        console.log(`Email sent to ${to} with OTP ${otp}:`, info.messageId);
        return { message: 'Email sent successfully' };
    } catch (err: any) {
        console.error(`Email error to ${to}:`, err.message);
        throw new Error(`Email sending failed: ${err.message}`);
    }
  }catch (err: any) {
    console.error(`Email config error for ${to}:`, err.message);
    throw new Error(`Email config failed: ${err.message}`);
  }

  
}