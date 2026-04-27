import { NextRequest } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

function getSupabaseAdmin() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } },
  );
}

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();
    if (!email?.trim()) {
      return Response.json({ error: 'Email is required.' }, { status: 400 });
    }

    const cleanEmail = email.trim().toLowerCase();
    const supabase = getSupabaseAdmin();

    // Generate OTP token — no redirectTo needed, no Supabase redirect URL validation
    const { data, error } = await supabase.auth.admin.generateLink({
      type: 'recovery',
      email: cleanEmail,
    });

    if (error || !data?.properties?.email_otp) {
      console.error('Generate OTP error:', error?.message);
      // Always return success — never reveal whether email exists
      return Response.json({ success: true });
    }

    // Build our own reset URL with the OTP token — completely bypasses Supabase redirects
    const token = data.properties.email_otp;
    const encodedEmail = encodeURIComponent(cleanEmail);
    const resetUrl = `https://oradao.com/reset-password?token=${encodeURIComponent(token)}&email=${encodedEmail}`;

    await resend.emails.send({
      from: process.env.EMAIL_FROM ?? 'oracle@oradao.com',
      to: email,
      subject: 'Reset your OraDao password',
      html: `
<div style="background:#07070C;color:#F0E8D4;font-family:Georgia,serif;padding:40px;max-width:600px;margin:0 auto;">

  <div style="text-align:center;margin-bottom:32px;">
    <div style="color:#C49828;font-size:32px;margin-bottom:4px;">神諭之道</div>
    <div style="color:rgba(240,232,212,0.5);font-size:12px;letter-spacing:4px;">ORADAO</div>
  </div>

  <h2 style="color:#C49828;font-size:20px;margin-bottom:16px;font-weight:400;">
    Reset Your Password
  </h2>

  <p style="line-height:1.8;color:rgba(240,232,212,0.85);margin-bottom:16px;">
    The Oracle received your request to reset the password for your OraDao account.
  </p>

  <p style="line-height:1.8;color:rgba(240,232,212,0.85);margin-bottom:32px;">
    Click the button below to set a new password. This link expires in 1 hour.
  </p>

  <div style="text-align:center;margin-bottom:32px;">
    <a href="${resetUrl}"
       style="background:#C49828;color:#07070C;padding:14px 36px;text-decoration:none;display:inline-block;font-weight:bold;font-size:15px;letter-spacing:1px;">
      Reset My Password →
    </a>
  </div>

  <p style="color:rgba(240,232,212,0.45);font-size:12px;line-height:1.6;margin-bottom:8px;">
    If you didn't request this, ignore this email — your password will not change.
  </p>

  <div style="border-top:1px solid rgba(196,152,40,0.15);padding-top:20px;margin-top:24px;text-align:center;">
    <p style="color:rgba(240,232,212,0.3);font-size:11px;">
      For entertainment and personal reflection purposes only. © OraDao
    </p>
  </div>

</div>`,
    });

    return Response.json({ success: true });
  } catch (err) {
    console.error('Forgot password error:', err);
    return Response.json({ success: true });
  }
}
