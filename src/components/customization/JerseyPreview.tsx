import React, { useState } from 'react';
import { Rotate3D } from 'lucide-react';
import { Tilt3DCard } from '@/src/components/common/Tilt3DCard';

interface JerseyPreviewProps {
  baseColor: string;
  accentColor: string;
  teamName: string;
  playerName: string;
  jerseyNumber: string;
  collarStyle: string;
  sleeveStyle: string;
  logoDataUrl?: string;
}

type PreviewView = 'dual' | 'front' | 'back';

function getContrastTextColor(hex: string): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return '#FFFFFF';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.65 ? '#171717' : '#FFFFFF';
}

const JerseySvg: React.FC<{
  side: 'front' | 'back';
  baseColor: string;
  accentColor: string;
  teamName: string;
  playerName: string;
  jerseyNumber: string;
  collarStyle: string;
  sleeveStyle: string;
  logoDataUrl?: string;
  enable3D?: boolean;
  large?: boolean;
}> = ({
  side,
  baseColor,
  accentColor,
  teamName,
  playerName,
  jerseyNumber,
  collarStyle,
  sleeveStyle,
  logoDataUrl,
  enable3D = true,
  large = false,
}) => {
  const isSleeveless = sleeveStyle === 'Sleeveless';
  const isLong = sleeveStyle === 'Full Sleeve';
  const textColor = getContrastTextColor(baseColor);

  const renderSleeves = () => {
    if (isSleeveless) return null;
    if (isLong) {
      return (
        <>
          <path d="M58 58 L14 148 L36 160 L72 96 Z" fill={baseColor} stroke="#171717" strokeOpacity="0.18" strokeWidth="1.5" />
          <path d="M182 58 L226 148 L204 160 L168 96 Z" fill={baseColor} stroke="#171717" strokeOpacity="0.18" strokeWidth="1.5" />
          <path d="M14 148 L36 160 L32 167 L10 155 Z" fill={accentColor} />
          <path d="M226 148 L204 160 L208 167 L230 155 Z" fill={accentColor} />
        </>
      );
    }
    return (
      <>
        <path d="M58 58 L18 102 L42 124 L68 94 Z" fill={baseColor} stroke="#171717" strokeOpacity="0.18" strokeWidth="1.5" />
        <path d="M182 58 L222 102 L198 124 L172 94 Z" fill={baseColor} stroke="#171717" strokeOpacity="0.18" strokeWidth="1.5" />
        <path d="M18 102 L42 124 L37 129 L13 107 Z" fill={accentColor} />
        <path d="M222 102 L198 124 L203 129 L227 107 Z" fill={accentColor} />
      </>
    );
  };

  const renderCollar = () => {
    if (collarStyle === 'Ribbed V-Neck' || collarStyle === 'Classic Polo') {
      return (
        <>
          <path d="M88 38 L120 68 L152 38" fill="none" stroke={accentColor} strokeWidth="7" strokeLinejoin="round" />
          {collarStyle === 'Classic Polo' && (
            <path d="M84 36 L112 58 L120 46 L128 58 L156 36" fill={accentColor} opacity="0.92" />
          )}
        </>
      );
    }
    return (
      <path
        d="M88 38 Q120 62 152 38"
        fill="none"
        stroke={accentColor}
        strokeWidth="7"
        strokeLinecap="round"
      />
    );
  };

  const innerCard = (
    <div
      className={`w-full ${
        large ? 'max-w-[300px]' : 'max-w-[235px]'
      } aspect-[4/5] bg-[#F4F6F8] border border-[#E5E5E5] hover:border-[#B5122B] rounded-xl p-3 flex items-center justify-center relative shadow-[0_14px_34px_rgba(23,23,23,0.1)] transition-colors overflow-hidden`}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(181,18,43,0.08) 0%, transparent 70%)',
        }}
      />
      <svg viewBox="0 0 240 280" className="w-full h-full relative z-10 drop-shadow-[0_12px_16px_rgba(23,23,23,0.18)]">
        {renderSleeves()}
        <path
          d={
            isSleeveless
              ? 'M72 42 L90 38 Q120 56 150 38 L168 42 L172 98 L174 246 L66 246 L68 98 Z'
              : 'M58 58 L90 38 Q120 56 150 38 L182 58 L172 98 L174 246 L66 246 L68 98 Z'
          }
          fill={baseColor}
          stroke="#171717"
          strokeOpacity="0.18"
          strokeWidth="1.5"
        />

        {/* Athletic Side Stripes */}
        <rect x="66" y="102" width="7" height="142" fill={accentColor} opacity="0.9" />
        <rect x="167" y="102" width="7" height="142" fill={accentColor} opacity="0.9" />

        {/* Hem Trim */}
        <rect x="66" y="240" width="108" height="6" fill={accentColor} />

        {/* Collar */}
        {renderCollar()}

        {side === 'front' ? (
          <>
            {logoDataUrl ? (
              <image
                href={logoDataUrl}
                x="132"
                y="72"
                width="26"
                height="26"
                preserveAspectRatio="xMidYMid meet"
              />
            ) : (
              <circle cx="145" cy="84" r="10" fill={accentColor} opacity="0.92" />
            )}

            <text
              x="120"
              y="132"
              textAnchor="middle"
              fill={textColor}
              fontFamily="'Oswald', sans-serif"
              fontWeight="700"
              fontSize="20"
              letterSpacing="1"
            >
              {(teamName || 'YOUR TEAM').slice(0, 14).toUpperCase()}
            </text>

            <text
              x="120"
              y="174"
              textAnchor="middle"
              fill={accentColor}
              fontFamily="'Oswald', sans-serif"
              fontWeight="800"
              fontSize="36"
            >
              {(jerseyNumber || '10').slice(0, 3)}
            </text>
          </>
        ) : (
          <>
            <text
              x="120"
              y="94"
              textAnchor="middle"
              fill={textColor}
              fontFamily="'Oswald', sans-serif"
              fontWeight="700"
              fontSize="18"
              letterSpacing="1.2"
            >
              {(playerName || 'PLAYER').slice(0, 14).toUpperCase()}
            </text>

            <text
              x="120"
              y="178"
              textAnchor="middle"
              fill={textColor}
              stroke={accentColor}
              strokeWidth="1.5"
              fontFamily="'Oswald', sans-serif"
              fontWeight="800"
              fontSize="76"
            >
              {(jerseyNumber || '10').slice(0, 3)}
            </text>
          </>
        )}
      </svg>
    </div>
  );

  return (
    <div className="flex flex-col items-center">
      {enable3D ? (
        <Tilt3DCard intensity={10} className="w-full flex justify-center">
          {innerCard}
        </Tilt3DCard>
      ) : (
        innerCard
      )}
      <span className="text-[11px] font-bold uppercase tracking-widest text-[#414141] mt-2.5">
        {side === 'front' ? 'Front View' : 'Back View'}
      </span>
    </div>
  );
};

