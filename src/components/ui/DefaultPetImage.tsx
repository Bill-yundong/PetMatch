import Image from 'next/image';

interface DefaultPetImageProps {
  type: 'dog' | 'cat';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizes = {
  sm: { width: 48, height: 48 },
  md: { width: 128, height: 128 },
  lg: { width: 256, height: 256 },
};

const dogPlaceholder = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
    <defs>
      <linearGradient id="dogBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#FEF3C7;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#FDE68A;stop-opacity:1" />
      </linearGradient>
      <linearGradient id="dogBody" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#D97706;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#B45309;stop-opacity:1" />
      </linearGradient>
    </defs>
    <rect width="200" height="200" fill="url(#dogBg)" rx="20"/>
    <ellipse cx="100" cy="120" rx="55" ry="45" fill="url(#dogBody)"/>
    <circle cx="100" cy="80" r="45" fill="url(#dogBody)"/>
    <ellipse cx="55" cy="55" rx="20" ry="28" fill="#D97706"/>
    <ellipse cx="145" cy="55" rx="20" ry="28" fill="#D97706"/>
    <ellipse cx="55" cy="55" rx="12" ry="18" fill="#FED7AA"/>
    <ellipse cx="145" cy="55" rx="12" ry="18" fill="#FED7AA"/>
    <circle cx="80" cy="75" r="8" fill="#1F2937"/>
    <circle cx="120" cy="75" r="8" fill="#1F2937"/>
    <circle cx="82" cy="73" r="3" fill="white"/>
    <circle cx="122" cy="73" r="3" fill="white"/>
    <ellipse cx="100" cy="95" rx="10" ry="7" fill="#1F2937"/>
    <path d="M 85 105 Q 100 120 115 105" stroke="#1F2937" stroke-width="2" fill="none"/>
    <circle cx="100" cy="110" r="4" fill="#FCA5A5"/>
  </svg>
`;

const catPlaceholder = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
    <defs>
      <linearGradient id="catBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#FCE7F3;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#FBCFE8;stop-opacity:1" />
      </linearGradient>
      <linearGradient id="catBody" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#8B5CF6;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#7C3AED;stop-opacity:1" />
      </linearGradient>
    </defs>
    <rect width="200" height="200" fill="url(#catBg)" rx="20"/>
    <ellipse cx="100" cy="130" rx="50" ry="40" fill="url(#catBody)"/>
    <circle cx="100" cy="90" r="42" fill="url(#catBody)"/>
    <polygon points="55,35 45,75 75,70" fill="#8B5CF6"/>
    <polygon points="145,35 155,75 125,70" fill="#8B5CF6"/>
    <polygon points="55,40 50,70 70,67" fill="#E9D5FF"/>
    <polygon points="145,40 150,70 130,67" fill="#E9D5FF"/>
    <ellipse cx="80" cy="85" rx="12" ry="14" fill="white"/>
    <ellipse cx="120" cy="85" rx="12" ry="14" fill="white"/>
    <ellipse cx="80" cy="87" rx="6" ry="10" fill="#1F2937"/>
    <ellipse cx="120" cy="87" rx="6" ry="10" fill="#1F2937"/>
    <ellipse cx="78" cy="85" rx="2" ry="4" fill="white"/>
    <ellipse cx="118" cy="85" rx="2" ry="4" fill="white"/>
    <ellipse cx="100" cy="105" rx="8" ry="5" fill="#EC4899"/>
    <path d="M 88 115 Q 100 128 112 115" stroke="#1F2937" stroke-width="2" fill="none"/>
    <path d="M 85 108 L 50 105" stroke="#6B7280" stroke-width="1.5"/>
    <path d="M 85 112 L 48 112" stroke="#6B7280" stroke-width="1.5"/>
    <path d="M 115 108 L 150 105" stroke="#6B7280" stroke-width="1.5"/>
    <path d="M 115 112 L 152 112" stroke="#6B7280" stroke-width="1.5"/>
  </svg>
`;

export function DefaultPetImage({ type, size = 'md', className = '' }: DefaultPetImageProps) {
  const { width, height } = sizes[size];
  const svg = type === 'dog' ? dogPlaceholder : catPlaceholder;
  const svgBase64 = `data:image/svg+xml;base64,${btoa(svg)}`;

  return (
    <Image
      src={svgBase64}
      alt={type === 'dog' ? '默认狗狗图片' : '默认猫咪图片'}
      width={width}
      height={height}
      className={className}
    />
  );
}

export function getDefaultPetImageSrc(type: 'dog' | 'cat') {
  const svg = type === 'dog' ? dogPlaceholder : catPlaceholder;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

export default DefaultPetImage;
