import { NextRequest } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

// Use service role to generate reset link — bypasses Supabase email rate limits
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

    const supabase = getSupabaseAdmin();

    // Generate reset link via admin API — no email sent by Supabase
    const { data, error } = await supabase.auth.admin.generateLink({
      type: 'recovery',
      email: email.trim().toLowerCase(),
      options: {
        // Point directly to reset-password — no callback needed, page handles code exchange
        redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/reset-password`,
      },
    });

    if (error) {
      // Don't reveal whether email exists — always return success to prevent enumeration
      console.error('Generate reset link error:', error.message);
      return Response.json({ success: true });
    }

    const resetUrl = data?.properties?.action_link;
    if (!resetUrl) {
      return Response.json({ success: true });
    }

    // Send via Resend — no rate limits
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
  } catch (error) {
    console.error('Forgot password error:', error);
    // Always return success — never reveal server errors to prevent user enumeration
    return Response.json({ success: true });
  }
}
