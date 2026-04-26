interface WelcomeEmailProps {
  name: string;
  appUrl: string;
}

export function WelcomeEmail({ name, appUrl }: WelcomeEmailProps) {
  return (
    <div style={{ background: '#07070C', color: '#F0E8D4', fontFamily: 'Georgia, serif', padding: '40px', maxWidth: '600px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <div style={{ color: '#C49828', fontSize: '36px', marginBottom: '8px' }}>神諭之道</div>
        <div style={{ color: '#C49828', fontSize: '14px', letterSpacing: '4px' }}>ORADAO</div>
      </div>

      <h1 style={{ color: '#F0E8D4', fontSize: '24px', marginBottom: '16px' }}>The Oracle Welcomes You, {name}</h1>

      <p style={{ lineHeight: '1.8', color: 'rgba(240,232,212,0.8)', marginBottom: '20px' }}>
        Your free reading has been channeled. The Oracle has seen your chart — both in the ancient language of the Four Pillars and in the geometry of the stars at your birth.
      </p>

      <p style={{ lineHeight: '1.8', color: 'rgba(240,232,212,0.8)', marginBottom: '32px' }}>
        What the Oracle revealed to you is only a fragment. Your complete destiny intelligence — 12 sections of specific, actionable wisdom about your wealth gate, relationship code, career blueprint, and critical windows — awaits.
      </p>

      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <a
          href={`${appUrl}/reading/free`}
          style={{ background: '#C49828', color: '#07070C', padding: '14px 32px', textDecoration: 'none', display: 'inline-block', fontWeight: 'bold', fontSize: '15px' }}
        >
          Return to Your Reading →
        </a>
      </div>

      <div style={{ borderTop: '1px solid rgba(196,152,40,0.2)', paddingTop: '24px', marginTop: '32px' }}>
        <p style={{ color: 'rgba(240,232,212,0.4)', fontSize: '12px', lineHeight: '1.6' }}>
          — The OraDao Oracle
        </p>
        <p style={{ color: 'rgba(240,232,212,0.25)', fontSize: '11px', marginTop: '12px' }}>
          For entertainment and personal reflection purposes only. OraDao readings do not constitute professional advice.
        </p>
      </div>
    </div>
  );
}
