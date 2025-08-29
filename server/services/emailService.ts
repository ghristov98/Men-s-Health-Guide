
import crypto from "crypto";

export function generateVerificationToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

export function getVerificationTokenExpiry(): Date {
  const expiry = new Date();
  expiry.setHours(expiry.getHours() + 24); // 24 hours from now
  return expiry;
}

export async function sendVerificationEmail(email: string, token: string, baseUrl: string): Promise<void> {
  const verificationUrl = `${baseUrl}/api/verify-email?token=${token}`;
  
  // For development, we'll just log the verification URL
  // In production, you'd use a service like SendGrid, Mailgun, or Nodemailer with SMTP
  console.log(`
=== EMAIL VERIFICATION ===
To: ${email}
Subject: Verify your email address

Please click the following link to verify your email address:
${verificationUrl}

This link will expire in 24 hours.
=== END EMAIL ===
  `);
  
  // TODO: Replace with actual email sending service
  // Example with nodemailer:
  // const transporter = nodemailer.createTransporter({...});
  // await transporter.sendMail({
  //   from: process.env.FROM_EMAIL,
  //   to: email,
  //   subject: 'Verify your email address',
  //   html: `<p>Please click <a href="${verificationUrl}">here</a> to verify your email.</p>`
  // });
}
