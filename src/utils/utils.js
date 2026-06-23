export function genreateOtp(){
    return Math.floor(100000 + Math.random() * 90000).toString();
}


export function getOtpHtml(otp){
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>OTP Verification</title>
</head>
<body style="margin:0; padding:0; background-color:#f4f4f4; font-family:Arial, Helvetica, sans-serif;">

    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f4f4f4; padding:40px 0;">
        <tr>
            <td align="center">

                <table width="600" cellpadding="0" cellspacing="0" border="0"
                    style="background:#ffffff; border-radius:12px; overflow:hidden;">

                    <!-- Header -->
                    <tr>
                        <td align="center"
                            style="background:#4F46E5; color:#ffffff; padding:30px;">
                            <h1 style="margin:0;">Verify Your Email</h1>
                        </td>
                    </tr>

                    <!-- Content -->
                    <tr>
                        <td style="padding:40px; color:#333333;">
                            <h2 style="margin-top:0;">Hello {{name}},</h2>

                            <p style="font-size:16px; line-height:1.6;">
                                Thank you for registering. Please use the OTP below to verify your email address.
                            </p>

                            <!-- OTP Box -->
                            <div style="text-align:center; margin:30px 0;">
                                <span
                                    style="display:inline-block; background:#f3f4f6; padding:15px 40px; font-size:32px; font-weight:bold; letter-spacing:8px; border-radius:8px;">
                                    ${otp}
                                </span>
                            </div>

                            <p style="font-size:16px; line-height:1.6;">
                                This OTP will expire in <strong>10 minutes</strong>.
                            </p>

                            <p style="font-size:16px; line-height:1.6;">
                                If you did not request this verification, please ignore this email.
                            </p>

                            <p style="margin-top:30px;">
                                Regards,<br />
                                <strong>Your Company Name</strong>
                            </p>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td align="center"
                            style="background:#f9fafb; padding:20px; color:#6b7280; font-size:14px;">
                            © 2026 Your Company. All rights reserved.
                        </td>
                    </tr>

                </table>

            </td>
        </tr>
    </table>

</body>
</html>`
}