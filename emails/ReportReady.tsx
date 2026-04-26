interface ReportReadyEmailProps {
  name: string;
  reportType: string;
  appUrl: string;
}

export function ReportReadyEmail({ name, reportType, appUrl }: ReportReadyEmailProps) {
  return (
    <div style={{ background: '#07070C', color: '#F0E8D4', fontFamily: 'Georgia, serif', padding: '40px', maxWidth: '600px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <div style={{ color: '#C49828', fontSize: '36px', marginBottom: '8px' }}>神諭之道</div>
      </div>

      <h1 style={{ color: '#C49828', fontSize: '22px', marginBottom: '16px' }}>Your {reportType} Is Ready, {name}</h1>

      <p style={{ lineHeight: '1.8', color: 'rgba(240,232,212,0.8)', marginBottom: '16px' }}>
        The Oracle has completed your complete destiny intelligence report. Twelve sections of specific, ancient wisdom — synthesized from your Four Pillars and Western chart into a unified revelation.
      </p>

      <p style={{ lineHeight: '1.8', color: 'rgba(240,232,212,0.8)', marginBottom: '32px' }}>
        Your Wealth Gate, Relationship Code, Career Blueprint, Da Yun Timeline, 2025–2027 Intelligence, Critical 90-Day Window, and Power Activation Protocol are all waiting.
      </p>

      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <a
          href={`${appUrl}/dashboard`}
          style={{ background: '#C49828', color: '#07070C', padding: '16px 40px', textDecoration: 'none', display: 'inline-block', fontWeight: 'bold', fontSize: '16px' }}
        >
          Read Your Complete Report →
        </a>
      </div>

      <p style={{ color: 'rgba(240,232,212,0.4)', fontSize: '13px', fontStyle: 'italic', textAlign: 'center' }}>
        — The OraDao Oracle
      </p>

      <p style={{ color: 'rgba(240,232,212,0.25)', fontSize: '11px', marginTop: '32px', textAlign: 'center' }}>
        For entertainment and personal reflection purposes only. © OraDao
      </p>
    </div>
  );
}
