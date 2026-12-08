import { ImageResponse } from 'next/og';

export const size = {
  width: 96,
  height: 96,
};

export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          borderRadius: '22px',
          border: '3px solid #14b8a6',
          position: 'relative',
        }}
      >
        {/* حرف L يعبر عن Lumina */}
        <span
          style={{
            color: '#ffffff',
            fontSize: 54,
            fontWeight: 900,
            fontFamily: 'sans-serif',
            letterSpacing: '-2px',
          }}
        >
          L
        </span>

        {/* نقطة خضراء مائلة للأزرق تعبر عن الإنجاز والاحترافية */}
        <div
          style={{
            width: 16,
            height: 16,
            borderRadius: '50%',
            background: '#14b8a6',
            position: 'absolute',
            bottom: 18,
            right: 20,
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
