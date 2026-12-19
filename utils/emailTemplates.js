export const verificationEmailTemplate = (verificationUrl) => {
  // console.log('Generating email template with URL:', verificationUrl)
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #f9fafb; padding: 40px 20px;">
      
      <!-- Card -->
      <div style="background-color: #ffffff; border-radius: 10px; padding: 40px; text-align: center;">
        
        <!-- Logo -->
        <h1 style="font-size: 28px; font-weight: 700; margin-bottom: 8px;">
          <span style="color: #1E2A6E;">Meet</span>
          <span style="color: #1E2A6E;">nex</span>
        </h1>

        <!-- Title -->
        <h2 style="color: #1E2A6E; font-size: 22px; margin-bottom: 12px;">
          Verify your email
        </h2>

        <!-- Message -->
        <p style="color: #6B7280; font-size: 15px; margin-bottom: 32px;">
          Thanks for signing up! Please verify your email address to activate your Meetnex account.
        </p>

        <!-- Button -->
        <a 
          href="${verificationUrl}" 
          style="
            background-color: #1E2A6E;
            color: #ffffff;
            padding: 14px 40px;
            text-decoration: none;
            border-radius: 50px;
            display: inline-block;
            font-size: 15px;
            font-weight: 600;
          "
        >
          Verify Email
        </a>

        <!-- Expiry -->
        <p style="color: #9CA3AF; font-size: 13px; margin-top: 32px;">
          This link expires in <strong>24 hours</strong>.
        </p>

        <!-- Ignore -->
        <p style="color: #9CA3AF; font-size: 13px;">
          If you did not create an account, you can safely ignore this email.
        </p>

      </div>

      <!-- Footer -->
      <p style="text-align: center; color: #9CA3AF; font-size: 12px; margin-top: 24px;">
        © 2026 Staynex. All rights reserved.
      </p>

    </div>
  `
}