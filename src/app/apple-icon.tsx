import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180
};
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #f97316 0%, #b9380c 100%)',
          borderRadius: 42
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="144" height="144">
          <path
            d="M22 25 C22 20.5 26 20.5 26 16"
            fill="none"
            stroke="#ffffff"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M32 24 C32 19 36 19 36 13.5"
            fill="none"
            stroke="#ffffff"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <path d="M41 25 C41 18.5 46.5 15 51 15.5 C50.5 20.5 47 25 41 25 Z" fill="#bbf7d0" />
          <rect x="13" y="29" width="38" height="4.5" rx="2.25" fill="#ffffff" />
          <path
            d="M15.5 35.5 H48.5 C47.8 45.2 41.2 51 32 51 C22.8 51 16.2 45.2 15.5 35.5 Z"
            fill="#ffffff"
          />
          <rect x="26" y="40.5" width="12" height="3.2" rx="1.6" fill="#c2410c" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
