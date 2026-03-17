"use client";

import { PetType, PetMood } from "@/lib/types";

interface PetAvatarProps {
  type: PetType;
  mood: PetMood;
  level?: number;
  isAnimating?: boolean;
  className?: string;
}

// === PERRO FANTASY ===
const DogAvatar = ({ mood, level = 1 }: { mood: PetMood; level: number }) => {
  const isEvolved = level >= 10;
  const isMaxEvolved = level >= 25;
  
  const mainColor = isMaxEvolved ? "#D4AF37" : isEvolved ? "#C4956A" : "#B8860B";
  const secondaryColor = isMaxEvolved ? "#FFD700" : isEvolved ? "#DEB887" : "#D2B48C";
  const accentColor = isMaxEvolved ? "#FFF8DC" : "#FAEBD7";
  
  const eyeExpression = {
    happy: { eyeY: 95, pupilSize: 8, sparkle: true, tailWag: true },
    neutral: { eyeY: 100, pupilSize: 7, sparkle: false, tailWag: false },
    tired: { eyeY: 105, pupilSize: 5, sparkle: false, tailWag: false },
  }[mood];

  return (
    <svg viewBox="0 0 200 200" className="w-full h-full">
      <defs>
        <radialGradient id="dogFur" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor={secondaryColor} />
          <stop offset="100%" stopColor={mainColor} />
        </radialGradient>
        <radialGradient id="dogNose" cx="30%" cy="30%" r="50%">
          <stop offset="0%" stopColor="#4a4a4a" />
          <stop offset="100%" stopColor="#1a1a1a" />
        </radialGradient>
        <filter id="dogShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.2"/>
        </filter>
        {isMaxEvolved && (
          <filter id="dogGlow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        )}
      </defs>
      
      <g filter="url(#dogShadow)" className="animate-breathe">
        <ellipse 
          cx="160" cy="140" rx="20" ry="8" 
          fill={mainColor}
          className={eyeExpression.tailWag ? "animate-wag" : ""}
          style={{ transformOrigin: "140px 140px" }}
        />
        
        <ellipse cx="100" cy="150" rx="50" ry="35" fill="url(#dogFur)" />
        
        <ellipse cx="65" cy="175" rx="12" ry="18" fill={mainColor} />
        <ellipse cx="135" cy="175" rx="12" ry="18" fill={mainColor} />
        
        <ellipse cx="75" cy="170" rx="10" ry="20" fill={secondaryColor} />
        <ellipse cx="125" cy="170" rx="10" ry="20" fill={secondaryColor} />
        
        <ellipse cx="100" cy="90" rx="45" ry="40" fill="url(#dogFur)" />
        
        <ellipse cx="55" cy="70" rx="18" ry="30" fill={mainColor} 
          transform="rotate(-15, 55, 70)" />
        <ellipse cx="145" cy="70" rx="18" ry="30" fill={mainColor} 
          transform="rotate(15, 145, 70)" />
        <ellipse cx="55" cy="72" rx="10" ry="18" fill="#FFB6C1" 
          transform="rotate(-15, 55, 72)" opacity="0.7" />
        <ellipse cx="145" cy="72" rx="10" ry="18" fill="#FFB6C1" 
          transform="rotate(15, 145, 72)" opacity="0.7" />
        
        <ellipse cx="100" cy="105" rx="25" ry="20" fill={accentColor} />
        
        <g>
          <ellipse cx="78" cy={eyeExpression.eyeY} rx="12" ry={mood === "tired" ? 6 : 10} fill="white" />
          <ellipse cx="122" cy={eyeExpression.eyeY} rx="12" ry={mood === "tired" ? 6 : 10} fill="white" />
          
          {mood !== "happy" && (
            <>
              <circle cx="80" cy={eyeExpression.eyeY} r={eyeExpression.pupilSize} fill="#3D2314" />
              <circle cx="124" cy={eyeExpression.eyeY} r={eyeExpression.pupilSize} fill="#3D2314" />
              <circle cx="83" cy={eyeExpression.eyeY - 2} r="2" fill="white" />
              <circle cx="127" cy={eyeExpression.eyeY - 2} r="2" fill="white" />
            </>
          )}
          
          {mood === "happy" && (
            <>
              <path d="M 66 95 Q 78 85 90 95" stroke="#3D2314" strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M 110 95 Q 122 85 134 95" stroke="#3D2314" strokeWidth="3" fill="none" strokeLinecap="round" />
            </>
          )}
          
          {eyeExpression.sparkle && (
            <>
              <circle cx="60" cy="80" r="2" fill="#FFD700" className="animate-sparkle" />
              <circle cx="140" cy="80" r="2" fill="#FFD700" className="animate-sparkle" style={{ animationDelay: "0.3s" }} />
            </>
          )}
        </g>
        
        <ellipse cx="100" cy="112" rx="8" ry="6" fill="url(#dogNose)" />
        
        {mood === "happy" ? (
          <path d="M 88 120 Q 100 132 112 120" stroke="#3D2314" strokeWidth="2" fill="none" strokeLinecap="round" />
        ) : mood === "tired" ? (
          <path d="M 92 122 Q 100 120 108 122" stroke="#3D2314" strokeWidth="2" fill="none" strokeLinecap="round" />
        ) : (
          <path d="M 92 122 Q 100 126 108 122" stroke="#3D2314" strokeWidth="2" fill="none" strokeLinecap="round" />
        )}
        
        {mood === "happy" && (
          <ellipse cx="100" cy="128" rx="6" ry="8" fill="#FF7B9C" />
        )}
        
        {isMaxEvolved && (
          <g filter="url(#dogGlow)">
            <polygon points="100,35 105,50 120,50 108,60 113,75 100,65 87,75 92,60 80,50 95,50" 
              fill="#FFD700" stroke="#DAA520" strokeWidth="1" />
          </g>
        )}
        
        {isEvolved && !isMaxEvolved && (
          <ellipse cx="100" cy="130" rx="30" ry="5" fill="#8B4513" stroke="#DAA520" strokeWidth="2" />
        )}
      </g>
    </svg>
  );
};

// === GATO FANTASY ===
const CatAvatar = ({ mood, level = 1 }: { mood: PetMood; level: number }) => {
  const isEvolved = level >= 10;
  const isMaxEvolved = level >= 25;
  
  const mainColor = isMaxEvolved ? "#4A4A6A" : isEvolved ? "#6B7B8C" : "#708090";
  const secondaryColor = isMaxEvolved ? "#6A6A8A" : isEvolved ? "#8B9CAD" : "#A9A9A9";
  const eyeColor = isMaxEvolved ? "#9370DB" : isEvolved ? "#6B8E23" : "#90EE90";

  return (
    <svg viewBox="0 0 200 200" className="w-full h-full">
      <defs>
        <radialGradient id="catFur" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor={secondaryColor} />
          <stop offset="100%" stopColor={mainColor} />
        </radialGradient>
        <filter id="catShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.2"/>
        </filter>
      </defs>
      
      <g filter="url(#catShadow)" className="animate-breathe">
        <path 
          d="M 150 150 Q 180 130 175 100 Q 178 80 170 70" 
          stroke={mainColor} 
          strokeWidth="12" 
          fill="none" 
          strokeLinecap="round"
          className={mood === "happy" ? "animate-tail-swish" : ""}
        />
        
        <ellipse cx="100" cy="155" rx="45" ry="30" fill="url(#catFur)" />
        
        <ellipse cx="70" cy="175" rx="10" ry="18" fill={mainColor} />
        <ellipse cx="130" cy="175" rx="10" ry="18" fill={mainColor} />
        
        <ellipse cx="100" cy="145" rx="25" ry="20" fill={secondaryColor} />
        
        <ellipse cx="100" cy="85" rx="40" ry="35" fill="url(#catFur)" />
        
        <polygon points="55,70 70,30 85,70" fill={mainColor} />
        <polygon points="115,70 130,30 145,70" fill={mainColor} />
        <polygon points="62,68 70,40 78,68" fill="#FFB6C1" opacity="0.6" />
        <polygon points="122,68 130,40 138,68" fill="#FFB6C1" opacity="0.6" />
        
        <g>
          {mood === "happy" ? (
            <>
              <path d="M 70 85 Q 82 75 94 85" stroke="#2D2D2D" strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M 106 85 Q 118 75 130 85" stroke="#2D2D2D" strokeWidth="3" fill="none" strokeLinecap="round" />
            </>
          ) : (
            <>
              <ellipse cx="82" cy="85" rx="10" ry={mood === "tired" ? 6 : 12} fill={eyeColor} />
              <ellipse cx="118" cy="85" rx="10" ry={mood === "tired" ? 6 : 12} fill={eyeColor} />
              <ellipse cx="82" cy="85" rx="3" ry={mood === "tired" ? 4 : 10} fill="#1a1a1a" />
              <ellipse cx="118" cy="85" rx="3" ry={mood === "tired" ? 4 : 10} fill="#1a1a1a" />
            </>
          )}
        </g>
        
        <polygon points="100,98 95,105 105,105" fill="#FFB6C1" />
        
        <path d="M 100 105 L 100 110" stroke="#2D2D2D" strokeWidth="1.5" />
        <path d="M 100 110 Q 92 118 88 115" stroke="#2D2D2D" strokeWidth="1.5" fill="none" />
        <path d="M 100 110 Q 108 118 112 115" stroke="#2D2D2D" strokeWidth="1.5" fill="none" />
        
        <g stroke={secondaryColor} strokeWidth="1.5">
          <line x1="35" y1="95" x2="65" y2="100" />
          <line x1="35" y1="105" x2="65" y2="105" />
          <line x1="35" y1="115" x2="65" y2="110" />
          <line x1="165" y1="95" x2="135" y2="100" />
          <line x1="165" y1="105" x2="135" y2="105" />
          <line x1="165" y1="115" x2="135" y2="110" />
        </g>
        
        {isMaxEvolved && (
          <g>
            <circle cx="100" cy="90" r="55" fill="none" stroke="#9370DB" strokeWidth="2" opacity="0.5" className="animate-pulse-slow" />
            <circle cx="60" cy="50" r="3" fill="#E6E6FA" className="animate-sparkle" />
            <circle cx="140" cy="50" r="3" fill="#E6E6FA" className="animate-sparkle" style={{ animationDelay: "0.5s" }} />
          </g>
        )}
        
        {isEvolved && !isMaxEvolved && (
          <g>
            <ellipse cx="100" cy="125" rx="25" ry="4" fill="#8B0000" />
            <circle cx="100" cy="132" r="6" fill="#FFD700" />
          </g>
        )}
      </g>
    </svg>
  );
};

// === CONEJO FANTASY ===
const RabbitAvatar = ({ mood, level = 1 }: { mood: PetMood; level: number }) => {
  const isEvolved = level >= 10;
  const isMaxEvolved = level >= 25;
  
  const mainColor = isMaxEvolved ? "#F5F5DC" : isEvolved ? "#E8DCC8" : "#D2B48C";
  const secondaryColor = isMaxEvolved ? "#FFFAF0" : isEvolved ? "#FAF0E6" : "#F5DEB3";

  return (
    <svg viewBox="0 0 200 200" className="w-full h-full">
      <defs>
        <radialGradient id="rabbitFur" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor={secondaryColor} />
          <stop offset="100%" stopColor={mainColor} />
        </radialGradient>
        <filter id="rabbitShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.15"/>
        </filter>
      </defs>
      
      <g filter="url(#rabbitShadow)" className="animate-breathe">
        <ellipse cx="70" cy="40" rx="12" ry="40" fill="url(#rabbitFur)" 
          transform="rotate(-10, 70, 60)" 
          className={mood === "happy" ? "animate-ear-twitch" : ""} />
        <ellipse cx="130" cy="40" rx="12" ry="40" fill="url(#rabbitFur)" 
          transform="rotate(10, 130, 60)"
          className={mood === "happy" ? "animate-ear-twitch" : ""}
          style={{ animationDelay: "0.2s" }} />
        <ellipse cx="70" cy="40" rx="6" ry="30" fill="#FFB6C1" opacity="0.6"
          transform="rotate(-10, 70, 60)" />
        <ellipse cx="130" cy="40" rx="6" ry="30" fill="#FFB6C1" opacity="0.6"
          transform="rotate(10, 130, 60)" />
        
        <ellipse cx="100" cy="155" rx="40" ry="35" fill="url(#rabbitFur)" />
        
        <circle cx="145" cy="160" r="12" fill={secondaryColor} />
        
        <ellipse cx="75" cy="180" rx="15" ry="10" fill={mainColor} />
        <ellipse cx="125" cy="180" rx="15" ry="10" fill={mainColor} />
        
        <ellipse cx="100" cy="100" rx="38" ry="35" fill="url(#rabbitFur)" />
        
        <ellipse cx="65" cy="110" rx="15" ry="12" fill={secondaryColor} />
        <ellipse cx="135" cy="110" rx="15" ry="12" fill={secondaryColor} />
        
        {mood === "happy" ? (
          <>
            <path d="M 75 95 Q 85 87 95 95" stroke="#5D4037" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 105 95 Q 115 87 125 95" stroke="#5D4037" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx="85" cy="95" rx="8" ry={mood === "tired" ? 5 : 9} fill="#5D4037" />
            <ellipse cx="115" cy="95" rx="8" ry={mood === "tired" ? 5 : 9} fill="#5D4037" />
            <circle cx="87" cy="93" r="2.5" fill="white" />
            <circle cx="117" cy="93" r="2.5" fill="white" />
          </>
        )}
        
        <ellipse cx="100" cy="112" rx="6" ry="5" fill="#FFB6C1" className="animate-nose-twitch" />
        
        <path d="M 100 117 L 100 122" stroke="#8B7355" strokeWidth="1.5" />
        <path d="M 100 122 Q 94 128 90 126" stroke="#8B7355" strokeWidth="1.5" fill="none" />
        <path d="M 100 122 Q 106 128 110 126" stroke="#8B7355" strokeWidth="1.5" fill="none" />
        
        <g stroke="#C4B7A6" strokeWidth="1">
          <line x1="40" y1="108" x2="70" y2="112" />
          <line x1="40" y1="118" x2="70" y2="118" />
          <line x1="160" y1="108" x2="130" y2="112" />
          <line x1="160" y1="118" x2="130" y2="118" />
        </g>
        
        {isMaxEvolved && (
          <g>
            <circle cx="60" cy="55" r="8" fill="#FFB7C5" />
            <circle cx="60" cy="55" r="4" fill="#FFD700" />
            <circle cx="145" cy="60" r="6" fill="#87CEEB" />
            <circle cx="145" cy="60" r="3" fill="#FFD700" />
          </g>
        )}
        
        {isEvolved && !isMaxEvolved && (
          <g>
            <ellipse cx="70" cy="75" rx="8" ry="5" fill="#FF69B4" transform="rotate(-30, 70, 75)" />
            <ellipse cx="70" cy="75" rx="8" ry="5" fill="#FF69B4" transform="rotate(30, 70, 75)" />
            <circle cx="70" cy="75" r="3" fill="#FF1493" />
          </g>
        )}
      </g>
    </svg>
  );
};

// === HÁMSTER FANTASY ===
const HamsterAvatar = ({ mood, level = 1 }: { mood: PetMood; level: number }) => {
  const isEvolved = level >= 10;
  const isMaxEvolved = level >= 25;
  
  const mainColor = isMaxEvolved ? "#F4A460" : isEvolved ? "#DEB887" : "#D2691E";
  const secondaryColor = isMaxEvolved ? "#FFDAB9" : isEvolved ? "#FFE4C4" : "#F5DEB3";

  return (
    <svg viewBox="0 0 200 200" className="w-full h-full">
      <defs>
        <radialGradient id="hamsterFur" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor={secondaryColor} />
          <stop offset="100%" stopColor={mainColor} />
        </radialGradient>
        <filter id="hamsterShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.2"/>
        </filter>
      </defs>
      
      <g filter="url(#hamsterShadow)" className="animate-breathe">
        <ellipse cx="100" cy="140" rx="50" ry="45" fill="url(#hamsterFur)" />
        
        <ellipse cx="100" cy="150" rx="30" ry="28" fill={secondaryColor} />
        
        <ellipse cx="65" cy="175" rx="12" ry="8" fill={mainColor} />
        <ellipse cx="135" cy="175" rx="12" ry="8" fill={mainColor} />
        <ellipse cx="60" cy="150" rx="8" ry="12" fill={mainColor} />
        <ellipse cx="140" cy="150" rx="8" ry="12" fill={mainColor} />
        
        <ellipse cx="100" cy="85" rx="42" ry="38" fill="url(#hamsterFur)" />
        
        <circle cx="60" cy="55" r="14" fill={mainColor} />
        <circle cx="140" cy="55" r="14" fill={mainColor} />
        <circle cx="60" cy="55" r="8" fill="#FFB6C1" opacity="0.6" />
        <circle cx="140" cy="55" r="8" fill="#FFB6C1" opacity="0.6" />
        
        <ellipse cx="55" cy="95" rx="22" ry="18" fill={secondaryColor} 
          className={mood === "happy" ? "animate-cheek-puff" : ""} />
        <ellipse cx="145" cy="95" rx="22" ry="18" fill={secondaryColor}
          className={mood === "happy" ? "animate-cheek-puff" : ""}
          style={{ animationDelay: "0.3s" }} />
        
        {mood === "happy" ? (
          <>
            <path d="M 80 80 Q 88 73 96 80" stroke="#1a1a1a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 104 80 Q 112 73 120 80" stroke="#1a1a1a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="88" cy="80" r={mood === "tired" ? 4 : 6} fill="#1a1a1a" />
            <circle cx="112" cy="80" r={mood === "tired" ? 4 : 6} fill="#1a1a1a" />
            <circle cx="90" cy="78" r="2" fill="white" />
            <circle cx="114" cy="78" r="2" fill="white" />
          </>
        )}
        
        <circle cx="100" cy="95" r="5" fill="#FF9999" />
        
        <path d="M 95 102 Q 100 108 105 102" stroke="#8B4513" strokeWidth="1.5" fill="none" />
        
        <rect x="96" y="103" width="8" height="6" rx="1" fill="white" stroke="#ddd" strokeWidth="0.5" />
        
        <g stroke="#A0522D" strokeWidth="1">
          <line x1="40" y1="90" x2="60" y2="95" />
          <line x1="40" y1="100" x2="60" y2="100" />
          <line x1="160" y1="90" x2="140" y2="95" />
          <line x1="160" y1="100" x2="140" y2="100" />
        </g>
        
        {isMaxEvolved && (
          <g className="animate-float">
            <ellipse cx="100" cy="45" rx="8" ry="12" fill="#F4A460" />
            <path d="M 100 33 Q 105 28 100 23" stroke="#228B22" strokeWidth="2" fill="none" />
          </g>
        )}
        
        {isEvolved && !isMaxEvolved && (
          <circle cx="165" cy="165" r="20" fill="none" stroke="#FFD700" strokeWidth="3" />
        )}
      </g>
    </svg>
  );
};

// === PÁJARO FANTASY ===
const BirdAvatar = ({ mood, level = 1 }: { mood: PetMood; level: number }) => {
  const isEvolved = level >= 10;
  const isMaxEvolved = level >= 25;
  
  const mainColor = isMaxEvolved ? "#4169E1" : isEvolved ? "#5F9EA0" : "#87CEEB";
  const secondaryColor = isMaxEvolved ? "#6495ED" : isEvolved ? "#7FFFD4" : "#B0E0E6";
  const accentColor = isMaxEvolved ? "#FFD700" : isEvolved ? "#FFA500" : "#FF6347";

  return (
    <svg viewBox="0 0 200 200" className="w-full h-full">
      <defs>
        <radialGradient id="birdFeathers" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor={secondaryColor} />
          <stop offset="100%" stopColor={mainColor} />
        </radialGradient>
        <filter id="birdShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.2"/>
        </filter>
      </defs>
      
      <g filter="url(#birdShadow)" className="animate-breathe">
        <g className={mood === "happy" ? "animate-tail-fan" : ""} style={{ transformOrigin: "100px 160px" }}>
          <ellipse cx="100" cy="175" rx="8" ry="20" fill={mainColor} transform="rotate(-20, 100, 175)" />
          <ellipse cx="100" cy="175" rx="8" ry="20" fill={mainColor} />
          <ellipse cx="100" cy="175" rx="8" ry="20" fill={mainColor} transform="rotate(20, 100, 175)" />
        </g>
        
        <ellipse cx="100" cy="130" rx="35" ry="40" fill="url(#birdFeathers)" />
        
        <ellipse cx="60" cy="130" rx="15" ry="30" fill={mainColor} 
          className={mood === "happy" ? "animate-wing-flap" : ""}
          style={{ transformOrigin: "75px 130px" }} />
        <ellipse cx="140" cy="130" rx="15" ry="30" fill={mainColor}
          className={mood === "happy" ? "animate-wing-flap-reverse" : ""}
          style={{ transformOrigin: "125px 130px" }} />
        
        <ellipse cx="100" cy="140" rx="22" ry="25" fill={secondaryColor} />
        
        <g fill="#FFA500">
          <rect x="85" y="168" width="4" height="15" rx="2" />
          <rect x="111" y="168" width="4" height="15" rx="2" />
          <ellipse cx="82" cy="183" rx="5" ry="3" />
          <ellipse cx="92" cy="183" rx="5" ry="3" />
          <ellipse cx="108" cy="183" rx="5" ry="3" />
          <ellipse cx="118" cy="183" rx="5" ry="3" />
        </g>
        
        <circle cx="100" cy="70" r="35" fill="url(#birdFeathers)" />
        
        <g fill={accentColor}>
          <ellipse cx="100" cy="38" rx="5" ry="15" />
          <ellipse cx="90" cy="42" rx="4" ry="12" transform="rotate(-15, 90, 42)" />
          <ellipse cx="110" cy="42" rx="4" ry="12" transform="rotate(15, 110, 42)" />
        </g>
        
        {mood === "happy" ? (
          <>
            <path d="M 80 65 Q 88 58 96 65" stroke="#1a1a1a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 104 65 Q 112 58 120 65" stroke="#1a1a1a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="88" cy="65" r={mood === "tired" ? 5 : 8} fill="white" />
            <circle cx="112" cy="65" r={mood === "tired" ? 5 : 8} fill="white" />
            <circle cx="88" cy="65" r={mood === "tired" ? 3 : 5} fill="#1a1a1a" />
            <circle cx="112" cy="65" r={mood === "tired" ? 3 : 5} fill="#1a1a1a" />
            <circle cx="90" cy="63" r="2" fill="white" />
            <circle cx="114" cy="63" r="2" fill="white" />
          </>
        )}
        
        <circle cx="70" cy="75" r="8" fill="#FFB6C1" opacity="0.5" />
        <circle cx="130" cy="75" r="8" fill="#FFB6C1" opacity="0.5" />
        
        <polygon points="100,78 90,90 100,95 110,90" fill="#FFA500" />
        <line x1="90" y1="90" x2="110" y2="90" stroke="#FF8C00" strokeWidth="1" />
        
        {isMaxEvolved && (
          <g>
            <polygon points="100,15 103,25 115,25 106,32 109,42 100,35 91,42 94,32 85,25 97,25" 
              fill="#FFD700" stroke="#DAA520" strokeWidth="1" />
            <circle cx="100" cy="25" r="3" fill="#FF6B6B" />
          </g>
        )}
        
        {isEvolved && !isMaxEvolved && (
          <g className="animate-float" fill="#9370DB">
            <text x="145" y="60" fontSize="16">♪</text>
            <text x="155" y="45" fontSize="12">♫</text>
          </g>
        )}
      </g>
    </svg>
  );
};

// === COMPONENTE PRINCIPAL ===
export function PetAvatar({ type, mood, level = 1, isAnimating = false, className = "" }: PetAvatarProps) {
  const avatars: Record<PetType, React.FC<{ mood: PetMood; level: number }>> = {
    dog: DogAvatar,
    cat: CatAvatar,
    rabbit: RabbitAvatar,
    hamster: HamsterAvatar,
    bird: BirdAvatar,
  };

  const Avatar = avatars[type];

  return (
    <div className={`relative ${className} ${isAnimating ? "animate-complete" : ""}`}>
      <Avatar mood={mood} level={level} />
      
      {isAnimating && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-yellow-400 rounded-full animate-particle-1" />
          <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-yellow-400 rounded-full animate-particle-2" />
          <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-yellow-300 rounded-full animate-particle-3" />
          <div className="absolute bottom-1/3 right-1/3 w-1.5 h-1.5 bg-yellow-300 rounded-full animate-particle-4" />
        </div>
      )}
    </div>
  );
}