export const JerseyPreview: React.FC<JerseyPreviewProps> = (props) => {
  const [enable3D, setEnable3D] = useState(true);
  const [viewMode, setViewMode] = useState<PreviewView>('dual');

  return (
    <div className="bg-[#FFFFFF] text-[#171717] border border-[#E5E5E5] rounded-2xl p-5 sm:p-6 shadow-[0_14px_38px_rgba(23,23,23,0.08)]">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-3.5 border-b border-[#E5E5E5]">
        <div>
          <h2 className="text-xl font-bold text-[#171717] font-display uppercase tracking-wide">
            Live 3D Jersey Preview
          </h2>
          <p className="text-xs text-[#777777]">
            {props.collarStyle} · {props.sleeveStyle}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex items-center bg-[#F4F6F8] border border-[#E5E5E5] rounded-lg p-0.5">
            {(
              [
                { id: 'dual', label: 'Both' },
                { id: 'front', label: 'Front' },
                { id: 'back', label: 'Back' },
              ] as { id: PreviewView; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setViewMode(tab.id)}
                className={`px-2.5 py-1 text-[11px] font-bold uppercase rounded-md transition-colors ${
                  viewMode === tab.id
                    ? 'bg-[#B5122B] text-white'
                    : 'text-[#414141] hover:text-[#171717]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setEnable3D((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-bold uppercase rounded-lg border transition-colors ${
              enable3D
                ? 'bg-[#171717] border-[#171717] text-white'
                : 'bg-[#F4F6F8] border-[#E5E5E5] text-[#414141]'
            }`}
          >
            <Rotate3D className="w-3.5 h-3.5" />
            {enable3D ? '3D' : '2D'}
          </button>
        </div>
      </div>

      {viewMode === 'dual' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 perspective-stage">
          <JerseySvg side="front" enable3D={enable3D} {...props} />
          <JerseySvg side="back" enable3D={enable3D} {...props} />
        </div>
      ) : (
        <div className="flex justify-center perspective-stage py-2">
          <JerseySvg side={viewMode} enable3D={enable3D} large {...props} />
        </div>
      )}
    </div>
  );
};
