import Image from 'next/image';

export function SiteLoadingMark() {
  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 24, padding: 32, textAlign: 'center' }}>
      <Image
        src="/images/mfk-logo-transparent.png"
        alt="MF.Khan International"
        width={1168}
        height={393}
        quality={95}
        sizes="220px"
        priority
        style={{ display: 'block', width: 220, maxWidth: '70vw', height: 'auto' }}
      />
      <p style={{ margin: 0, color: '#c4ac5e', fontFamily: 'Spectral, Georgia, serif', fontSize: 12, lineHeight: 1.6, letterSpacing: '.16em', textTransform: 'uppercase' }}>
        Quality conscious since 1940
      </p>
    </div>
  );
}
