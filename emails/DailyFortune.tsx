interface DailyFortuneEmailProps {
  name: string;
  fortuneText: string;
  ganzhi: { stem: string; branch: string; element: string };
  date: string;
  appUrl: string;
}

export function DailyFortuneEmail({ name, fortuneText, ganzhi, date, appUrl }: DailyFortuneEmailProps) {
  return (
    <div style={{ background: '#07070C', color: '#F0E8D4', fontFamily: 'Georgia, serif', padding: '40px', maxWidth: '600px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <div style={{ color: '#C49828', fontSize: '28px', marginBottom: '4px' }}>神諭之道</div>
        <div style={{ color: 'rgba(240,232,212,0.4)', fontSize: '12px' }}>{date}</div>
      </div>

      <div style={{ background: 'rgba(196,152,40,0.05)', border: '1px solid rgba(196,152,40,0.2)', padding: '24px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <div style={{ color: '#C49828', fontSize: '16px', marginBottom: '4px' }}>今日運程</div>
            <div style={{ color: '#F0E8D4', fontSize: '14px' }}>{name}'s Daily Fortune</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ color: '#C49828', fontSize: '24px' }}>{ganzhi.stem}{ganzhi.branch}</div>
            <div style={{ color: '#3D8B6F', fontSize: '11px' }}>{ganzhi.element} Day</div>
          </div>
        </div>
        <p style={{ lineHeight: '1.8', color: 'rgba(240,232,212,0.85)', fontSize: '14px', whiteSpace: 'pre-wrap' }}>
          {fortuneText}
        </p>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <a
          href={`${appUrl}/dashboard`}
          style={{ background: '#C49828', color: '#07070C', padding: '12px 28px', textDecoration: 'none', display: 'inline-block', fontWeight: 'bold', fontSize: '13px' }}
        >
          Open Dashboard →
        </a>
      </div>

      <p style={{ color: 'rgba(240,232,212,0.25)', fontSize: '11px', textAlign: 'center', marginTop: '24px' }}>
        For entertainment and personal reflection purposes only. © OraDao
      </p>
    </div>
  );
}
