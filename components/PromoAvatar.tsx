
import React from 'react';

interface PromoAvatarProps {
  phase: number; // 0: Input, 1: Scanning, 2: Result
  isTalking?: boolean;
}

export const PromoAvatar: React.FC<PromoAvatarProps> = ({ phase, isTalking }) => {
  return (
    <div className="w-32 h-32 md:w-48 md:h-48 relative transition-all duration-500 hover:scale-105">
      <style>
        {`
          @keyframes talk-cycle {
            0%, 100% { d: path("M85 135 Q 100 135 115 135"); } /* Closed Smile */
            50% { d: path("M85 135 Q 100 165 115 135"); } /* Open O */
          }
          .mouth-active {
            animation: talk-cycle 0.2s infinite ease-in-out;
          }
          @keyframes blink-lid {
            0%, 95% { transform: scaleY(0); }
            100% { transform: scaleY(1); }
          }
          .eye-lid {
            transform-origin: top;
            animation: blink-lid 4s infinite;
          }
        `}
      </style>
      
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-2xl filter"
      >
        <defs>
          {/* SKIN SHADER: Main Green */}
          <radialGradient id="skinGradient" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(100 100) rotate(90) scale(100)">
            <stop stopColor="#86EFAC" /> {/* Light Green Center */}
            <stop offset="0.6" stopColor="#4ADE80" /> /* Base Green */
            <stop offset="1" stopColor="#15803D" /> /* Dark Green Edge */
          </radialGradient>

          {/* BELLY SHADER: Yellow/Lime */}
          <radialGradient id="bellyGradient" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(100 160) rotate(90) scale(50)">
            <stop stopColor="#FEF08A" />
            <stop offset="1" stopColor="#A3E635" />
          </radialGradient>

          {/* EYE SHADER: Glassy Look */}
          <radialGradient id="eyeBallGradient" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(70 70) rotate(90) scale(30)">
            <stop offset="0.8" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#E2E8F0" />
          </radialGradient>

          {/* IRIS SHADER */}
          <radialGradient id="irisGradient" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(70 70) scale(15)">
            <stop stopColor="#000000" />
            <stop offset="0.8" stopColor="#1E293B" />
          </radialGradient>
          
          {/* GOLD SHADER */}
          <linearGradient id="goldGradient" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#FCD34D" />
            <stop offset="0.5" stopColor="#F59E0B" />
            <stop offset="1" stopColor="#B45309" />
          </linearGradient>

          <filter id="glow">
             <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
             <feMerge>
                 <feMergeNode in="coloredBlur"/>
                 <feMergeNode in="SourceGraphic"/>
             </feMerge>
          </filter>
        </defs>

        {/* --- SHADOW --- */}
        <ellipse cx="100" cy="185" rx="70" ry="15" fill="black" fillOpacity="0.3" filter="blur(4px)" />

        {/* --- BODY --- */}
        {/* Main Torso Blob */}
        <path 
           d="M50 140 C 30 180, 170 180, 150 140 C 140 100, 60 100, 50 140" 
           fill="url(#skinGradient)" 
           stroke="#14532D" 
           strokeWidth="1"
        />
        {/* Belly Patch */}
        <ellipse cx="100" cy="155" rx="35" ry="30" fill="url(#bellyGradient)" opacity="0.9" />

        {/* --- HEAD --- */}
        {/* Wide Chibi Head */}
        <ellipse cx="100" cy="95" rx="75" ry="50" fill="url(#skinGradient)" stroke="#166534" strokeWidth="1" />
        
        {/* Blush Cheeks */}
        <ellipse cx="50" cy="110" rx="10" ry="6" fill="#F472B6" opacity="0.4" filter="blur(2px)" />
        <ellipse cx="150" cy="110" rx="10" ry="6" fill="#F472B6" opacity="0.4" filter="blur(2px)" />

        {/* --- EYES (HUGE & GLASSY) --- */}
        <g transform="translate(0, 5)">
            {/* Left Eye */}
            <g>
               <circle cx="60" cy="70" r="32" fill="#15803D" /> {/* Socket */}
               <circle cx="60" cy="70" r="28" fill="url(#eyeBallGradient)" /> {/* Sclera */}
               <circle cx="60" cy="70" r="14" fill="#0F172A" /> {/* Iris */}
               <circle cx="64" cy="64" r="6" fill="white" opacity="0.9" /> {/* Big Shine */}
               <circle cx="54" cy="76" r="3" fill="white" opacity="0.5" /> {/* Small Shine */}
               {/* Eyelid Blink */}
               <path d="M28 70 A 28 28 0 0 1 92 70" fill="#4ADE80" className="eye-lid" />
            </g>

            {/* Right Eye */}
            <g>
               <circle cx="140" cy="70" r="32" fill="#15803D" />
               <circle cx="140" cy="70" r="28" fill="url(#eyeBallGradient)" />
               <circle cx="140" cy="70" r="14" fill="#0F172A" />
               <circle cx="144" cy="64" r="6" fill="white" opacity="0.9" />
               <circle cx="134" cy="76" r="3" fill="white" opacity="0.5" />
               <path d="M108 70 A 28 28 0 0 1 172 70" fill="#4ADE80" className="eye-lid" />
            </g>
        </g>

        {/* --- MOUTH (ANIMATED) --- */}
        {/* Uses CSS animation class active on isTalking */}
        <path 
           className={`${isTalking ? 'mouth-active' : ''} transition-all duration-200`}
           d="M85 135 Q 100 135 115 135" 
           stroke="#064E3B" 
           strokeWidth="4" 
           strokeLinecap="round" 
           fill={isTalking ? "#374151" : "none"}
        />

        {/* --- ACCESSORIES --- */}
        {/* Monocle */}
        <circle cx="140" cy="75" r="30" stroke="url(#goldGradient)" strokeWidth="3" fill="white" fillOpacity="0.15" />
        <path d="M110 75 L 110 120 Q 110 140 100 150" stroke="#F59E0B" strokeWidth="1" fill="none" opacity="0.6" />
        {/* Reflection on glass */}
        <path d="M125 60 L 155 90" stroke="white" strokeWidth="2" opacity="0.3" strokeLinecap="round" />

        {/* Bowtie */}
        <g transform="translate(100, 155)">
           <path d="M-18 -12 L 18 12 L 18 -12 L -18 12 Z" fill="#DC2626" stroke="#991B1B" strokeWidth="1" />
           <circle cx="0" cy="0" r="5" fill="#B91C1C" />
           {/* Highlights on bowtie */}
           <path d="M-10 -5 L -5 0" stroke="white" opacity="0.3" strokeWidth="2" strokeLinecap="round" />
           <path d="M10 -5 L 5 0" stroke="white" opacity="0.3" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* --- HANDS & PROPS --- */}
        <g>
           {phase === 0 && (
             // Resting Hands
             <>
               <ellipse cx="60" cy="160" rx="15" ry="10" fill="#4ADE80" stroke="#166534" />
               <ellipse cx="140" cy="160" rx="15" ry="10" fill="#4ADE80" stroke="#166534" />
             </>
           )}

           {phase === 1 && (
             // Typing Hands (Fast Blur)
             <>
               <ellipse cx="70" cy="155" rx="15" ry="10" fill="#4ADE80" stroke="#166534">
                  <animate attributeName="cy" values="155;165;155" dur="0.1s" repeatCount="indefinite" />
               </ellipse>
               <ellipse cx="130" cy="155" rx="15" ry="10" fill="#4ADE80" stroke="#166534">
                  <animate attributeName="cy" values="165;155;165" dur="0.1s" repeatCount="indefinite" begin="0.05s"/>
               </ellipse>
             </>
           )}

           {phase === 2 && (
             // Holding A+ Sign
             <g transform="translate(160, 120) rotate(-10)">
                <rect x="-10" y="-10" width="60" height="40" fill="white" stroke="#166534" strokeWidth="2" rx="4" />
                <text x="20" y="20" fontSize="30" textAnchor="middle" fill="#16A34A" fontWeight="900">A+</text>
                <circle cx="-10" cy="20" r="10" fill="#4ADE80" stroke="#166534" /> {/* Hand Holding it */}
             </g>
           )}
        </g>
        
        {/* Specular Highlight (Wet Skin Look) */}
        <ellipse cx="80" cy="90" rx="30" ry="15" fill="white" opacity="0.15" transform="rotate(-20)" />

      </svg>
    </div>
  );
};
