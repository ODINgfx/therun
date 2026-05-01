import { useState, useEffect, useRef, useCallback } from "react";

// ─── Google Fonts ─────────────────────────────────────────────────────────────
const FontLoader = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=DM+Mono:wght@400;500&family=Instrument+Sans:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600;700;800;900&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);
  return null;
};

// ─── DESIGN TOKENS — Ocean Blue on Black ────────────────────────────────────
//  bg       #000000   pure black
//  surface  #131313   card
//  surf2    #1A1A1A   raised / input
//  border   #222222   subtle divider
//  borderL  #333333   hover / active border
//  accent   #00E87B   electric green — THE only brand colour
//  accentL  #33FF99   bright green (gradient end, hover)
//  accentD  #00B85E   deep green (gradient end for depth)
//  text     #FFFFFF
//  muted    #888888
//  dim      #444444
//  red      #FF3333   error / loss only
//  green    #22CC66   success / profit only
//  gold     #E09530   $ labels only
const C = {
  bg:       "#000000",
  surface:  "#131313",
  surf2:    "#1A1A1A",
  border:   "#222222",
  borderL:  "#333333",
  accent:   "#00E87B",
  accentL:  "#33FF99",
  accentD:  "#00B85E",
  accentDim:"#00E87B14",
  // tier shades — still orange family, tiered brightness
  quick:    "#33FF99",
  skill:    "#00E87B",
  hrr:      "#00B85E",
  // semantic only
  red:      "#FF3333",
  green:    "#22CC66",
  gold:     "#E09530",
  goldL:    "#F0B848",
  goldD:    "#A06010",
  text:     "#FFFFFF",
  textSub:  "#BBBBBB",
  muted:    "#888888",
  dim:      "#444444",
};

// ─── SVG Tech Icon Library ────────────────────────────────────────────────────
// Each returns a clean inline SVG — no emojis, all paths
const ICONS = {

  // Eye / View Count — techy iris
  Eye: ({ s=24, col="currentColor" }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <path d="M1 12C1 12 4.5 5 12 5C19.5 5 23 12 23 12C23 12 19.5 19 12 19C4.5 19 1 12 1 12Z" stroke={col} strokeWidth="1.8" strokeLinecap="round"/>
      <circle cx="12" cy="12" r="3" stroke={col} strokeWidth="1.8"/>
      <circle cx="12" cy="12" r="1" fill={col}/>
      <line x1="12" y1="5" x2="12" y2="3" stroke={col} strokeWidth="1.4" strokeLinecap="round"/>
      <line x1="12" y1="21" x2="12" y2="19" stroke={col} strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),

  // Trending up / Follower Growth — jagged line with arrow
  TrendUp: ({ s=24, col="currentColor" }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <polyline points="2,18 8,10 13,14 20,5" stroke={col} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <polyline points="15,5 20,5 20,10" stroke={col} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="2" y1="20" x2="22" y2="20" stroke={col} strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.4"/>
    </svg>
  ),

  // Comment / Engagement Rate — speech bubble with dots
  Chat: ({ s=24, col="currentColor" }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke={col} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="8.5" cy="10" r="1" fill={col}/>
      <circle cx="12" cy="10" r="1" fill={col}/>
      <circle cx="15.5" cy="10" r="1" fill={col}/>
    </svg>
  ),

  // Link / Cross-Platform — chain links
  Link: ({ s=24, col="currentColor" }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <path d="M10 13C10.4295 13.5741 10.9774 14.0491 11.6066 14.3929C12.2357 14.7367 12.9315 14.9411 13.6467 14.9923C14.3618 15.0435 15.0796 14.9402 15.7513 14.6897C16.4231 14.4392 17.0331 14.047 17.54 13.54L20.54 10.54C21.4508 9.59702 21.9548 8.33488 21.9434 7.02498C21.932 5.71507 21.4061 4.46165 20.4791 3.53468C19.5521 2.60771 18.2987 2.08184 16.9888 2.07042C15.6789 2.059 14.4168 2.56302 13.47 3.47402L11.75 5.18402" stroke={col} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M14 11C13.5705 10.4259 13.0226 9.9509 12.3934 9.60712C11.7643 9.26334 11.0685 9.05892 10.3533 9.00773C9.63816 8.95653 8.92037 9.05977 8.24861 9.31025C7.57685 9.56073 6.96684 9.95295 6.46 10.46L3.46 13.46C2.54921 14.403 2.04519 15.6651 2.05661 16.975C2.06803 18.2849 2.5939 19.5383 3.52087 20.4653C4.44784 21.3923 5.70125 21.9181 7.01116 21.9296C8.32107 21.941 9.58321 21.437 10.53 20.526L12.24 18.816" stroke={col} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),

  // Bolt / Quick — lightning
  Bolt: ({ s=24, col="currentColor" }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke={col} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),

  // Target / Creator Call
  Target: ({ s=24, col="currentColor" }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke={col} strokeWidth="1.8"/>
      <circle cx="12" cy="12" r="6" stroke={col} strokeWidth="1.8"/>
      <circle cx="12" cy="12" r="2" fill={col}/>
      <line x1="22" y1="12" x2="18" y2="12" stroke={col} strokeWidth="1.8" strokeLinecap="round"/>
      <line x1="6" y1="12" x2="2" y2="12" stroke={col} strokeWidth="1.8" strokeLinecap="round"/>
      <line x1="12" y1="6" x2="12" y2="2" stroke={col} strokeWidth="1.8" strokeLinecap="round"/>
      <line x1="12" y1="22" x2="12" y2="18" stroke={col} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),

  // Crown / Viral Oracle
  Crown: ({ s=24, col="currentColor" }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <path d="M2 18L5 8L9 14L12 6L15 14L19 8L22 18H2Z" stroke={col} strokeWidth="1.8" strokeLinejoin="round"/>
      <line x1="2" y1="20" x2="22" y2="20" stroke={col} strokeWidth="1.8" strokeLinecap="round"/>
      <circle cx="12" cy="6" r="1.5" fill={col}/>
      <circle cx="5" cy="8" r="1.5" fill={col}/>
      <circle cx="19" cy="8" r="1.5" fill={col}/>
    </svg>
  ),

  // Globe / cross-platform network
  Globe: ({ s=24, col="currentColor" }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke={col} strokeWidth="1.8"/>
      <path d="M12 2C12 2 8 7 8 12C8 17 12 22 12 22" stroke={col} strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M12 2C12 2 16 7 16 12C16 17 12 22 12 22" stroke={col} strokeWidth="1.4" strokeLinecap="round"/>
      <line x1="2" y1="12" x2="22" y2="12" stroke={col} strokeWidth="1.4" strokeLinecap="round"/>
      <line x1="3.5" y1="7" x2="20.5" y2="7" stroke={col} strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.6"/>
      <line x1="3.5" y1="17" x2="20.5" y2="17" stroke={col} strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.6"/>
    </svg>
  ),

  // Play button
  Play: ({ s=24, col="currentColor" }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke={col} strokeWidth="1.8"/>
      <path d="M10 8L16 12L10 16V8Z" fill={col}/>
    </svg>
  ),

  // Chart bars (markets)
  BarChart: ({ s=24, col="currentColor" }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <rect x="3" y="14" width="4" height="7" rx="1" stroke={col} strokeWidth="1.8"/>
      <rect x="10" y="9" width="4" height="12" rx="1" stroke={col} strokeWidth="1.8"/>
      <rect x="17" y="4" width="4" height="17" rx="1" stroke={col} strokeWidth="1.8"/>
    </svg>
  ),

  // Trophy (leaderboard)
  Trophy: ({ s=24, col="currentColor" }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <path d="M8 21H16M12 17V21M6 3H18V11C18 14.3137 15.3137 17 12 17C8.68629 17 6 14.3137 6 11V3Z" stroke={col} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M6 6H3C3 6 3 11 6 11" stroke={col} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M18 6H21C21 6 21 11 18 11" stroke={col} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),

  // Home (lobby)
  Home: ({ s=24, col="currentColor" }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" stroke={col} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9 22V12H15V22" stroke={col} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),

  // Info circle (about)
  Info: ({ s=24, col="currentColor" }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke={col} strokeWidth="1.8"/>
      <line x1="12" y1="8" x2="12" y2="8" stroke={col} strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="12" y1="12" x2="12" y2="16" stroke={col} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),

  // User/dashboard
  User: ({ s=24, col="currentColor" }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke={col} strokeWidth="1.8" strokeLinecap="round"/>
      <circle cx="12" cy="7" r="4" stroke={col} strokeWidth="1.8"/>
    </svg>
  ),

  // Wifi/signal — trending viral
  Signal: ({ s=24, col="currentColor" }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <path d="M1.5 9C4.35 6.15 8.01 4.5 12 4.5C15.99 4.5 19.65 6.15 22.5 9" stroke={col} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M5.25 12.75C7.11 10.89 9.45 9.75 12 9.75C14.55 9.75 16.89 10.89 18.75 12.75" stroke={col} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M9 16.5C10.02 15.48 11.01 15 12 15C12.99 15 13.98 15.48 15 16.5" stroke={col} strokeWidth="1.8" strokeLinecap="round"/>
      <circle cx="12" cy="20" r="1.5" fill={col}/>
    </svg>
  ),

  // Zap (fast / badge)
  Zap: ({ s=24, col="currentColor" }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <polyline points="13,2 3,14 12,14 11,22 21,10 12,10" stroke={col} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),

  // Star (legend badge)
  Star: ({ s=24, col="currentColor" }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" stroke={col} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),

  // Diamond / VIP
  Diamond: ({ s=24, col="currentColor" }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <path d="M6 3H18L22 9L12 22L2 9L6 3Z" stroke={col} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="2" y1="9" x2="22" y2="9" stroke={col} strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.6"/>
      <line x1="6" y1="3" x2="12" y2="22" stroke={col} strokeWidth="1" strokeLinecap="round" strokeOpacity="0.4"/>
      <line x1="18" y1="3" x2="12" y2="22" stroke={col} strokeWidth="1" strokeLinecap="round" strokeOpacity="0.4"/>
    </svg>
  ),

  // Wallet
  Wallet: ({ s=24, col="currentColor" }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <path d="M20 7H4C2.89543 7 2 7.89543 2 9V19C2 20.1046 2.89543 21 4 21H20C21.1046 21 22 20.1046 22 19V9C22 7.89543 21.1046 7 20 7Z" stroke={col} strokeWidth="1.8"/>
      <path d="M16 3H6C4.89543 3 4 3.89543 4 5V7" stroke={col} strokeWidth="1.8" strokeLinecap="round"/>
      <circle cx="17" cy="14" r="1.5" fill={col}/>
    </svg>
  ),

  // Settings gear
  Settings: ({ s=24, col="currentColor" }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="3" stroke={col} strokeWidth="1.8"/>
      <path d="M19.4 15C19.2669 15.3016 19.2272 15.6362 19.286 15.9606C19.3448 16.285 19.4995 16.5843 19.73 16.82L19.79 16.88C19.976 17.0657 20.1235 17.2863 20.2241 17.5291C20.3248 17.7719 20.3766 18.0322 20.3766 18.295C20.3766 18.5578 20.3248 18.8181 20.2241 19.0609C20.1235 19.3037 19.976 19.5243 19.79 19.71C19.6043 19.896 19.3837 20.0435 19.1409 20.1441C18.8981 20.2448 18.6378 20.2966 18.375 20.2966C18.1122 20.2966 17.8519 20.2448 17.6091 20.1441C17.3663 20.0435 17.1457 19.896 16.96 19.71L16.9 19.65C16.6643 19.4195 16.365 19.2648 16.0406 19.206C15.7162 19.1472 15.3816 19.1869 15.08 19.32C14.7842 19.4468 14.532 19.6572 14.3543 19.9255C14.1766 20.1938 14.0813 20.5082 14.08 20.83V21C14.08 21.5304 13.8693 22.0391 13.4942 22.4142C13.1191 22.7893 12.6104 23 12.08 23C11.5496 23 11.0409 22.7893 10.6658 22.4142C10.2907 22.0391 10.08 21.5304 10.08 21V20.91C10.0723 20.579 9.96512 20.2579 9.77251 19.9887C9.5799 19.7194 9.31074 19.5143 9 19.4C8.69838 19.2669 8.36381 19.2272 8.03941 19.286C7.71502 19.3448 7.41568 19.4995 7.18 19.73L7.12 19.79C6.93425 19.976 6.71368 20.1235 6.47088 20.2241C6.22808 20.3248 5.96783 20.3766 5.705 20.3766C5.44217 20.3766 5.18192 20.3248 4.93912 20.2241C4.69632 20.1235 4.47575 19.976 4.29 19.79C4.10405 19.6043 3.95653 19.3837 3.85588 19.1409C3.75523 18.8981 3.70343 18.6378 3.70343 18.375C3.70343 18.1122 3.75523 17.8519 3.85588 17.6091C3.95653 17.3663 4.10405 17.1457 4.29 16.96L4.35 16.9C4.58054 16.6643 4.73519 16.365 4.794 16.0406C4.85282 15.7162 4.81312 15.3816 4.68 15.08C4.55324 14.7842 4.34276 14.532 4.07447 14.3543C3.80618 14.1766 3.49179 14.0813 3.17 14.08H3C2.46957 14.08 1.96086 13.8693 1.58579 13.4942C1.21071 13.1191 1 12.6104 1 12.08C1 11.5496 1.21071 11.0409 1.58579 10.6658C1.96086 10.2907 2.46957 10.08 3 10.08H3.09C3.42099 10.0723 3.742 9.96512 4.0113 9.77251C4.28059 9.5799 4.48572 9.31074 4.6 9C4.73312 8.69838 4.77282 8.36381 4.714 8.03941C4.65519 7.71502 4.50054 7.41568 4.27 7.18L4.21 7.12C4.02405 6.93425 3.87653 6.71368 3.77588 6.47088C3.67523 6.22808 3.62343 5.96783 3.62343 5.705C3.62343 5.44217 3.67523 5.18192 3.77588 4.93912C3.87653 4.69632 4.02405 4.47575 4.21 4.29C4.39575 4.10405 4.61632 3.95653 4.85912 3.85588C5.10192 3.75523 5.36217 3.70343 5.625 3.70343C5.88783 3.70343 6.14808 3.75523 6.39088 3.85588C6.63368 3.95653 6.85425 4.10405 7.04 4.29L7.1 4.35C7.33568 4.58054 7.63502 4.73519 7.95941 4.794C8.28381 4.85282 8.61838 4.81312 8.92 4.68H9C9.29577 4.55324 9.54802 4.34276 9.72569 4.07447C9.90337 3.80618 9.99872 3.49179 10 3.17V3C10 2.46957 10.2107 1.96086 10.5858 1.58579C10.9609 1.21071 11.4696 1 12 1C12.5304 1 13.0391 1.21071 13.4142 1.58579C13.7893 1.96086 14 2.46957 14 3V3.09C14.0013 3.41179 14.0966 3.72618 14.2743 3.99447C14.452 4.26276 14.7042 4.47324 15 4.6C15.3016 4.73312 15.6362 4.77282 15.9606 4.714C16.285 4.65519 16.5843 4.50054 16.82 4.27L16.88 4.21C17.0657 4.02405 17.2863 3.87653 17.5291 3.77588C17.7719 3.67523 18.0322 3.62343 18.295 3.62343C18.5578 3.62343 18.8181 3.67523 19.0609 3.77588C19.3037 3.87653 19.5243 4.02405 19.71 4.21C19.896 4.39575 20.0435 4.61632 20.1441 4.85912C20.2448 5.10192 20.2966 5.36217 20.2966 5.625C20.2966 5.88783 20.2448 6.14808 20.1441 6.39088C20.0435 6.63368 19.896 6.85425 19.71 7.04L19.65 7.1C19.4195 7.33568 19.2648 7.63502 19.206 7.95941C19.1472 8.28381 19.1869 8.61838 19.32 8.92V9C19.4468 9.29577 19.6572 9.54802 19.9255 9.72569C20.1938 9.90337 20.5082 9.99872 20.83 10H21C21.5304 10 22.0391 10.2107 22.4142 10.5858C22.7893 10.9609 23 11.4696 23 12C23 12.5304 22.7893 13.0391 22.4142 13.4142C22.0391 13.7893 21.5304 14 21 14H20.91C20.5882 14.0013 20.2738 14.0966 20.0055 14.2743C19.7372 14.452 19.5268 14.7042 19.4 15Z" stroke={col} strokeWidth="1.8"/>
    </svg>
  ),

  // History / clock
  History: ({ s=24, col="currentColor" }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <path d="M3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12C21 16.9706 16.9706 21 12 21C8.5 21 5.5 19 4 16" stroke={col} strokeWidth="1.8" strokeLinecap="round"/>
      <polyline points="12,7 12,12 15,15" stroke={col} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <polyline points="3,8 3,12 7,12" stroke={col} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),

  // Medal / badge
  Medal: ({ s=24, col="currentColor" }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="15" r="7" stroke={col} strokeWidth="1.8"/>
      <path d="M8.21 3H15.79L12 9L8.21 3Z" stroke={col} strokeWidth="1.8" strokeLinejoin="round"/>
      <text x="12" y="20" textAnchor="middle" fill={col} fontSize="7" fontWeight="900" fontFamily="Arial">1</text>
    </svg>
  ),

  // Percent / engagement
  Percent: ({ s=24, col="currentColor" }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <line x1="19" y1="5" x2="5" y2="19" stroke={col} strokeWidth="2" strokeLinecap="round"/>
      <circle cx="6.5" cy="6.5" r="2.5" stroke={col} strokeWidth="1.8"/>
      <circle cx="17.5" cy="17.5" r="2.5" stroke={col} strokeWidth="1.8"/>
    </svg>
  ),
};

// Convenience wrapper — renders an ICONS.* as a sized inline block
function Icon({ name, size=20, color, style={} }) {
  const Comp = ICONS[name];
  if (!Comp) return null;
  return (
    <span style={{ display:"inline-flex", alignItems:"center", justifyContent:"center", flexShrink:0, ...style }}>
      <Comp s={size} col={color || "currentColor"}/>
    </span>
  );
}

// ─── Data ─────────────────────────────────────────────────────────────────────

// Social media platforms
const PLATFORMS = {
  youtube:   { id:"yt",  name:"YouTube",   color:"#FF0000", bg:"#1A0000", icon:"Play", short:"YT"  },
  instagram: { id:"ig",  name:"Instagram", color:"#E1306C", bg:"#1A0010", icon:"Signal", short:"IG"  },
  tiktok:    { id:"tt",  name:"TikTok",    color:"#69C9D0", bg:"#001516", icon:"♪", short:"TT"  },
  twitter:   { id:"tw",  name:"X (Twitter)",color:"#1D9BF0",bg:"#001010", icon:"✕", short:"X"   },
  twitch:    { id:"tw2", name:"Twitch",    color:"#9146FF", bg:"#0D0020", icon:"Diamond", short:"TW"  },
};

// Prediction run tiers
const RUNS = [
  { id:"quick", label:"QUICK CALL",     sub:"$1–$10",   tag:"CASUAL",  steps:3, dur:"24–48h", color:C.quick, mult:"1.5x–4x",  icon:"Bolt", tagline:"Fast. Viral. Instant.",        markets:["View Count","Like Ratio"] },
  { id:"skill", label:"CREATOR CALL",   sub:"$10–$200", tag:"ANALYST", steps:4, dur:"3–7 days",color:C.skill, mult:"2x–12x",   icon:"Target", tagline:"Data. Timing. Conviction.",    markets:["View Count","Follower Growth","Engagement Rate"] },
  { id:"hrr",   label:"VIRAL ORACLE",   sub:"$500+",    tag:"VIP",     steps:5, dur:"7–30 days",color:C.hrr,   mult:"3x–40x",   icon:"Crown", tagline:"Status. Precision. Control.", markets:["Follower Growth","Cross-Platform","Sequence"] },
];

// Live influencer events (replaces MATCHES)
const LIVE_EVENTS = [
  { id:1, creator:"@mrbeast",      platform:"YouTube",  platform_color:"#FF0000", event:"Views in 24h", target:"50M", current:"38.2M", pct:76, live:true,  timeLeft:"6h 14m" },
  { id:2, creator:"@charlidamelio", platform:"TikTok",   platform_color:"#69C9D0", event:"Likes on post", target:"2M",  current:"1.44M", pct:72, live:true,  timeLeft:"11h 32m" },
  { id:3, creator:"@ksi",          platform:"Instagram",platform_color:"#E1306C", event:"Followers gained",target:"500K",current:"312K",  pct:62, live:false, kickoff:"Tomorrow" },
];

const MARKETS = [
  { id:"A", label:"View Count",      color:"#FF6B35", g1:"#FF6B35", g2:"#CC4400", icon:"Eye",      desc:"Will a post hit X views in Y hours?",       feel:"High tension",      pct:78 },
  { id:"B", label:"Follower Growth", color:"#A855F7", g1:"#A855F7", g2:"#7C3AED", icon:"TrendUp",  desc:"Will creator gain N followers in window?",   feel:"Trend spotting",    pct:62 },
  { id:"C", label:"Engagement Rate", color:"#10B981", g1:"#10B981", g2:"#059669", icon:"Chat",     desc:"Like/comment ratio above threshold?",        feel:"Crowd psychology",  pct:84 },
  { id:"D", label:"Cross-Platform",  color:"#F59E0B", g1:"#F59E0B", g2:"#D97706", icon:"Link",     desc:"Content goes viral across 2+ platforms?",    feel:"High skill ceiling",pct:45 },
];

const BOARD = [
  { rank:1, name:"K***ov", country:"RU", vol:"$482,100", tier:"Oracle",  streak:14, winRate:"91%", pct:100, avatar:"oracle",  accent:"#A855F7" },
  { rank:2, name:"T***ng", country:"HK", vol:"$319,440", tier:"Oracle",  streak:9,  winRate:"84%", pct:66,  avatar:"phantom", accent:"#00E87B" },
  { rank:3, name:"M***ez", country:"AE", vol:"$241,700", tier:"Oracle",  streak:7,  winRate:"79%", pct:50,  avatar:"titan",   accent:"#F59E0B" },
  { rank:4, name:"V***sk", country:"DE", vol:"$187,200", tier:"Analyst", streak:4,  winRate:"72%", pct:39,  avatar:"viper",   accent:"#FF3333" },
  { rank:5, name:"A***an", country:"SG", vol:"$143,600", tier:"Analyst", streak:3,  winRate:"68%", pct:30,  avatar:"cipher",  accent:"#34D399" },
  { rank:6, name:"P***ra", country:"BR", vol:"$98,400",  tier:"Analyst", streak:2,  winRate:"65%", pct:20,  avatar:"aurora",  accent:"#F472B6" },
  { rank:7, name:"N***ki", country:"JP", vol:"$76,200",  tier:"Quick",   streak:5,  winRate:"61%", pct:16,  avatar:"kira",    accent:"#FCD34D" },
];


// ─── Player Avatars — 10 unique SVG character avatars ────────────────────────
const PLAYER_AVATARS = [
  {
    id:"phantom", label:"Phantom",
    colors:["#00E87B","#008245"],
    svg: (s) => (
      <svg width={s} height={s} viewBox="0 0 64 64" fill="none">
        <defs>
          <radialGradient id="ph_bg" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#003820"/>
            <stop offset="100%" stopColor="#001510"/>
          </radialGradient>
        </defs>
        <circle cx="32" cy="32" r="32" fill="url(#ph_bg)"/>
        {/* Ghost body */}
        <path d="M20 42 Q20 22 32 20 Q44 22 44 42 L44 52 Q40 48 36 52 Q34 48 32 52 Q30 48 28 52 Q24 48 20 52 Z" fill="#00E87B" opacity="0.9"/>
        {/* Eyes */}
        <ellipse cx="26" cy="35" rx="4" ry="5" fill="#001510"/>
        <ellipse cx="38" cy="35" rx="4" ry="5" fill="#001510"/>
        <circle cx="27" cy="34" r="1.5" fill="#33FF99"/>
        <circle cx="39" cy="34" r="1.5" fill="#33FF99"/>
        {/* Glow */}
        <circle cx="32" cy="32" r="28" fill="none" stroke="#00E87B" strokeWidth="1" opacity="0.3"/>
      </svg>
    ),
  },
  {
    id:"viper", label:"Viper",
    colors:["#FF3333","#8B0000"],
    svg: (s) => (
      <svg width={s} height={s} viewBox="0 0 64 64" fill="none">
        <defs>
          <radialGradient id="vp_bg" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#2a0000"/>
            <stop offset="100%" stopColor="#0d0000"/>
          </radialGradient>
        </defs>
        <circle cx="32" cy="32" r="32" fill="url(#vp_bg)"/>
        {/* Mask face */}
        <path d="M16 24 Q16 10 32 10 Q48 10 48 24 L48 40 Q48 52 32 52 Q16 52 16 40 Z" fill="#1a0000"/>
        <path d="M18 26 Q18 14 32 14 Q46 14 46 26 L46 38 Q46 48 32 48 Q18 48 18 38 Z" fill="#300000"/>
        {/* Visor */}
        <path d="M14 28 Q14 22 32 22 Q50 22 50 28 Q50 32 32 32 Q14 32 14 28 Z" fill="#FF3333" opacity="0.85"/>
        {/* Glowing eyes through visor */}
        <ellipse cx="24" cy="28" rx="4" ry="3" fill="#FF6666" opacity="0.9"/>
        <ellipse cx="40" cy="28" rx="4" ry="3" fill="#FF6666" opacity="0.9"/>
        <circle cx="24" cy="28" r="2" fill="white" opacity="0.9"/>
        <circle cx="40" cy="28" r="2" fill="white" opacity="0.9"/>
        {/* Chin spike */}
        <path d="M28 48 L32 56 L36 48" fill="#FF3333" opacity="0.6"/>
        <circle cx="32" cy="32" r="28" fill="none" stroke="#FF3333" strokeWidth="1" opacity="0.25"/>
      </svg>
    ),
  },
  {
    id:"oracle", label:"Oracle",
    colors:["#A855F7","#5B21B6"],
    svg: (s) => (
      <svg width={s} height={s} viewBox="0 0 64 64" fill="none">
        <defs>
          <radialGradient id="or_bg" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#1a0040"/>
            <stop offset="100%" stopColor="#080010"/>
          </radialGradient>
        </defs>
        <circle cx="32" cy="32" r="32" fill="url(#or_bg)"/>
        {/* Hood */}
        <path d="M10 50 Q10 16 32 12 Q54 16 54 50 Q44 44 32 44 Q20 44 10 50 Z" fill="#2d0060"/>
        {/* Face shadow */}
        <ellipse cx="32" cy="34" rx="12" ry="14" fill="#0d0020"/>
        {/* Third eye */}
        <ellipse cx="32" cy="28" rx="5" ry="7" fill="#A855F7" opacity="0.9"/>
        <ellipse cx="32" cy="28" rx="3" ry="5" fill="#E9D5FF"/>
        <ellipse cx="32" cy="28" rx="1.5" ry="3" fill="#1a0040"/>
        <circle cx="32.5" cy="27" r="0.8" fill="white" opacity="0.8"/>
        {/* Regular eyes */}
        <ellipse cx="24" cy="36" rx="2.5" ry="2" fill="#A855F7" opacity="0.7"/>
        <ellipse cx="40" cy="36" rx="2.5" ry="2" fill="#A855F7" opacity="0.7"/>
        {/* Stars */}
        {[[18,18],[46,22],[14,38],[50,40]].map(([x,y],i)=>(
          <circle key={i} cx={x} cy={y} r="1" fill="#C084FC" opacity="0.6"/>
        ))}
        <circle cx="32" cy="32" r="28" fill="none" stroke="#A855F7" strokeWidth="1" opacity="0.3"/>
      </svg>
    ),
  },
  {
    id:"blaze", label:"Blaze",
    colors:["#FF6B35","#CC2200"],
    svg: (s) => (
      <svg width={s} height={s} viewBox="0 0 64 64" fill="none">
        <defs>
          <radialGradient id="bl_bg" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#2a0e00"/>
            <stop offset="100%" stopColor="#100400"/>
          </radialGradient>
        </defs>
        <circle cx="32" cy="32" r="32" fill="url(#bl_bg)"/>
        {/* Fire hair */}
        <path d="M18 28 Q16 12 24 8 Q22 18 28 16 Q24 8 32 4 Q30 14 36 12 Q32 6 40 8 Q38 16 44 14 Q42 10 46 16 Q48 26 46 32 Q40 20 36 24 Q38 14 32 16 Q34 22 28 20 Q30 12 24 18 Q22 26 18 28 Z" fill="#FF6B35"/>
        {/* Skull face */}
        <ellipse cx="32" cy="38" rx="13" ry="14" fill="#1a0800"/>
        {/* Eye sockets */}
        <ellipse cx="26" cy="36" rx="5" ry="5" fill="#FF6B35" opacity="0.9"/>
        <ellipse cx="38" cy="36" rx="5" ry="5" fill="#FF6B35" opacity="0.9"/>
        <ellipse cx="26" cy="36" rx="3" ry="3" fill="#0d0400"/>
        <ellipse cx="38" cy="36" rx="3" ry="3" fill="#0d0400"/>
        {/* Flame pupils */}
        <circle cx="26" cy="36" r="1.5" fill="#FFB347"/>
        <circle cx="38" cy="36" r="1.5" fill="#FFB347"/>
        {/* Teeth */}
        <path d="M24 46 L26 50 L28 46 L30 50 L32 46 L34 50 L36 46 L38 50 L40 46" stroke="#FF6B35" strokeWidth="1.5" fill="none" opacity="0.6"/>
        <circle cx="32" cy="32" r="28" fill="none" stroke="#FF6B35" strokeWidth="1" opacity="0.3"/>
      </svg>
    ),
  },
  {
    id:"nexus", label:"Nexus",
    colors:["#00BFFF","#0066AA"],
    svg: (s) => (
      <svg width={s} height={s} viewBox="0 0 64 64" fill="none">
        <defs>
          <radialGradient id="nx_bg" cx="50%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#001a2e"/>
            <stop offset="100%" stopColor="#00070f"/>
          </radialGradient>
        </defs>
        <circle cx="32" cy="32" r="32" fill="url(#nx_bg)"/>
        {/* Robotic head */}
        <rect x="16" y="16" width="32" height="36" rx="6" fill="#0d1a26"/>
        <rect x="18" y="18" width="28" height="32" rx="5" fill="#0a1520"/>
        {/* Antenna */}
        <rect x="30" y="8" width="4" height="10" rx="2" fill="#00BFFF" opacity="0.8"/>
        <circle cx="32" cy="8" r="3" fill="#00BFFF"/>
        <circle cx="32" cy="8" r="1.5" fill="white" opacity="0.8"/>
        {/* Eyes — LED screens */}
        <rect x="20" y="26" width="10" height="8" rx="2" fill="#00BFFF" opacity="0.15"/>
        <rect x="34" y="26" width="10" height="8" rx="2" fill="#00BFFF" opacity="0.15"/>
        <rect x="21" y="27" width="8" height="6" rx="1" fill="#00BFFF" opacity="0.8"/>
        <rect x="35" y="27" width="8" height="6" rx="1" fill="#00BFFF" opacity="0.8"/>
        {/* Scanlines through eyes */}
        {[28,30,32].map((y,i)=>(
          <line key={i} x1="21" y1={y} x2="29" y2={y} stroke="#001a2e" strokeWidth="0.8" opacity="0.5"/>
        ))}
        {/* Mouth grid */}
        <rect x="22" y="40" width="20" height="6" rx="2" fill="#001a2e"/>
        {[23,27,31,35,39].map((x,i)=>(
          <rect key={i} x={x} y="41" width="2" height="4" rx="0.5" fill="#00BFFF" opacity="0.5"/>
        ))}
        <circle cx="32" cy="32" r="28" fill="none" stroke="#00BFFF" strokeWidth="1" opacity="0.25"/>
      </svg>
    ),
  },
  {
    id:"aurora", label:"Aurora",
    colors:["#F472B6","#9333EA"],
    svg: (s) => (
      <svg width={s} height={s} viewBox="0 0 64 64" fill="none">
        <defs>
          <radialGradient id="au_bg" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#1a0020"/>
            <stop offset="100%" stopColor="#0a000d"/>
          </radialGradient>
          <linearGradient id="au_hair" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F472B6"/>
            <stop offset="100%" stopColor="#9333EA"/>
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="32" fill="url(#au_bg)"/>
        {/* Wild hair */}
        <path d="M12 30 Q8 16 16 10 Q14 22 22 18 Q18 10 28 8 Q26 18 32 14 Q36 8 40 12 Q38 22 44 18 Q42 10 50 14 Q52 22 52 32 Q46 24 40 28 Q42 16 36 20 Q38 28 32 24 Q28 30 24 24 Q26 14 20 20 Q16 24 12 30 Z" fill="url(#au_hair)"/>
        {/* Face */}
        <ellipse cx="32" cy="36" rx="13" ry="15" fill="#1a0820"/>
        {/* Eye makeup */}
        <path d="M19 32 Q23 28 27 32 Q23 34 19 32 Z" fill="#F472B6" opacity="0.7"/>
        <path d="M37 32 Q41 28 45 32 Q41 34 37 32 Z" fill="#F472B6" opacity="0.7"/>
        {/* Eyes */}
        <ellipse cx="24" cy="32" rx="3.5" ry="3" fill="#0a000d"/>
        <ellipse cx="40" cy="32" rx="3.5" ry="3" fill="#0a000d"/>
        <circle cx="24" cy="31" r="1.5" fill="#F472B6" opacity="0.9"/>
        <circle cx="40" cy="31" r="1.5" fill="#9333EA" opacity="0.9"/>
        <circle cx="24.5" cy="30.5" r="0.7" fill="white"/>
        <circle cx="40.5" cy="30.5" r="0.7" fill="white"/>
        {/* Lips */}
        <path d="M26 42 Q29 44 32 42 Q35 44 38 42 Q35 46 32 47 Q29 46 26 42 Z" fill="#F472B6" opacity="0.8"/>
        {/* Ear piercings */}
        <circle cx="19" cy="36" r="2" fill="#9333EA" opacity="0.7"/>
        <circle cx="45" cy="36" r="2" fill="#F472B6" opacity="0.7"/>
        <circle cx="32" cy="32" r="28" fill="none" stroke="#F472B6" strokeWidth="1" opacity="0.25"/>
      </svg>
    ),
  },
  {
    id:"titan", label:"Titan",
    colors:["#F59E0B","#92400E"],
    svg: (s) => (
      <svg width={s} height={s} viewBox="0 0 64 64" fill="none">
        <defs>
          <radialGradient id="ti_bg" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#1a0e00"/>
            <stop offset="100%" stopColor="#0a0600"/>
          </radialGradient>
        </defs>
        <circle cx="32" cy="32" r="32" fill="url(#ti_bg)"/>
        {/* Helmet */}
        <path d="M14 38 Q14 14 32 12 Q50 14 50 38 Q46 52 32 54 Q18 52 14 38 Z" fill="#1a0e00"/>
        <path d="M16 38 Q16 16 32 14 Q48 16 48 38 Q44 50 32 52 Q20 50 16 38 Z" fill="#261400"/>
        {/* Gold visor bar */}
        <path d="M13 30 Q13 24 32 24 Q51 24 51 30 Q51 36 32 36 Q13 36 13 30 Z" fill="#F59E0B" opacity="0.9"/>
        {/* Eyes glow through visor */}
        <ellipse cx="24" cy="30" rx="4" ry="3" fill="#FCD34D" opacity="0.9"/>
        <ellipse cx="40" cy="30" rx="4" ry="3" fill="#FCD34D" opacity="0.9"/>
        <ellipse cx="24" cy="30" rx="2.5" ry="2" fill="#7C2D00"/>
        <ellipse cx="40" cy="30" rx="2.5" ry="2" fill="#7C2D00"/>
        {/* Jaw plates */}
        <rect x="18" y="42" width="10" height="8" rx="2" fill="#1a0e00" stroke="#F59E0B" strokeWidth="0.8" opacity="0.6"/>
        <rect x="36" y="42" width="10" height="8" rx="2" fill="#1a0e00" stroke="#F59E0B" strokeWidth="0.8" opacity="0.6"/>
        {/* Crown/crest */}
        <path d="M22 14 L24 6 L26 14 L28 8 L30 14 L32 6 L34 14 L36 8 L38 14 L40 6 L42 14" stroke="#F59E0B" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <circle cx="32" cy="32" r="28" fill="none" stroke="#F59E0B" strokeWidth="1" opacity="0.3"/>
      </svg>
    ),
  },
  {
    id:"cipher", label:"Cipher",
    colors:["#34D399","#065F46"],
    svg: (s) => (
      <svg width={s} height={s} viewBox="0 0 64 64" fill="none">
        <defs>
          <radialGradient id="cp_bg" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#001a10"/>
            <stop offset="100%" stopColor="#000a06"/>
          </radialGradient>
        </defs>
        <circle cx="32" cy="32" r="32" fill="url(#cp_bg)"/>
        {/* Matrix face */}
        <ellipse cx="32" cy="33" rx="15" ry="17" fill="#001a10"/>
        {/* Falling code columns */}
        {[[20,10],[26,6],[32,8],[38,6],[44,10]].map(([x,y],i)=>(
          <text key={i} x={x} y={y} fontSize="6" fill="#34D399" opacity="0.6" fontFamily="monospace" textAnchor="middle">{["01","10","11","00","01"][i]}</text>
        ))}
        {/* Eyes — terminal windows */}
        <rect x="20" y="27" width="10" height="8" rx="2" fill="#001a10"/>
        <rect x="34" y="27" width="10" height="8" rx="2" fill="#001a10"/>
        <rect x="21" y="28" width="8" height="6" rx="1" fill="#34D399" opacity="0.8"/>
        <rect x="35" y="28" width="8" height="6" rx="1" fill="#34D399" opacity="0.8"/>
        <text x="25" y="33" fontSize="5" fill="#001a10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">&gt;_</text>
        <text x="39" y="33" fontSize="5" fill="#001a10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">01</text>
        {/* Mouth — binary */}
        <text x="32" y="44" fontSize="6" fill="#34D399" opacity="0.7" fontFamily="monospace" textAnchor="middle">10110</text>
        {/* Circuit lines */}
        <path d="M17 33 L11 33 L11 40 M47 33 L53 33 L53 40" stroke="#34D399" strokeWidth="0.8" opacity="0.4"/>
        <circle cx="11" cy="40" r="1.5" fill="#34D399" opacity="0.5"/>
        <circle cx="53" cy="40" r="1.5" fill="#34D399" opacity="0.5"/>
        <circle cx="32" cy="32" r="28" fill="none" stroke="#34D399" strokeWidth="1" opacity="0.25"/>
      </svg>
    ),
  },
  {
    id:"specter", label:"Specter",
    colors:["#818CF8","#3730A3"],
    svg: (s) => (
      <svg width={s} height={s} viewBox="0 0 64 64" fill="none">
        <defs>
          <radialGradient id="sp_bg" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#0a0d20"/>
            <stop offset="100%" stopColor="#03040d"/>
          </radialGradient>
        </defs>
        <circle cx="32" cy="32" r="32" fill="url(#sp_bg)"/>
        {/* Gas mask */}
        <ellipse cx="32" cy="33" rx="15" ry="17" fill="#0d1030"/>
        <ellipse cx="32" cy="30" rx="13" ry="12" fill="#131640"/>
        {/* Round eye filters */}
        <circle cx="24" cy="29" r="7" fill="#0a0d20"/>
        <circle cx="40" cy="29" r="7" fill="#0a0d20"/>
        <circle cx="24" cy="29" r="5.5" fill="#818CF8" opacity="0.2"/>
        <circle cx="40" cy="29" r="5.5" fill="#818CF8" opacity="0.2"/>
        <circle cx="24" cy="29" r="4" fill="#818CF8" opacity="0.5"/>
        <circle cx="40" cy="29" r="4" fill="#818CF8" opacity="0.5"/>
        <circle cx="24" cy="29" r="2.5" fill="#E0E7FF" opacity="0.9"/>
        <circle cx="40" cy="29" r="2.5" fill="#E0E7FF" opacity="0.9"/>
        <circle cx="24.8" cy="28.2" r="1" fill="white"/>
        <circle cx="40.8" cy="28.2" r="1" fill="white"/>
        {/* Filter canister */}
        <rect x="26" y="42" width="12" height="8" rx="3" fill="#1e2050"/>
        <rect x="27" y="43" width="10" height="6" rx="2" fill="#0a0d20"/>
        {[[29,45],[32,45],[35,45]].map(([x,y],i)=>(
          <circle key={i} cx={x} cy={y} r="1" fill="#818CF8" opacity="0.5"/>
        ))}
        {/* Strap lines */}
        <path d="M17 29 L12 24 M47 29 L52 24" stroke="#818CF8" strokeWidth="1.2" opacity="0.4"/>
        <circle cx="32" cy="32" r="28" fill="none" stroke="#818CF8" strokeWidth="1" opacity="0.25"/>
      </svg>
    ),
  },
  {
    id:"kira", label:"Kira",
    colors:["#FCD34D","#D97706"],
    svg: (s) => (
      <svg width={s} height={s} viewBox="0 0 64 64" fill="none">
        <defs>
          <radialGradient id="ki_bg" cx="50%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#1a1400"/>
            <stop offset="100%" stopColor="#080600"/>
          </radialGradient>
        </defs>
        <circle cx="32" cy="32" r="32" fill="url(#ki_bg)"/>
        {/* Ninja mask */}
        <path d="M14 30 Q14 14 32 12 Q50 14 50 30 Q50 52 32 54 Q14 52 14 30 Z" fill="#0d0d00"/>
        {/* Headband */}
        <rect x="12" y="22" width="40" height="8" rx="2" fill="#FCD34D" opacity="0.9"/>
        {/* Symbol on headband */}
        <text x="32" y="28.5" fontSize="7" fill="#0d0d00" textAnchor="middle" fontWeight="900" fontFamily="'Bebas Neue',cursive">刃</text>
        {/* Mask wrapping */}
        <rect x="14" y="30" width="36" height="20" rx="3" fill="#1a1400"/>
        {/* Eyes only visible */}
        <ellipse cx="24" cy="34" rx="4" ry="3.5" fill="#0d0d00"/>
        <ellipse cx="40" cy="34" rx="4" ry="3.5" fill="#0d0d00"/>
        <ellipse cx="24" cy="34" rx="2.5" ry="2.5" fill="#FCD34D" opacity="0.9"/>
        <ellipse cx="40" cy="34" rx="2.5" ry="2.5" fill="#FCD34D" opacity="0.9"/>
        <circle cx="24" cy="33" r="1.2" fill="#0d0d00"/>
        <circle cx="40" cy="33" r="1.2" fill="#0d0d00"/>
        <circle cx="24.5" cy="32.5" r="0.5" fill="white" opacity="0.8"/>
        <circle cx="40.5" cy="32.5" r="0.5" fill="white" opacity="0.8"/>
        {/* Hair spikes */}
        {[18,22,26,30,34,38,42,46].map((x,i)=>(
          <path key={i} d={`M${x} 20 L${x+2} 10 L${x+4} 20`} fill="#FCD34D" opacity={i%2===0?0.9:0.6}/>
        ))}
        <circle cx="32" cy="32" r="28" fill="none" stroke="#FCD34D" strokeWidth="1" opacity="0.25"/>
      </svg>
    ),
  },
];

// ─── AnimatedLogo — spinning outer ring + glow pulse ─────────────────────────
function AnimatedLogo({ size=120, style={} }) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const iv = setInterval(() => setTick(t => t+1), 40);
    return () => clearInterval(iv);
  }, []);

  const t       = tick * 0.025;
  const rot     = tick * 1.4;          // degrees, outer ring
  const rot2    = -(tick * 0.9);       // inner ring counter-rotate
  const pulse   = 0.5 + 0.5 * Math.sin(t * 1.6);
  const pulse2  = 0.5 + 0.5 * Math.sin(t * 1.6 + Math.PI);
  const glow    = 0.25 + 0.25 * pulse;
  const s       = size;
  const cx      = s / 2;
  const cy      = s / 2;
  const outerR  = s * 0.47;
  const innerR  = s * 0.40;
  const logoSz  = s * 0.42;

  // Arc helpers
  const arc = (r, startDeg, endDeg) => {
    const s1 = (startDeg * Math.PI) / 180;
    const e1 = (endDeg   * Math.PI) / 180;
    const x1 = cx + r * Math.cos(s1), y1 = cy + r * Math.sin(s1);
    const x2 = cx + r * Math.cos(e1), y2 = cy + r * Math.sin(e1);
    const large = endDeg - startDeg > 180 ? 1 : 0;
    return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
  };

  return (
    <div style={{ position:"relative", width:s, height:s, flexShrink:0, ...style }}>
      <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} style={{ position:"absolute", inset:0 }}>
        <defs>
          <radialGradient id="alg_bg" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#00E87B" stopOpacity={glow * 0.18}/>
            <stop offset="100%" stopColor="#00E87B" stopOpacity="0"/>
          </radialGradient>
          <filter id="alg_glow">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        {/* Background bloom */}
        <circle cx={cx} cy={cy} r={outerR * 1.3} fill="url(#alg_bg)"/>

        {/* Outer rotating dashed ring */}
        <g transform={`rotate(${rot} ${cx} ${cy})`}>
          {/* 3 arcs with gaps */}
          {[0, 120, 240].map((offset, i) => (
            <path key={i}
              d={arc(outerR, offset + 10, offset + 100)}
              fill="none"
              stroke={`rgba(0,232,123,${0.55 + i * 0.1})`}
              strokeWidth={s * 0.025}
              strokeLinecap="round"
              filter="url(#alg_glow)"
            />
          ))}
        </g>

        {/* Inner counter-rotating ring — thinner, dotted */}
        <g transform={`rotate(${rot2} ${cx} ${cy})`}>
          {[0, 90, 180, 270].map((offset, i) => (
            <path key={i}
              d={arc(innerR, offset + 5, offset + 75)}
              fill="none"
              stroke={`rgba(51,255,153,${0.3 + (i % 2) * 0.15})`}
              strokeWidth={s * 0.012}
              strokeLinecap="round"
            />
          ))}
        </g>

        {/* Outer pulse ring — breathes */}
        <circle cx={cx} cy={cy} r={outerR * (1.05 + pulse * 0.06)}
          fill="none"
          stroke={`rgba(0,232,123,${0.08 + pulse * 0.06})`}
          strokeWidth="1"/>

        {/* Corner tick marks (static) */}
        {[45, 135, 225, 315].map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          const r1  = outerR * 1.12, r2 = outerR * 1.22;
          return (
            <line key={i}
              x1={cx + r1 * Math.cos(rad)} y1={cy + r1 * Math.sin(rad)}
              x2={cx + r2 * Math.cos(rad)} y2={cy + r2 * Math.sin(rad)}
              stroke={`rgba(0,232,123,0.45)`}
              strokeWidth={s * 0.018}
              strokeLinecap="round"
            />
          );
        })}

        {/* Pulsing dot at top of outer ring */}
        <circle
          cx={cx + outerR * Math.cos(-Math.PI/2 + (rot * Math.PI / 180))}
          cy={cy + outerR * Math.sin(-Math.PI/2 + (rot * Math.PI / 180))}
          r={s * 0.025}
          fill={`rgba(51,255,153,${0.7 + pulse * 0.3})`}
          filter="url(#alg_glow)"
        />
        {/* Second dot opposite side */}
        <circle
          cx={cx + outerR * Math.cos(Math.PI/2 + (rot * Math.PI / 180))}
          cy={cy + outerR * Math.sin(Math.PI/2 + (rot * Math.PI / 180))}
          r={s * 0.018}
          fill={`rgba(0,232,123,${0.4 + pulse2 * 0.3})`}
        />
      </svg>

      {/* Logo icon centered */}
      <div style={{
        position:"absolute", inset:0,
        display:"flex", alignItems:"center", justifyContent:"center",
        filter:`drop-shadow(0 0 ${s*0.08}px rgba(0,232,123,${0.4 + pulse * 0.4}))`,
        transition:"filter 0.1s",
      }}>
        <TheRunLogoIcon size={logoSz} glow={false}/>
      </div>
    </div>
  );
}

// ─── Scroll reveal ────────────────────────────────────────────────────────────
// RevealBox: wraps children, fades/slides in when scrolled into view
function RevealBox({ children, delay=0, dir="up", distance=26, duration=0.55, threshold=0.1, style={} }) {
  const ref  = useRef(null);
  const vis  = useInView(ref, threshold);
  const dirs = { up:`translateY(${distance}px)`, down:`translateY(-${distance}px)`, left:`translateX(${distance}px)`, right:`translateX(-${distance}px)`, scale:"scale(0.93) translateY(16px)" };
  return (
    <div ref={ref} style={{
      opacity:   vis ? 1 : 0,
      transform: vis ? "none" : (dirs[dir] || dirs.up),
      transition:`opacity ${duration}s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform ${duration}s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      willChange:"opacity, transform",
      ...style,
    }}>
      {children}
    </div>
  );
}

// R: inline reveal — returns style object to spread directly on a div
// Usage: <div {...R(0, "up")} style={{ ...existingStyle }}>
// Note: use Object.assign or spread to merge with existing styles
function useR(delay=0, dir="up", distance=26, duration=0.55) {
  const ref  = useRef(null);
  const vis  = useInView(ref, 0.1);
  const dirs = { up:`translateY(${distance}px)`, down:`translateY(-${distance}px)`, left:`translateX(${distance}px)`, right:`translateX(-${distance}px)`, scale:"scale(0.93) translateY(16px)" };
  return {
    ref,
    revealStyle: {
      opacity:   vis ? 1 : 0,
      transform: vis ? "none" : (dirs[dir]||dirs.up),
      transition:`opacity ${duration}s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform ${duration}s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      willChange:"opacity, transform",
    },
  };
}

// ─── Brand Logo — exact SVG from The_Run_logo.svg ───────────────────────────
// Icon: two parallelogram shapes, gradient #00E87B → #008245
// Viewbox of icon portion: x≈200-690, y≈175-755 → normalized to 0 0 500 580
function TheRunLogoIcon({ size=32, glow=true }) {
  const uid = `lg_${size}`;
  return (
    <svg
      width={size}
      height={Math.round(size * 1.16)}
      viewBox="203 175 487 508"
      fill="none"
      style={{ display:"block", flexShrink:0,
        filter: glow ? `drop-shadow(0 0 ${Math.round(size*0.25)}px rgba(0,232,123,0.55))` : "none"
      }}
    >
      <defs>
        <linearGradient id={`${uid}_a`} x1="460" y1="175" x2="460" y2="442" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00E87B"/>
          <stop offset="1" stopColor="#008245"/>
        </linearGradient>
        <linearGradient id={`${uid}_b`} x1="431" y1="416" x2="431" y2="683" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00E87B"/>
          <stop offset="1" stopColor="#008245"/>
        </linearGradient>
      </defs>
      {/* Top bar */}
      <path
        d="M453.161 325.103L232.849 441.312V325.103L484.635 175V279.104L688 175V300.893L453.161 426.786V325.103Z"
        fill={`url(#${uid}_a)`}
      />
      {/* Bottom bar */}
      <path
        d="M423.313 566.542L203 682.751V566.542L454.786 416.439V520.543L658.152 416.439V542.332L423.313 668.225V566.542Z"
        fill={`url(#${uid}_b)`}
      />
    </svg>
  );
}

// Full wordmark: exact icon + "The Run" typography matching the logo
function TheRunWordmark({ size=32, textColor="white" }) {
  const iconH = Math.round(size * 1.16);
  return (
    <div style={{ display:"flex", alignItems:"center", gap: Math.round(size * 0.35) }}>
      <TheRunLogoIcon size={size} glow={true}/>
      <div style={{ display:"flex", flexDirection:"column", lineHeight:1 }}>
        <span style={{
          fontSize: Math.round(size * 0.38),
          fontWeight: 300,
          color: `${textColor}90`,
          fontFamily:"'Instrument Sans','Plus Jakarta Sans',sans-serif",
          letterSpacing: "0.03em",
          lineHeight: 1.15,
        }}>The</span>
        <span style={{
          fontSize: Math.round(size * 0.72),
          fontWeight: 800,
          color: textColor,
          fontFamily:"'Instrument Sans','Plus Jakarta Sans',sans-serif",
          letterSpacing: "-0.025em",
          lineHeight: 1,
        }}>Run</span>
      </div>
    </div>
  );
}

// ─── Animated Background ─────────────────────────────────────────────────────
function AnimatedBackground() {
  const canvasRef = useRef(null);
  const mouse     = useRef({ x: -999, y: -999 });
  const trail     = useRef([]);
  const sparks    = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W, H, raf, t = 0;

    const resize = () => {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Track mouse
    const onMove = (e) => {
      const prev = { ...mouse.current };
      mouse.current = { x: e.clientX, y: e.clientY };
      trail.current.push({ x: e.clientX, y: e.clientY, life: 1 });
      if (trail.current.length > 60) trail.current.shift();
      const dx = e.clientX - prev.x, dy = e.clientY - prev.y;
      const speed = Math.hypot(dx, dy);
      if (speed > 6) {
        const count = Math.min(Math.floor(speed / 4), 6);
        for (let i = 0; i < count; i++) {
          sparks.current.push({
            x: e.clientX, y: e.clientY,
            vx: (Math.random() - 0.5) * speed * 0.4 + dx * 0.2,
            vy: (Math.random() - 0.5) * speed * 0.4 + dy * 0.2,
            life: 1, r: 1.5 + Math.random() * 2.5,
            col: Math.random() > 0.5 ? [0,232,123] : [51,255,153],
          });
        }
      }
    };
    window.addEventListener("mousemove", onMove);

    // ── MOTION GRADIENT BLOBS ───────────────────────────────────────
    // Large slow-drifting colour sources — the "mesh gradient" effect
    const BLOBS = [
      // [startX%, startY%, radiusPx, r,g,b, maxAlpha, speedX, speedY, phase]
      { px:0.15, py:0.20, r:520, col:[0,200,90],   a:0.22, vx:0.00012, vy:0.00008, ph:0.0 },
      { px:0.75, py:0.65, r:480, col:[0,150,70],   a:0.18, vx:-0.00010, vy:0.00006, ph:1.2 },
      { px:0.50, py:0.10, r:380, col:[30,255,120],  a:0.12, vx:0.00007, vy:0.00014, ph:2.4 },
      { px:0.85, py:0.15, r:340, col:[0,232,123],  a:0.10, vx:-0.00006, vy:0.00010, ph:0.8 },
      { px:0.05, py:0.80, r:420, col:[0,100,50],   a:0.14, vx:0.00009, vy:-0.00007, ph:3.1 },
      { px:0.60, py:0.90, r:300, col:[20,220,100], a:0.08, vx:-0.00011, vy:-0.00009, ph:1.8 },
    ].map(b => ({
      ...b,
      x: b.px,  // stored as 0-1 fraction, multiplied by W/H each frame
      y: b.py,
    }));

    // Grid nodes (sparser — background detail)
    const COLS = 22, ROWS = 13;
    const nodes = [];
    for (let r = 0; r <= ROWS; r++) for (let c = 0; c <= COLS; c++) {
      nodes.push({
        bx: (c / COLS) * W, by: (r / ROWS) * H,
        ox: (Math.random() - .5) * 50, oy: (Math.random() - .5) * 50,
        phase: Math.random() * Math.PI * 2,
        speed: 0.20 + Math.random() * 0.28,
      });
    }

    // Small floating star-particles
    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * 0.25, vy: -0.15 - Math.random() * 0.35,
      r: 0.6 + Math.random() * 1.8,
      alpha: 0.08 + Math.random() * 0.22,
      phase: Math.random() * Math.PI * 2,
    }));

    const getPos = (n, time) => ({
      x: n.bx + n.ox * Math.sin(time * n.speed + n.phase),
      y: n.by + n.oy * Math.cos(time * n.speed * 0.7 + n.phase),
    });

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      t += 0.006;

      // ── LAYER 1: Motion gradient mesh blobs ────────────────────────
      // These are the big atmospheric colour sources — like in the screenshot
      BLOBS.forEach((b, bi) => {
        // Drift position using Lissajous-style path for organic movement
        const px = (b.px + Math.sin(t * b.vx * 1000 + b.ph) * 0.18 + Math.cos(t * b.vy * 800 + b.ph * 1.3) * 0.08) * W;
        const py = (b.py + Math.cos(t * b.vy * 1000 + b.ph) * 0.22 + Math.sin(t * b.vx * 700 + b.ph * 0.7) * 0.10) * H;
        const pulse = 1 + 0.12 * Math.sin(t * 0.8 + b.ph);
        const radius = b.r * pulse;
        const alpha  = b.a * (0.75 + 0.25 * Math.sin(t * 0.5 + b.ph));

        const g = ctx.createRadialGradient(px, py, 0, px, py, radius);
        g.addColorStop(0,   `rgba(${b.col},${alpha})`);
        g.addColorStop(0.35,`rgba(${b.col},${alpha * 0.55})`);
        g.addColorStop(0.7, `rgba(${b.col},${alpha * 0.18})`);
        g.addColorStop(1,   `rgba(${b.col},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // ── LAYER 2: Dark vignette to keep edges black ──────────────────
      const vg = ctx.createRadialGradient(W*0.5, H*0.5, H*0.2, W*0.5, H*0.5, H*1.0);
      vg.addColorStop(0, "rgba(0,0,0,0)");
      vg.addColorStop(0.65, "rgba(0,0,0,0.15)");
      vg.addColorStop(1,   "rgba(0,0,0,0.7)");
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, W, H);

      // ── LAYER 3: Fine grid overlay ─────────────────────────────────
      const mx = mouse.current.x, my = mouse.current.y;
      const CURSOR_RADIUS = 200;

      const getPos = (n, time) => ({
        x: n.bx + n.ox * Math.sin(time * n.speed + n.phase),
        y: n.by + n.oy * Math.cos(time * n.speed * 0.7 + n.phase),
      });

      // Grid lines
      const drawLine = (p1, p2) => {
        const midX = (p1.x + p2.x) / 2, midY = (p1.y + p2.y) / 2;
        const d = mx > 0 ? Math.hypot(midX - mx, midY - my) : 9999;
        const boost = Math.max(0, 1 - d / CURSOR_RADIUS) * 0.15;
        const base  = Math.max(0, (1 - Math.hypot(p1.x - p2.x, p1.y - p2.y) / 180) * 0.04);
        const alpha = base + boost;
        if (alpha < 0.004) return;
        ctx.strokeStyle = `rgba(0,232,123,${alpha})`;
        ctx.lineWidth   = 0.4 + boost * 1.8;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      };

      for (let r = 0; r <= ROWS; r++)
        for (let c = 0; c < COLS; c++)
          drawLine(getPos(nodes[r*(COLS+1)+c],t), getPos(nodes[r*(COLS+1)+c+1],t));
      for (let r = 0; r < ROWS; r++)
        for (let c = 0; c <= COLS; c++)
          drawLine(getPos(nodes[r*(COLS+1)+c],t), getPos(nodes[(r+1)*(COLS+1)+c],t));

      // Grid nodes
      nodes.forEach(n => {
        const p = getPos(n, t);
        const d = mx > 0 ? Math.hypot(p.x - mx, p.y - my) : 9999;
        const boost = Math.max(0, 1 - d / CURSOR_RADIUS);
        const glow  = 0.03 + 0.02 * Math.sin(t * 1.5 + n.phase) + boost * 0.3;
        const size  = 0.9 + boost * 2.5;
        if (boost > 0.05) {
          const dg = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, size * 4);
          dg.addColorStop(0, `rgba(0,232,123,${glow * 2.5})`);
          dg.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = dg;
          ctx.beginPath();
          ctx.arc(p.x, p.y, size * 4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,232,123,${glow})`;
        ctx.fill();
      });

      // ── LAYER 4: Cursor spotlight ───────────────────────────────────
      if (mx > 0) {
        // Large soft halo
        const sg = ctx.createRadialGradient(mx, my, 0, mx, my, 280);
        sg.addColorStop(0,   "rgba(0,232,123,0.10)");
        sg.addColorStop(0.3, "rgba(0,200,90,0.05)");
        sg.addColorStop(1,   "rgba(0,0,0,0)");
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(mx, my, 280, 0, Math.PI * 2);
        ctx.fill();

        // Inner tight ring
        ctx.beginPath();
        ctx.arc(mx, my, 13, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0,232,123,${0.35 + 0.18 * Math.sin(t * 4)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Outer pulse
        const pr = 26 + 7 * Math.sin(t * 3);
        ctx.beginPath();
        ctx.arc(mx, my, pr, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(51,255,153,${0.14 + 0.08 * Math.sin(t * 3)})`;
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }

      // ── LAYER 5: Mouse trail & sparks ──────────────────────────────
      trail.current.forEach((pt, i) => {
        pt.life -= 0.022;
        if (pt.life <= 0) return;
        const g = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, 12 * pt.life);
        g.addColorStop(0, `rgba(0,232,123,${pt.life * 0.45})`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 12 * pt.life, 0, Math.PI * 2);
        ctx.fill();
        if (i > 0 && trail.current[i-1].life > 0) {
          const prev = trail.current[i-1];
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(pt.x, pt.y);
          ctx.strokeStyle = `rgba(51,255,153,${pt.life * 0.22})`;
          ctx.lineWidth = pt.life * 2.2;
          ctx.stroke();
        }
      });
      trail.current = trail.current.filter(p => p.life > 0);

      sparks.current.forEach(s => {
        s.x += s.vx; s.y += s.vy;
        s.vx *= 0.91; s.vy *= 0.91; s.vy += 0.06;
        s.life -= 0.038;
        if (s.life <= 0) return;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * s.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.col},${s.life * 0.85})`;
        ctx.fill();
      });
      sparks.current = sparks.current.filter(s => s.life > 0);

      // ── LAYER 6: Floating star-particles ───────────────────────────
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        p.phase += 0.018;
        p.x += Math.sin(p.phase) * 0.25;
        if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        const a = p.alpha * (0.6 + 0.4 * Math.sin(p.phase * 2 + t));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,232,123,${a})`;
        ctx.fill();
      });

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <canvas ref={canvasRef} style={{
      position:"fixed", inset:0, width:"100%", height:"100%",
      pointerEvents:"none", zIndex:0,
    }}/>
  );
}

// ─── Custom cursor — targeting reticle ───────────────────────────────────────
function CursorDot() {
  const canvasRef = useRef(null);
  const pos       = useRef({ x: -200, y: -200 });
  const smooth    = useRef({ x: -200, y: -200 });
  const isBtn     = useRef(false);
  const isDown    = useRef(false);
  const rot       = useRef(0);
  const clickPulse= useRef(0);
  const raf       = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    window.addEventListener("resize", () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    });

    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      const el = document.elementFromPoint(e.clientX, e.clientY);
      isBtn.current = !!(el && (el.closest("button") || el.closest("a") || el.tagName === "BUTTON"));
    };
    const onDown = () => { isDown.current = true;  clickPulse.current = 1; };
    const onUp   = () => { isDown.current = false; };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup",   onUp);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Smooth follow with different speeds
      const lerpSpeed = isBtn.current ? 0.18 : 0.13;
      smooth.current.x += (pos.current.x - smooth.current.x) * lerpSpeed;
      smooth.current.y += (pos.current.y - smooth.current.y) * lerpSpeed;
      rot.current += isBtn.current ? 0.04 : 0.018;
      if (clickPulse.current > 0) clickPulse.current -= 0.06;

      const cx = smooth.current.x;
      const cy = smooth.current.y;
      const hover = isBtn.current;
      const pulse = Math.max(0, clickPulse.current);

      const accentFull  = "rgba(0,232,123,1)";
      const accentMid   = `rgba(0,232,123,${hover ? 0.9 : 0.6})`;
      const accentFaint = `rgba(0,232,123,${hover ? 0.25 : 0.12})`;
      const outerR = hover ? 28 : 22;
      const innerR = hover ? 5  : 4;
      const gap    = hover ? 9  : 7;  // gap between crosshair lines and center
      const lineLen= hover ? 10 : 8;

      // ── Outer glow halo ──────────────────────────────────────────
      const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, outerR * 2.8);
      halo.addColorStop(0,   `rgba(0,232,123,${hover ? 0.08 : 0.04})`);
      halo.addColorStop(1,   "rgba(0,0,0,0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, outerR * 2.8, 0, Math.PI * 2);
      ctx.fill();

      // ── Click pulse ring ─────────────────────────────────────────
      if (pulse > 0) {
        const pr = outerR + (1 - pulse) * 30;
        ctx.beginPath();
        ctx.arc(cx, cy, pr, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0,232,123,${pulse * 0.7})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // ── Outer rotating dashed arc (top-right & bottom-left) ──────
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot.current);
      ctx.strokeStyle = accentMid;
      ctx.lineWidth = hover ? 1.5 : 1.2;
      ctx.lineCap = "round";
      // Top-right arc (90° sweep)
      ctx.beginPath();
      ctx.arc(0, 0, outerR, -Math.PI*0.08, Math.PI*0.42);
      ctx.stroke();
      // Bottom-left arc
      ctx.beginPath();
      ctx.arc(0, 0, outerR, Math.PI*0.92, Math.PI*1.42);
      ctx.stroke();
      ctx.restore();

      // ── Counter-rotating inner arc (top-left & bottom-right) ─────
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-rot.current * 1.4);
      ctx.strokeStyle = `rgba(0,232,123,${hover ? 0.5 : 0.3})`;
      ctx.lineWidth = hover ? 1.2 : 0.8;
      // Top-left arc
      ctx.beginPath();
      ctx.arc(0, 0, outerR * 0.65, Math.PI*1.08, Math.PI*1.48);
      ctx.stroke();
      // Bottom-right arc
      ctx.beginPath();
      ctx.arc(0, 0, outerR * 0.65, Math.PI*0.08, Math.PI*0.48);
      ctx.stroke();
      ctx.restore();

      // ── Static crosshair lines (4 directions) ────────────────────
      ctx.strokeStyle = accentFull;
      ctx.lineWidth   = hover ? 1.5 : 1.2;
      ctx.lineCap     = "round";
      // Top
      ctx.beginPath(); ctx.moveTo(cx, cy - gap); ctx.lineTo(cx, cy - gap - lineLen); ctx.stroke();
      // Bottom
      ctx.beginPath(); ctx.moveTo(cx, cy + gap); ctx.lineTo(cx, cy + gap + lineLen); ctx.stroke();
      // Left
      ctx.beginPath(); ctx.moveTo(cx - gap, cy); ctx.lineTo(cx - gap - lineLen, cy); ctx.stroke();
      // Right
      ctx.beginPath(); ctx.moveTo(cx + gap, cy); ctx.lineTo(cx + gap + lineLen, cy); ctx.stroke();

      // ── Corner tick marks ─────────────────────────────────────────
      const tickR = outerR + 6;
      const tickLen = hover ? 6 : 4;
      [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([sx,sy]) => {
        ctx.strokeStyle = `rgba(0,232,123,${hover ? 0.6 : 0.3})`;
        ctx.lineWidth = 0.8;
        // horizontal tick
        ctx.beginPath();
        ctx.moveTo(cx + sx * tickR, cy + sy * tickR);
        ctx.lineTo(cx + sx * (tickR + tickLen), cy + sy * tickR);
        ctx.stroke();
        // vertical tick
        ctx.beginPath();
        ctx.moveTo(cx + sx * tickR, cy + sy * tickR);
        ctx.lineTo(cx + sx * tickR, cy + sy * (tickR + tickLen));
        ctx.stroke();
      });

      // ── Center dot ───────────────────────────────────────────────
      const dotGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, innerR * 3);
      dotGlow.addColorStop(0,  `rgba(0,232,123,${hover ? 1 : 0.9})`);
      dotGlow.addColorStop(0.4,`rgba(0,232,123,${hover ? 0.5 : 0.3})`);
      dotGlow.addColorStop(1,  "rgba(0,0,0,0)");
      ctx.fillStyle = dotGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, innerR * 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
      ctx.fillStyle = hover ? "#33FF99" : "#00E87B";
      ctx.fill();

      // ── Dot exact position (instantaneous, no lag) ───────────────
      ctx.beginPath();
      ctx.arc(pos.current.x, pos.current.y, 1.5, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.8)";
      ctx.fill();

      raf.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup",   onUp);
    };
  }, []);

  return (
    <canvas ref={canvasRef} style={{
      position:"fixed", inset:0,
      width:"100%", height:"100%",
      pointerEvents:"none",
      zIndex:9999,
    }}/>
  );
}

// ─── 3D Tilt Card wrapper ─────────────────────────────────────────────────────
function TiltCard({ children, style={}, className, intensity=8, glare=true, onClick }) {
  const ref = useRef(null);
  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    el.style.transform = `perspective(800px) rotateY(${x * intensity}deg) rotateX(${-y * intensity}deg) translateZ(4px)`;
    if (glare) {
      const glareEl = el.querySelector(".tilt-glare");
      if (glareEl) {
        const angle = Math.atan2(y, x) * (180 / Math.PI);
        glareEl.style.background = `linear-gradient(${angle}deg, rgba(255,255,255,0.08) 0%, transparent 60%)`;
        glareEl.style.opacity = "1";
      }
    }
  };
  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(800px) rotateY(0deg) rotateX(0deg) translateZ(0px)";
    el.style.transition = "transform 0.5s ease";
    const glareEl = el.querySelector(".tilt-glare");
    if (glareEl) glareEl.style.opacity = "0";
  };
  const handleEnter = () => {
    if (ref.current) ref.current.style.transition = "transform 0.1s ease";
  };
  return (
    <div ref={ref} style={{ position:"relative", ...style }}
      onMouseMove={handleMove} onMouseLeave={handleLeave} onMouseEnter={handleEnter}
      onClick={onClick}>
      {glare && <div className="tilt-glare" style={{ position:"absolute", inset:0, borderRadius:"inherit", opacity:0, pointerEvents:"none", transition:"opacity 0.3s", zIndex:1 }}/>}
      {children}
    </div>
  );
}

// ─── Glass Card ───────────────────────────────────────────────────────────────
function GlassCard({ children, style={}, accent, glow=false, tilt=false }) {
  const inner = (
    <div style={{
      background: accent
        ? `linear-gradient(135deg, ${accent}14 0%, rgba(19,19,19,0.95) 60%)`
        : "rgba(19,19,19,0.88)",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      border: `1px solid ${accent ? accent+"30" : "rgba(255,255,255,0.06)"}`,
      borderRadius: 20,
      position: "relative",
      overflow: "hidden",
      boxShadow: glow && accent
        ? `0 0 40px ${accent}14, 0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 ${accent}20`
        : "0 20px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
      ...style,
    }}>
      {accent && <div style={{ position:"absolute", top:0, left:0, right:0, height:1, background:`linear-gradient(90deg, transparent 0%, ${accent}60 50%, transparent 100%)` }}/>}
      {children}
    </div>
  );
  return tilt ? <TiltCard style={{ borderRadius:20 }}>{inner}</TiltCard> : inner;
}


// ─── Responsive hook ─────────────────────────────────────────────────────────
function useWindowWidth() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  useEffect(() => {
    const onResize = () => setW(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return w;
}

// ─── Animation hook ───────────────────────────────────────────────────────────
function useInView(ref, threshold = 0.15) {
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return vis;
}

// Scroll-reveal helper — attach to any element
// Returns { ref, style } — spread style onto the element
function useReveal({ delay=0, dir="up", distance=28, duration=0.6, threshold=0.12 }={}) {
  const ref = useRef(null);
  const vis = useInView(ref, threshold);
  const translateMap = { up:`translateY(${distance}px)`, down:`translateY(-${distance}px)`, left:`translateX(${distance}px)`, right:`translateX(-${distance}px)`, scale:"scale(0.94)" };
  return {
    ref,
    style: {
      opacity:    vis ? 1 : 0,
      transform:  vis ? "none" : (translateMap[dir] || translateMap.up),
      transition: `opacity ${duration}s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform ${duration}s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      willChange: "opacity, transform",
    },
  };
}

// ─── Animated counter ────────────────────────────────────────────────────────
function Counter({ value, prefix="", suffix="", dur=1200, dec=0 }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const frame = () => {
      const p = Math.min((Date.now()-start)/dur, 1);
      const e = 1-(1-p)**3;
      setN(+(e*value).toFixed(dec));
      if (p<1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }, [value]);
  return <span>{prefix}{n.toLocaleString()}{suffix}</span>;
}

// ─── Particle canvas ──────────────────────────────────────────────────────────
function ParticleField({ color="#C8A84B", count=40, opacity=0.35 }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W = canvas.width = canvas.offsetWidth;
    let H = canvas.height = canvas.offsetHeight;
    const pts = Array.from({length:count},()=>({
      x: Math.random()*W, y: Math.random()*H,
      vx:(Math.random()-.5)*.4, vy:(Math.random()-.5)*.4,
      r: Math.random()*1.5+.5, a: Math.random()*Math.PI*2,
    }));
    let raf;
    const draw = () => {
      ctx.clearRect(0,0,W,H);
      pts.forEach(p => {
        p.x+=p.vx; p.y+=p.vy; p.a+=.015;
        if(p.x<0)p.x=W; if(p.x>W)p.x=0;
        if(p.y<0)p.y=H; if(p.y>H)p.y=0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r*(1+.3*Math.sin(p.a)), 0, Math.PI*2);
        ctx.fillStyle = color+Math.floor(opacity*255).toString(16).padStart(2,"0");
        ctx.fill();
      });
      // draw connecting lines
      for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++){
        const dx=pts[i].x-pts[j].x, dy=pts[i].y-pts[j].y;
        const dist=Math.sqrt(dx*dx+dy*dy);
        if(dist<80){
          ctx.beginPath();
          ctx.moveTo(pts[i].x,pts[i].y);
          ctx.lineTo(pts[j].x,pts[j].y);
          ctx.strokeStyle=color+Math.floor((1-dist/80)*opacity*.5*255).toString(16).padStart(2,"0");
          ctx.lineWidth=.5;
          ctx.stroke();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [color, count, opacity]);
  return <canvas ref={ref} style={{ position:"absolute", inset:0, width:"100%", height:"100%", pointerEvents:"none" }} />;
}

// ─── SVG Illustrations ────────────────────────────────────────────────────────
function IlluStepLadder({ color="#00E87B", steps=5, activeStep=2, size=180 }) {
  const barH = 18, gap = 10, total = steps*(barH+gap)-gap;
  const startY = (size-total)/2;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{overflow:"visible"}}>
      <defs>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      {Array.from({length:steps}).map((_,i)=>{
        const w = size * (0.4 + (i/steps)*0.6);
        const y = startY + i*(barH+gap);
        const active = i === activeStep;
        const done = i < activeStep;
        const col = done||active ? color : C.dim;
        const alpha = done ? "FF" : active ? "CC" : "40";
        return (
          <g key={i}>
            <rect x={(size-w)/2} y={y} width={w} height={barH} rx={4}
              fill={col+alpha} stroke={col} strokeWidth={active?1.5:0.5} strokeOpacity={done||active?0.8:0.3}
              filter={active?"url(#glow)":"none"}
            />
            {done && (
              <text x={size/2} y={y+barH/2+5} textAnchor="middle" fill="#000" fontSize={10} fontWeight="700">✓</text>
            )}
            {active && (
              <circle cx={size/2} cy={y+barH/2} r={3} fill={color}>
                <animate attributeName="r" values="2;5;2" dur="1.5s" repeatCount="indefinite"/>
                <animate attributeName="opacity" values="1;0.4;1" dur="1.5s" repeatCount="indefinite"/>
              </circle>
            )}
            <text x={12} y={y+barH/2+4} fill={col} fontSize={9} fontWeight="700" opacity={done||active?0.9:0.3}>
              {`${i+1}×${(1.8*Math.pow(1.6,i)).toFixed(1)}`}
            </text>
          </g>
        );
      })}
      {/* Cash out arrows */}
      {Array.from({length:steps}).map((_,i)=>{
        if(i>=activeStep) return null;
        return (
          <text key={i} x={size-10} y={startY+i*(barH+gap)+barH/2+4} fill={color} fontSize={10} opacity={0.5} textAnchor="end">→</text>
        );
      })}
    </svg>
  );
}

function IlluPool({ color="#00E87B", size=100 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <defs>
        <radialGradient id="pg" cx="50%" cy="50%">
          <stop offset="0%" stopColor={color} stopOpacity="0.5"/>
          <stop offset="100%" stopColor={color} stopOpacity="0.05"/>
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="44" fill="url(#pg)" stroke={color} strokeWidth="1" strokeOpacity="0.4"/>
      {[30,22,14].map((r,i)=>(
        <circle key={i} cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="0.8" strokeOpacity={0.2+i*0.15}
          strokeDasharray="3 4">
          <animateTransform attributeName="transform" type="rotate" from={i%2===0?"0 50 50":"360 50 50"} to={i%2===0?"360 50 50":"0 50 50"} dur={`${8-i*2}s`} repeatCount="indefinite"/>
        </circle>
      ))}
      <circle cx="50" cy="50" r="6" fill={color} opacity="0.9">
        <animate attributeName="r" values="5;8;5" dur="2s" repeatCount="indefinite"/>
      </circle>
      {[0,72,144,216,288].map((deg,i)=>{
        const rad = deg*Math.PI/180;
        const x = 50+32*Math.cos(rad), y = 50+32*Math.sin(rad);
        return <circle key={i} cx={x} cy={y} r={2.5} fill={color} opacity="0.6"><animate attributeName="opacity" values={`0.6;1;0.6`} dur={`${1+i*.4}s`} repeatCount="indefinite"/></circle>
      })}
    </svg>
  );
}

function IlluMultiplier({ color="#00E87B", value="40x", size=90 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 90 90">
      <defs>
        <radialGradient id="mg">
          <stop offset="0%" stopColor={color} stopOpacity="0.25"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </radialGradient>
        <filter id="glow2"><feGaussianBlur stdDeviation="3"/></filter>
      </defs>
      <circle cx="45" cy="45" r="40" fill="url(#mg)"/>
      {[38,30].map((r,i)=>(
        <circle key={i} cx="45" cy="45" r={r} fill="none" stroke={color} strokeWidth={i===0?1.5:0.8} strokeOpacity={0.3+i*0.2} strokeDasharray="4 6">
          <animateTransform attributeName="transform" type="rotate" from="0 45 45" to="360 45 45" dur={`${10-i*3}s`} repeatCount="indefinite"/>
        </circle>
      ))}
      <text x="45" y="53" textAnchor="middle" fill={color} fontSize="22" fontWeight="900" fontFamily="'Bebas Neue', sans-serif">{value}</text>
    </svg>
  );
}


// ─── Step chain ───────────────────────────────────────────────────────────────
function StepChain({ steps, active, color }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:0 }}>
      {Array.from({length:steps}).map((_,i) => (
        <div key={i} style={{ display:"flex", alignItems:"center" }}>
          <div style={{
            width:30, height:30, borderRadius:"50%",
            background: i<active ? color : i===active ? "transparent" : C.surface,
            border: `2px solid ${i<=active ? color : C.border}`,
            display:"flex", alignItems:"center", justifyContent:"center",
            fontSize:11, fontWeight:800, color: i<active ? "#000" : i===active ? color : C.dim,
            boxShadow: i===active ? `0 0 16px ${color}60` : "none",
            transition:"all 0.4s cubic-bezier(.4,0,.2,1)",
            position:"relative",
          }}>
            {i<active ? "✓" : i+1}
            {i===active && (
              <div style={{
                position:"absolute", inset:-4, borderRadius:"50%",
                border:`2px solid ${color}`,
                animation:"ping 1.5s ease-out infinite",
                opacity:0,
              }}/>
            )}
          </div>
          {i<steps-1 && (
            <div style={{
              width:36, height:2,
              background: i<active ? color : C.border,
              transition:"background 0.4s ease",
              position:"relative",
            }}>
              {i===active-1 && (
                <div style={{
                  position:"absolute", top:0, left:0, height:"100%", width:"100%",
                  background:`linear-gradient(90deg, ${color}, transparent)`,
                  animation:"shimmer 1.5s linear infinite",
                }}/>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Run card ─────────────────────────────────────────────────────────────────
function RunCard({ run, selected, onSelect }) {
  const [hov, setHov] = useState(false);
  return (
    <TiltCard intensity={selected ? 5 : 9} glare={true} style={{ borderRadius:18, cursor:"pointer" }}
      onClick={()=>onSelect(run.id)}>
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{
        border:`1px solid ${selected ? run.color+"60" : hov ? run.color+"30" : "rgba(255,255,255,0.06)"}`,
        borderRadius:18, padding:24,
        background: selected
          ? `linear-gradient(145deg, ${run.color}20 0%, rgba(19,19,19,0.95) 60%)`
          : `linear-gradient(145deg, ${run.color}08 0%, rgba(19,19,19,0.92) 70%)`,
        backdropFilter:"blur(20px)",
        transition:"border-color 0.25s, background 0.25s",
        position:"relative", overflow:"hidden",
        boxShadow: selected
          ? `0 0 50px ${run.color}30, 0 24px 60px rgba(0,0,0,0.7), inset 0 1px 0 ${run.color}35`
          : `0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)`,
        minHeight: 320,
      }}>
      {/* Top gradient line */}
      <div style={{
        position:"absolute", top:0, left:0, right:0, height:2,
        background: selected ? `linear-gradient(90deg, transparent, ${run.color}, transparent)`
          : hov ? `linear-gradient(90deg, transparent, ${run.color}60, transparent)` : "transparent",
        transition:"all 0.25s",
      }}/>
      {/* Background glow */}
      {selected && (
        <div style={{
          position:"absolute", top:-40, right:-40, width:120, height:120, borderRadius:"50%",
          background:`radial-gradient(circle, ${run.color}15, transparent 70%)`,
          pointerEvents:"none",
        }}/>
      )}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
        <div>
          <div style={{ fontSize:9, fontWeight:800, letterSpacing:"0.2em", color:run.color, marginBottom:4 }}>{run.tag}</div>
          <div style={{ fontSize:20, fontWeight:900, color:C.text, letterSpacing:"0.06em", fontFamily:"'Bebas Neue', cursive", lineHeight:1, display:"flex", alignItems:"center", gap:6 }}>
            <Icon name={run.icon} size={18} color={run.color}/>{run.label}
          </div>
        </div>
        <div style={{ fontSize:11, fontWeight:600, color:C.muted, background:C.bg, border:`1px solid ${C.border}`, padding:"4px 10px", borderRadius:20 }}>{run.sub}</div>
      </div>
      <div style={{ marginBottom:18, display:"flex", justifyContent:"center" }}>
        <IlluMultiplier color={run.color} value={run.mult.split("–")[1].trim()} size={80}/>
      </div>
      <div style={{ display:"flex", gap:8, marginBottom:16 }}>
        {[["STEPS",run.steps],["DURATION",run.dur],["MAX",run.mult.split("–")[1]]].map(([k,v])=>(
          <div key={k} style={{
            flex:1, borderRadius:10, padding:"10px 12px",
            background:`rgba(0,0,0,0.35)`,
            border:`1px solid ${k==="MAX" ? run.color+"30" : "rgba(255,255,255,0.06)"}`,
            backdropFilter:"blur(8px)",
          }}>
            <div style={{ fontSize:8, color:C.dim, letterSpacing:"0.15em", marginBottom:4 }}>{k}</div>
            <div style={{ fontSize:14, fontWeight:800, color: k==="MAX" ? run.color : C.text, fontFamily:"'Bebas Neue', cursive",
              textShadow: k==="MAX" ? `0 0 12px ${run.color}60` : "none"
            }}>{v}</div>
          </div>
        ))}
      </div>
      <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>
        {run.markets.map(m=>(
          <span key={m} style={{ fontSize:9, padding:"3px 8px", borderRadius:4, background:`${run.color}18`, color:run.color, fontWeight:700, letterSpacing:"0.05em" }}>{m}</span>
        ))}
      </div>
      {selected && (
        <div style={{
          marginTop:18, padding:"13px 16px",
          background:`linear-gradient(135deg, ${run.color}22, ${run.color}0A)`,
          borderRadius:10, border:`1px solid ${run.color}45`,
          fontSize:12, color:run.color, fontWeight:800, textAlign:"center", letterSpacing:"0.15em",
          display:"flex", alignItems:"center", justifyContent:"center", gap:6,
          boxShadow:`0 0 16px ${run.color}20`,
        }}>
          <Icon name={run.icon} size={16} color={run.color}/> ENTER THIS RUN →
        </div>
      )}
    </div>
    </TiltCard>
  );
}

// ─── Animated market bar ──────────────────────────────────────────────────────
function MarketBar({ market, delay=0 }) {
  const ref = useRef(null);
  const vis = useInView(ref);
  return (
    <div ref={ref} style={{
      background:`linear-gradient(145deg, ${market.color}10 0%, rgba(19,19,19,0.92) 60%)`,
      backdropFilter:"blur(16px)",
      border:`1px solid ${market.color}25`,
      borderRadius:18, padding:22, position:"relative", overflow:"hidden",
      transition:"all 0.28s cubic-bezier(.4,0,.2,1)",
      boxShadow:`0 16px 40px rgba(0,0,0,0.4), inset 0 1px 0 ${market.color}20`,
    }}
    onMouseEnter={e=>{e.currentTarget.style.borderColor=market.color+"60";e.currentTarget.style.transform="translateY(-4px) scale(1.01)";e.currentTarget.style.boxShadow=`0 24px 50px rgba(0,0,0,0.5), 0 0 30px ${market.color}20, inset 0 1px 0 ${market.color}30`}}
    onMouseLeave={e=>{e.currentTarget.style.borderColor=market.color+"25";e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow=`0 16px 40px rgba(0,0,0,0.4), inset 0 1px 0 ${market.color}20`}}
    >
      <div style={{ position:"absolute", top:-10, right:-10, opacity:0.06, lineHeight:1 }}>
        <Icon name={market.icon} size={60} color={market.color}/>
      </div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
        <div style={{ width:44, height:44, borderRadius:12, background:`linear-gradient(135deg, ${market.color}, ${market.color}BB)`, boxShadow:`0 4px 16px ${market.color}50`, display:"flex", alignItems:"center", justifyContent:"center" }}>
          <Icon name={market.icon} size={22} color="white"/>
        </div>
        <span style={{ fontSize:9, padding:"2px 9px", borderRadius:3, background:`${market.color}18`, color:market.color, fontWeight:800, border:`1px solid ${market.color}30` }}>TYPE {market.id}</span>
      </div>
      <div style={{ fontSize:16, fontWeight:800, color:C.text, marginBottom:6 }}>{market.label}</div>
      <div style={{ fontSize:12, color:C.muted, marginBottom:14, fontStyle:"italic", lineHeight:1.5 }}>"{market.desc}"</div>
      {/* Activity bar */}
      <div style={{ marginBottom:8 }}>
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
          <span style={{ fontSize:9, color:C.dim, letterSpacing:"0.1em" }}>ACTIVITY</span>
          <span style={{ fontSize:10, fontWeight:800, color:market.color }}>{market.pct}%</span>
        </div>
        <div style={{ height:5, background:C.border, borderRadius:3, overflow:"hidden" }}>
          <div style={{
            height:"100%", borderRadius:3,
            background:`linear-gradient(90deg, ${market.color}, ${market.color}80)`,
            width: vis ? `${market.pct}%` : "0%",
            transition:`width 1s cubic-bezier(.4,0,.2,1) ${delay}ms`,
            boxShadow:`0 0 8px ${market.color}60`,
          }}/>
        </div>
      </div>
      <div style={{ fontSize:11, color:market.color, fontWeight:700 }}>↑ {market.feel}</div>
    </div>
  );
}

// ─── Leaderboard row ──────────────────────────────────────────────────────────
function LeaderRow({ p, i, delay }) {
  const ref  = useRef(null);
  const vis  = useInView(ref);
  const [hov, setHov] = useState(false);
  const av   = PLAYER_AVATARS.find(a => a.id === p.avatar) || PLAYER_AVATARS[0];
  const col  = p.accent;
  const isTop3 = i < 3;
  const RANK_LABELS = ["🥇","🥈","🥉"];

  return (
    <div ref={ref}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display:"flex", alignItems:"center", gap:14,
        padding: isTop3 ? "18px 22px" : "14px 20px",
        borderRadius:16,
        background: hov
          ? `linear-gradient(135deg, ${col}18, rgba(16,16,16,0.98))`
          : isTop3
            ? `linear-gradient(135deg, ${col}12 0%, rgba(12,12,12,0.96) 70%)`
            : "rgba(255,255,255,0.025)",
        border:`1px solid ${hov ? col+"60" : isTop3 ? col+"30" : "rgba(255,255,255,0.06)"}`,
        boxShadow: hov
          ? `0 0 30px ${col}20, 0 8px 32px rgba(0,0,0,0.5), inset 0 1px 0 ${col}15`
          : isTop3 ? `0 0 20px ${col}10, inset 0 1px 0 ${col}10` : "none",
        opacity: vis ? 1 : 0,
        transform: vis ? "none" : "translateX(-28px)",
        transition:`all 0.45s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
        position:"relative", overflow:"hidden",
        cursor:"default",
      }}>

      {/* Animated left border on hover */}
      <div style={{
        position:"absolute", left:0, top:0, bottom:0, width:3,
        background:`linear-gradient(180deg, ${col}, ${col}40)`,
        borderRadius:"4px 0 0 4px",
        opacity: hov ? 1 : isTop3 ? 0.5 : 0,
        transition:"opacity 0.3s",
      }}/>

      {/* Rank */}
      <div style={{
        width:40, textAlign:"center", flexShrink:0,
      }}>
        {isTop3
          ? <div style={{ fontSize:22, lineHeight:1 }}>{RANK_LABELS[i]}</div>
          : <div style={{
              fontSize:13, fontWeight:900, color:hov?col:C.muted,
              fontFamily:"'Bebas Neue',cursive", letterSpacing:"0.05em",
              transition:"color 0.2s",
            }}>#{p.rank}</div>
        }
      </div>

      {/* Avatar with ring */}
      <div style={{ position:"relative", width:48, height:48, flexShrink:0 }}>
        {/* Progress ring */}
        <svg width="48" height="48" viewBox="0 0 48 48"
          style={{ position:"absolute", inset:0, transform:"rotate(-90deg)" }}>
          <circle cx="24" cy="24" r="21" fill="none"
            stroke="rgba(255,255,255,0.06)" strokeWidth="2.5"/>
          <circle cx="24" cy="24" r="21" fill="none"
            stroke={col} strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={`${vis ? p.pct*1.32 : 0} 132`}
            style={{ transition:`stroke-dasharray 1.4s cubic-bezier(.4,0,.2,1) ${delay+200}ms`,
              filter:`drop-shadow(0 0 4px ${col}80)` }}/>
        </svg>
        {/* Avatar */}
        <div style={{ position:"absolute", top:4, left:4, width:40, height:40, borderRadius:"50%", overflow:"hidden" }}>
          {av.svg(40)}
        </div>
      </div>

      {/* Name + tier */}
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4 }}>
          <span style={{ fontSize:14, fontWeight:800, color:hov?"white":C.text, transition:"color 0.2s", letterSpacing:"-0.01em" }}>{p.name}</span>
          <div style={{
            padding:"2px 8px", borderRadius:100,
            background:`${col}15`, border:`1px solid ${col}30`,
            fontSize:8, fontWeight:700, color:col, letterSpacing:"0.12em",
          }}>{p.tier.toUpperCase()}</div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontSize:9.5, color:C.muted, letterSpacing:"0.05em" }}>
            🔥 {p.streak}-streak
          </span>
          <span style={{ fontSize:9.5, color:C.muted }}>
            {p.winRate} win rate
          </span>
        </div>
      </div>

      {/* Volume */}
      <div style={{ textAlign:"right", flexShrink:0 }}>
        <div style={{
          fontSize: isTop3 ? 20 : 16, fontWeight:900,
          color: hov ? col : isTop3 ? "white" : C.text,
          fontFamily:"'Bebas Neue',cursive", letterSpacing:"0.02em",
          transition:"color 0.2s",
          textShadow: hov || isTop3 ? `0 0 20px ${col}50` : "none",
        }}>{p.vol}</div>
        <div style={{ fontSize:8, color:C.dim, letterSpacing:"0.1em", marginTop:1 }}>VOLUME</div>
      </div>
    </div>
  );
}

// ─── BENTO INTRO + INFOGRAPHICS ──────────────────────────────────────────────

function AnimatedRing({ pct, color, size=110, stroke=10, label, sublabel, delay=0 }) {
  const ref = useRef(null);
  const vis = useInView(ref, 0.2);
  const r = (size - stroke * 2) / 2;
  const circ = 2 * Math.PI * r;
  const filled = vis ? (pct / 100) * circ : 0;
  return (
    <div ref={ref} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:6 }}>
      <div style={{ position:"relative", width:size, height:size }}>
        <svg width={size} height={size} style={{ transform:"rotate(-90deg)" }}>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={C.border} strokeWidth={stroke}/>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
            strokeDasharray={`${filled.toFixed(1)} ${circ.toFixed(1)}`}
            strokeLinecap="round"
            style={{ transition:`stroke-dasharray 1.4s cubic-bezier(.4,0,.2,1) ${delay}ms` }}
          />
        </svg>
        <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
          <span style={{ fontSize:22, fontWeight:900, color, fontFamily:"'Bebas Neue',cursive", lineHeight:1 }}>{pct}%</span>
        </div>
      </div>
      <div style={{ textAlign:"center" }}>
        <div style={{ fontSize:11, fontWeight:800, color:C.text, letterSpacing:"0.06em" }}>{label}</div>
        <div style={{ fontSize:10, color:C.muted, marginTop:2 }}>{sublabel}</div>
      </div>
    </div>
  );
}

function MiniSparkline({ data, color, width=120, height=40 }) {
  const ref = useRef(null);
  const vis = useInView(ref, 0.1);
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / (max - min || 1)) * (height - 6) - 3;
    return `${x},${y}`;
  }).join(" ");
  return (
    <div ref={ref}>
      <svg width={width} height={height} style={{ overflow:"visible" }}>
        <defs>
          <linearGradient id={`sg${color.replace("#","")}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.3"/>
            <stop offset="100%" stopColor={color} stopOpacity="0"/>
          </linearGradient>
        </defs>
        <polyline
          points={pts} fill="none" stroke={color} strokeWidth={1.8}
          strokeLinejoin="round" strokeLinecap="round"
          style={{ opacity: vis ? 1 : 0, transition:"opacity 0.6s ease 0.3s" }}
        />
        <circle
          cx={data.length > 0 ? ((data.length-1)/(data.length-1))*width : 0}
          cy={pts.split(" ").pop()?.split(",")[1] ?? 0}
          r={3.5} fill={color}
          style={{ opacity: vis ? 1 : 0, transition:"opacity 0.4s ease 0.8s" }}
        />
      </svg>
    </div>
  );
}

function FlowStep({ n, label, sub, color, isLast }) {
  const ref = useRef(null);
  const vis = useInView(ref, 0.1);
  return (
    <div ref={ref} style={{
      display:"flex", flexDirection:"column", alignItems:"center", gap:6,
      opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(12px)",
      transition:`all 0.5s cubic-bezier(.4,0,.2,1) ${n * 120}ms`,
    }}>
      <div style={{
        width:44, height:44, borderRadius:"50%",
        background:`${color}18`, border:`1.5px solid ${color}60`,
        display:"flex", alignItems:"center", justifyContent:"center",
        fontSize:18, fontWeight:900, color, fontFamily:"'Bebas Neue',cursive",
        boxShadow: vis ? `0 0 20px ${color}30` : "none",
        transition:"box-shadow 0.6s ease 0.4s",
      }}>{n}</div>
      {!isLast && (
        <div style={{ width:1, height:20, background:`linear-gradient(to bottom, ${color}60, transparent)` }}/>
      )}
      <div style={{ textAlign:"center", maxWidth:80 }}>
        <div style={{ fontSize:11, fontWeight:800, color:C.text, letterSpacing:"0.05em" }}>{label}</div>
        <div style={{ fontSize:9.5, color:C.muted, marginTop:2, lineHeight:1.4 }}>{sub}</div>
      </div>
    </div>
  );
}


// ─── Lane Card ────────────────────────────────────────────────────────────────
function LaneCard({ r, idx, stops, onClick }) {
  const [hov, setHov] = useState(false);
  const [tick, setTick] = useState(0);
  const winW = useWindowWidth();
  const isMobile = winW < 768;
  const isTablet = winW < 1024;

  useEffect(() => {
    if (!hov) return;
    const iv = setInterval(() => setTick(t => t + 1), 40);
    return () => { clearInterval(iv); setTick(0); };
  }, [hov]);

  const col = r.color;
  const shimX = (tick * 1.4) % 120;

  // Distinct vivid gradient per tier
  const CARD_GRADIENTS = [
    // Quick — bright lime-green top, deep green bottom
    { idle:`linear-gradient(160deg, #33FF99 0%, #00E87B 30%, #003520 70%, #001510 100%)`,
      hover:`linear-gradient(160deg, #55FFaa 0%, #22FF88 30%, #004828 70%, #001d14 100%)` },
    // Creator — electric green top, dark green bottom
    { idle:`linear-gradient(160deg, #00E87B 0%, #00C868 30%, #002e1c 70%, #001008 100%)`,
      hover:`linear-gradient(160deg, #22FF88 0%, #00E87B 30%, #003d24 70%, #001510 100%)` },
    // Oracle — deep forest green top, near-black bottom
    { idle:`linear-gradient(160deg, #00C868 0%, #00A055 30%, #002018 70%, #000d06 100%)`,
      hover:`linear-gradient(160deg, #00E87B 0%, #00C868 30%, #002e1c 70%, #001008 100%)` },
  ];
  const grad = CARD_GRADIENTS[idx] || CARD_GRADIENTS[0];

  return (
    <TiltCard intensity={9} glare style={{ borderRadius:22, cursor:"pointer", height:"100%" }} onClick={onClick}>
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        onTouchStart={() => setHov(true)}
        onTouchEnd={() => setTimeout(()=>setHov(false), 300)}
        style={{
          borderRadius:22,
          padding:"26px 24px 24px",
          position:"relative", overflow:"hidden",
          height:"100%",
          background: hov ? grad.hover : grad.idle,
          boxShadow: hov
            ? `0 0 0 1.5px ${col}, 0 0 50px ${col}80, 0 0 100px ${col}25, 0 28px 60px rgba(0,0,0,0.7)`
            : `0 0 0 1px ${col}40, 0 16px 40px ${col}20, 0 8px 20px rgba(0,0,0,0.5)`,
          transition:"background 0.4s ease, box-shadow 0.35s ease",
        }}>

        {/* ── Animated shimmer sweep on hover ── */}
        {hov && (
          <div style={{
            position:"absolute", top:0, bottom:0,
            left:`${shimX - 40}%`, width:"35%",
            background:"linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)",
            pointerEvents:"none", zIndex:2,
            transform:"skewX(-20deg)",
          }}/>
        )}

        {/* ── Animated inner glow pulse on hover ── */}
        {hov && (
          <div style={{
            position:"absolute", inset:0, borderRadius:22,
            background:`radial-gradient(ellipse at 50% 0%, ${col}40 0%, transparent 65%)`,
            opacity: 0.6 + 0.4 * Math.sin(tick * 0.12),
            pointerEvents:"none", zIndex:1,
            transition:"opacity 0.1s",
          }}/>
        )}

        {/* ── Top edge glow line ── */}
        <div style={{
          position:"absolute", top:0, left:"10%", right:"10%", height:2, borderRadius:1,
          background:`linear-gradient(90deg, transparent, ${col}, white, ${col}, transparent)`,
          opacity: hov ? 1 : 0.4,
          transition:"opacity 0.3s",
          boxShadow: hov ? `0 0 12px 2px ${col}` : "none",
          zIndex:3,
        }}/>

        {/* ── Content (above glows) ── */}
        <div style={{ position:"relative", zIndex:4 }}>

          {/* Header */}
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
            {/* Icon box + tier label */}
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <div style={{
                width:42, height:42, borderRadius:13,
                background: hov ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.18)",
                border:"1.5px solid rgba(255,255,255,0.35)",
                display:"flex", alignItems:"center", justifyContent:"center",
                boxShadow: hov ? `0 0 16px ${col}80` : `0 4px 12px rgba(0,0,0,0.3)`,
                transition:"all 0.3s",
              }}>
                <Icon name={r.icon} size={21} color="white"/>
              </div>
              <div>
                <div style={{ fontSize:9, fontWeight:900, color:"rgba(255,255,255,0.9)", letterSpacing:"0.28em" }}>{r.tag}</div>
                <div style={{ fontSize:9, fontWeight:600, color:"rgba(255,255,255,0.5)", letterSpacing:"0.1em", marginTop:1 }}>{r.dur} · {r.steps} steps</div>
              </div>
            </div>
            {/* Price pill */}
            <div style={{
              padding:"5px 13px", borderRadius:20,
              background:"rgba(0,0,0,0.4)",
              border:"1px solid rgba(255,255,255,0.25)",
              fontSize:12, fontWeight:900, color:"white",
              letterSpacing:"0.05em",
              boxShadow:"0 2px 8px rgba(0,0,0,0.4)",
            }}>{r.sub}</div>
          </div>

          {/* Title */}
          <div style={{
            fontSize:"clamp(22px,4vw,34px)", fontFamily:"'Bebas Neue',cursive",
            letterSpacing:"0.05em", color:"white", lineHeight:1,
            marginBottom:6,
            textShadow: hov ? `0 0 30px rgba(255,255,255,0.5), 0 2px 8px rgba(0,0,0,0.5)` : "0 2px 8px rgba(0,0,0,0.4)",
            transition:"text-shadow 0.3s",
          }}>{r.label}</div>

          {/* Tagline */}
          <div style={{
            fontSize:12.5, color:"rgba(255,255,255,0.72)",
            marginBottom:22, lineHeight:1.5, fontWeight:500,
          }}>{r.tagline}</div>

          {/* Multiplier box */}
          <div style={{
            display:"inline-flex", alignItems:"baseline", gap:8,
            background: hov ? "rgba(0,0,0,0.45)" : "rgba(0,0,0,0.35)",
            border:`1px solid ${hov ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.15)"}`,
            borderRadius:12, padding:"10px 18px",
            marginBottom:18,
            boxShadow: hov ? `inset 0 0 20px ${col}20` : "none",
            transition:"all 0.3s",
          }}>
            <div style={{
              fontSize:38, fontWeight:900, color:"white",
              fontFamily:"'Bebas Neue',cursive", lineHeight:1,
              textShadow: hov ? `0 0 24px rgba(255,255,255,0.6)` : `0 0 12px rgba(255,255,255,0.2)`,
              transition:"text-shadow 0.3s",
            }}>{r.mult}</div>
            <div style={{ fontSize:9, color:"rgba(255,255,255,0.45)", letterSpacing:"0.18em", fontWeight:700 }}>MULTIPLIER</div>
          </div>

          {/* Market tags */}
          <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
            {r.markets.map(m=>(
              <span key={m} style={{
                fontSize:9.5, padding:"4px 11px", borderRadius:20,
                background:"rgba(255,255,255,0.14)",
                border:"1px solid rgba(255,255,255,0.22)",
                color:"rgba(255,255,255,0.85)", fontWeight:700,
                letterSpacing:"0.04em",
                transition:"background 0.2s",
              }}>{m}</span>
            ))}
          </div>
        </div>
      </div>
    </TiltCard>
  );
}

function BentoIntro({ setTab, setSelRun }) {
  const ref = useRef(null);
  const vis = useInView(ref, 0.04);
  const [tick, setTick] = useState(0);
  const [hoveredCell, setHoveredCell] = useState(null);

  useEffect(() => {
    const iv = setInterval(() => setTick(t => t + 1), 1800);
    return () => clearInterval(iv);
  }, []);

  // Sparkline helper
  const spark = (data, color, w = 100, h = 36) => {
    const max = Math.max(...data), min = Math.min(...data);
    const pts = data.map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - min) / (max - min || 1)) * (h - 6) - 3;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(" ");
    const apts = [...pts.split(" "), `${w},${h}`, `0,${h}`].join(" ");
    return (
      <svg width={w} height={h} style={{ overflow: "visible", display: "block" }}>
        <defs>
          <linearGradient id={`sg-${color.replace("#","")}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.25" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points={apts} fill={`url(#sg-${color.replace("#","")})`} />
        <polyline points={pts} fill="none" stroke={color} strokeWidth={1.8} strokeLinejoin="round" strokeLinecap="round"
          style={{ opacity: vis ? 1 : 0, transition: "opacity 0.8s ease 0.4s" }} />
        <circle cx={pts.split(" ").pop().split(",")[0]} cy={pts.split(" ").pop().split(",")[1]}
          r={3} fill={color} style={{ opacity: vis ? 1 : 0, transition: "opacity 0.4s ease 1s" }} />
      </svg>
    );
  };

  // Radial ring
  const ring = (pct, color, sz, sw, delay = 0) => {
    const r = (sz - sw * 2) / 2;
    const circ = 2 * Math.PI * r;
    const filled = vis ? (pct / 100) * circ : 0;
    return (
      <svg width={sz} height={sz} viewBox={`0 0 ${sz} ${sz}`} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={sz/2} cy={sz/2} r={r} fill="none" stroke={C.border} strokeWidth={sw} />
        <circle cx={sz/2} cy={sz/2} r={r} fill="none" stroke={color} strokeWidth={sw}
          strokeDasharray={`${filled.toFixed(1)} ${circ.toFixed(1)}`} strokeLinecap="round"
          style={{ transition: `stroke-dasharray 1.4s cubic-bezier(.4,0,.2,1) ${delay}ms` }} />
      </svg>
    );
  };

  // Vertical bar chart
  const barChart = (bars, maxH = 56) => {
    const max = Math.max(...bars.map(b => b.v));
    return (
      <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: maxH }}>
        {bars.map((b, i) => (
          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
            <div style={{
              width: "100%", borderRadius: "3px 3px 0 0",
              background: b.highlight ? b.color : `${b.color}40`,
              height: vis ? `${(b.v / max) * maxH}px` : "0px",
              transition: `height 1s cubic-bezier(.4,0,.2,1) ${i * 80}ms`,
              border: b.highlight ? `1px solid ${b.color}80` : "none",
            }} />
            {b.label && <span style={{ fontSize: 8, color: C.dim, letterSpacing: "0.05em" }}>{b.label}</span>}
          </div>
        ))}
      </div>
    );
  };

  const volumeData = [14,18,15,22,28,24,31,38,35,42,48,55,52,61,68,74,71,82,90,98];
  const activityData = [22,19,28,31,26,38,34,42,39,48,52,46,58,55,63,70,67,76,80,88];
  const weekBars = [
    { v: 62, color: C.accent, label: "M" }, { v: 78, color: C.accent, label: "T" },
    { v: 45, color: C.accent, label: "W" }, { v: 91, color: C.accent, highlight: true, label: "T" },
    { v: 83, color: C.accent, label: "F" }, { v: 97, color: C.accent, highlight: true, label: "S" },
    { v: 71, color: C.accentL, label: "S" },
  ];

  const cell = (style, children, key) => (
    <div key={key}
      onMouseEnter={() => setHoveredCell(key)}
      onMouseLeave={() => setHoveredCell(null)}
      style={{
        ...style,
        borderRadius: 20,
        overflow: "hidden",
        position: "relative",
        transition: "all 0.35s cubic-bezier(.4,0,.2,1)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        boxShadow: hoveredCell === key
          ? `0 24px 60px rgba(0,0,0,0.6), 0 0 30px rgba(0,232,123,0.06), inset 0 1px 0 rgba(255,255,255,0.08)`
          : `0 8px 24px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.04)`,
        transform: hoveredCell === key ? "translateY(-3px) scale(1.005)" : "none",
      }}
    >{children}</div>
  );

  const TAG = ({ children, color }) => (
    <span style={{ fontSize: 8.5, fontWeight: 800, letterSpacing: "0.2em", color, padding: "3px 8px",
      background: `${color}18`, borderRadius: 4, border: `1px solid ${color}30` }}>
      {children}
    </span>
  );

  const STAT = ({ v, u, label, color, size = 32 }) => (
    <div>
      <div style={{ fontSize: size, fontWeight: 900, fontFamily: "'Bebas Neue',cursive", color, lineHeight: 1 }}>
        {v}<span style={{ fontSize: size * 0.55, opacity: 0.8 }}>{u}</span>
      </div>
      <div style={{ fontSize: 9.5, color: C.muted, marginTop: 2, letterSpacing: "0.05em" }}>{label}</div>
    </div>
  );

  return (
    <div ref={ref} style={{ marginBottom: 56 }}>

      {/* Section header */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.3em", color: C.accent, marginBottom: 6 }}>◈ INTRODUCTION</div>
          <div style={{ fontSize: 26, fontWeight: 900, fontFamily: "'Bebas Neue',cursive", letterSpacing: "0.05em", color: C.text, lineHeight: 1 }}>
            HOW THE CALL WORKS
          </div>
        </div>
        <div style={{ fontSize: 11.5, color: C.muted, maxWidth: 260, textAlign: "right", lineHeight: 1.65 }}>
          A step-based prediction platform built on live sporting events — you choose when to exit.
        </div>
      </div>

      {/* ─── BENTO GRID ────────────────────────────────────────────────────── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 12 }}>

        {/* ① HERO CONCEPT — 8 cols row 1 */}
        {cell({
          gridColumn: "1 / 9", gridRow: "1",
          background: "rgba(19,19,19,0.88)", border: `1px solid rgba(255,255,255,0.07)`,
          padding: 28,
          opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(18px)",
          transition: "all 0.65s cubic-bezier(.4,0,.2,1) 0ms",
        }, (
          <>
            <div style={{ position: "absolute", top: -50, right: -30, width: 220, height: 220, borderRadius: "50%",
              background: `radial-gradient(circle, ${C.accent}10, transparent 68%)`, pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: -10, left: 14, fontSize: 100, opacity: 0.035,
              fontFamily: "'Bebas Neue',cursive", lineHeight: 1, userSelect: "none", color: C.accent }}>RUN</div>
            <TAG color={C.accent}>WHAT IS A RUN?</TAG>
            <div style={{ fontSize: 30, fontWeight: 900, fontFamily: "'Bebas Neue',cursive", color: C.text,
              letterSpacing: "0.04em", lineHeight: 1.05, marginTop: 12, marginBottom: 14 }}>
              ENTER. PROGRESS.<br/>DECIDE WHEN TO EXIT.
            </div>
            <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.78, marginBottom: 26, maxWidth: 460 }}>
              A <span style={{ color: C.text, fontWeight: 700 }}>Call</span> is a multi-step prediction chain tied to a creator metric.
              Every participant joins the same pool. Steps resolve when metric windows close.
              <span style={{ color: C.accent, fontWeight: 700 }}> You choose when to cash out</span> — or risk it for a higher multiplier.
            </div>

            {/* Flow steps */}
            <div style={{ display: "flex", alignItems: "flex-start", position: "relative" }}>
              {/* connector line behind */}
              <div style={{ position: "absolute", top: 21, left: 20, right: 20, height: 1.5,
                background: `linear-gradient(90deg, ${C.quick}60, ${C.skill}60, ${C.accent}60, ${C.accentL}60, ${C.accent}60)`,
                opacity: vis ? 1 : 0, transition: "opacity 0.8s ease 0.6s" }} />
              {[
                { n: 1, icon: "◎", label: "PICK",    sub: "Choose creator & platform", color: C.quick  },
                { n: 2, icon: "◈", label: "STEP 1",  sub: "First metric window closes", color: C.skill  },
                { n: 3, icon: "◈", label: "HOLD/EXIT",sub: "Cash out or hold for more", color: C.accent },
                { n: 4, icon: "◈", label: "STEP N+", sub: "Viral data compounds",       color: C.accentL},
                { n: 5, icon: "★", label: "COLLECT", sub: "Claim your payout",          color: C.accentL},
              ].map((step, i) => (
                <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
                  opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(12px)",
                  transition: `all 0.5s cubic-bezier(.4,0,.2,1) ${180 + i * 100}ms` }}>
                  <div style={{
                    width: 42, height: 42, borderRadius: "50%", background: `${step.color}1A`,
                    border: `1.5px solid ${step.color}70`, display: "flex", alignItems: "center",
                    justifyContent: "center", fontSize: 14, color: step.color, fontWeight: 900,
                    fontFamily: "'Bebas Neue',cursive", zIndex: 1,
                    boxShadow: vis ? `0 0 18px ${step.color}30` : "none",
                    transition: "box-shadow 0.6s ease 0.6s",
                  }}>{step.n}</div>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 10.5, fontWeight: 800, color: step.color, letterSpacing: "0.06em" }}>{step.label}</div>
                    <div style={{ fontSize: 9, color: C.muted, marginTop: 3, lineHeight: 1.45 }}>{step.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ), "hero")}

        {/* ② POOL VOLUME CARD — 4 cols row 1 */}
        {cell({
          gridColumn: "9 / 13", gridRow: "1",
          background: `linear-gradient(160deg, ${C.accent}10 0%, rgba(19,19,19,0.9) 60%)`,
          border: `1px solid ${C.accent}25`,
          padding: 24, display: "flex", flexDirection: "column", gap: 14,
          opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(18px)",
          transition: "all 0.65s cubic-bezier(.4,0,.2,1) 80ms",
        }, (
          <>
            <div style={{ position: "absolute", top: -30, right: -30, width: 130, height: 130, borderRadius: "50%",
              background: `radial-gradient(circle, ${C.accent}12, transparent 70%)`, pointerEvents: "none" }} />
            <TAG color={C.accent}>POOL VOLUME</TAG>
            <div>
              <div style={{ fontSize: 38, fontWeight: 900, color: C.accentL, fontFamily: "'Bebas Neue',cursive", lineHeight: 1 }}>
                {vis ? <Counter value={1847240} prefix="$" dur={1800} /> : "$0"}
              </div>
              <div style={{ fontSize: 10, color: C.muted, marginTop: 3 }}>verified 30-day pool</div>
            </div>
            <div>
              <div style={{ fontSize: 8.5, color: C.dim, letterSpacing: "0.1em", marginBottom: 6 }}>GROWTH TREND</div>
              {spark(activityData, C.accentL, 180, 40)}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {[["1,240", "Live Predictions"], ["64", "Platforms Live"]].map(([v, l]) => (
                <div key={l} style={{ background: `${C.accent}10`, borderRadius: 10, padding: "10px 12px", border: `1px solid ${C.accent}20` }}>
                  <div style={{ fontSize: 22, fontWeight: 900, color: C.accentL, fontFamily: "'Bebas Neue',cursive", lineHeight: 1 }}>{v}</div>
                  <div style={{ fontSize: 9, color: C.muted, marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
          </>
        ), "pool")}

        {/* ③ SURVIVOR FUNNEL — 4 cols row 2 */}
        {cell({
          gridColumn: "1 / 5", gridRow: "2",
          background: "rgba(19,19,19,0.88)", border: `1px solid rgba(255,255,255,0.06)`,
          padding: 22,
          opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(18px)",
          transition: "all 0.65s cubic-bezier(.4,0,.2,1) 120ms",
        }, (
          <>
            <TAG color={C.muted}>PREDICTION FUNNEL</TAG>
            <div style={{ fontSize: 9.5, color: C.dim, marginTop: 14, marginBottom: 14, lineHeight: 1.6 }}>
              Each step <span style={{ color: C.text }}>filters participants naturally.</span><br/>
              Exit at any point — your choice, always.
            </div>
            {[
              { label: "ENTER",   pct: 100, mult: "1×",    color: C.quick  },
              { label: "STEP 2",  pct: 76,  mult: "2.4×",  color: C.skill  },
              { label: "STEP 3",  pct: 51,  mult: "3.5×",  color: C.accent },
              { label: "STEP 4",  pct: 29,  mult: "5.2×",  color: "#E08A3A"},
              { label: "FINALE",  pct: 11,  mult: "8×",    color: C.hrr    },
            ].map((row, i) => (
              <div key={i} style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 5 }}>
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <span style={{ fontSize: 10, fontWeight: 800, color: row.color }}>{row.label}</span>
                    <span style={{ fontSize: 9, color: C.dim }}>{row.mult}</span>
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 900, color: row.color, fontFamily: "'Bebas Neue',cursive" }}>{row.pct}%</span>
                </div>
                {/* Stacked funnel bar */}
                <div style={{ position: "relative", height: 8, background: C.border, borderRadius: 4, overflow: "hidden" }}>
                  <div style={{
                    position: "absolute", left: 0, top: 0, height: "100%", borderRadius: 4,
                    background: `linear-gradient(90deg, ${row.color}, ${row.color}90)`,
                    width: vis ? `${row.pct}%` : "0%",
                    transition: `width 1.3s cubic-bezier(.4,0,.2,1) ${280 + i * 120}ms`,
                    boxShadow: `0 0 8px ${row.color}50`,
                  }} />
                </div>
              </div>
            ))}
          </>
        ), "funnel")}

        {/* ④ TIER RINGS — 4 cols row 2 */}
        {cell({
          gridColumn: "5 / 9", gridRow: "2",
          background: "rgba(19,19,19,0.88)", border: `1px solid rgba(255,255,255,0.06)`,
          padding: 22,
          opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(18px)",
          transition: "all 0.65s cubic-bezier(.4,0,.2,1) 180ms",
        }, (
          <>
            <TAG color={C.muted}>TIER REACH</TAG>
            <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", marginTop: 16, marginBottom: 14 }}>
              {[
                { pct: 75, color: C.quick,  sz: 86,  label: "QUICK",      sub: "1.5x–4x",  delay: 200 },
                { pct: 62, color: C.skill,  sz: 100, label: "SKILL",      sub: "2x–12x",   delay: 350 },
                { pct: 98, color: C.hrr,   sz: 86,  label: "HIGH ROLLER",sub: "3x–40x",   delay: 500 },
              ].map((t, i) => (
                <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                  <div style={{ position: "relative", width: t.sz, height: t.sz }}>
                    {ring(t.pct, t.color, t.sz, t.sz === 100 ? 10 : 8, t.delay)}
                    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column",
                      alignItems: "center", justifyContent: "center", gap: 1 }}>
                      <span style={{ fontSize: t.sz === 100 ? 20 : 16, fontWeight: 900, color: t.color,
                        fontFamily: "'Bebas Neue',cursive", lineHeight: 1 }}>{t.pct}%</span>
                    </div>
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 10, fontWeight: 800, color: C.text, letterSpacing: "0.06em" }}>{t.label}</div>
                    <div style={{ fontSize: 9, color: t.color, marginTop: 2 }}>{t.sub}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
              {[["$1", "$10", "QUICK"], ["$10", "$200", "SKILL"], ["$500+", "∞", "VIP"]].map(([lo, hi, tier]) => (
                <div key={tier} style={{ background: C.bg, borderRadius: 8, padding: "8px 10px", textAlign: "center", border: `1px solid ${C.border}` }}>
                  <div style={{ fontSize: 8.5, color: C.dim, letterSpacing: "0.1em", marginBottom: 3 }}>{tier}</div>
                  <div style={{ fontSize: 12, fontWeight: 800, color: C.text }}>{lo}–{hi}</div>
                </div>
              ))}
            </div>
          </>
        ), "rings")}

        {/* ⑤ VOLUME + STATS — 4 cols row 2 */}
        {cell({
          gridColumn: "9 / 13", gridRow: "2",
          background: "rgba(19,19,19,0.88)", border: `1px solid rgba(255,255,255,0.06)`,
          padding: 22,
          opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(18px)",
          transition: "all 0.65s cubic-bezier(.4,0,.2,1) 240ms",
        }, (
          <>
            <TAG color={C.accent}>VOLUME TREND</TAG>
            <div style={{ marginTop: 12, marginBottom: 4 }}>
              <div style={{ fontSize: 34, fontWeight: 900, fontFamily: "'Bebas Neue',cursive", color: C.accent, lineHeight: 1 }}>
                {vis ? <Counter value={147} dur={1600} /> : "0"}<span style={{ fontSize: 20, opacity: 0.8 }}>%</span>
              </div>
              <div style={{ fontSize: 9.5, color: C.muted, marginTop: 2 }}>growth this quarter</div>
            </div>
            {spark(volumeData, C.accent, 200, 48)}
            <div style={{ display: "flex", flexDirection: "column", gap: 7, marginTop: 14 }}>
              {[
                { label: "Avg cash-out step", value: "2.4", unit: " steps", color: C.quick  },
                { label: "Avg multiplier",    value: "3.8", unit: "×",      color: C.skill  },
                { label: "Repeat users",      value: "78",  unit: "%",      color: C.accent },
              ].map(m => (
                <div key={m.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center",
                  padding: "8px 12px", background: C.bg, borderRadius: 8, border: `1px solid ${C.border}` }}>
                  <span style={{ fontSize: 10.5, color: C.muted }}>{m.label}</span>
                  <span style={{ fontSize: 15, fontWeight: 900, color: m.color, fontFamily: "'Bebas Neue',cursive" }}>
                    {m.value}{m.unit}
                  </span>
                </div>
              ))}
            </div>
          </>
        ), "volume")}

        {/* ⑥ WEEKLY ACTIVITY BAR CHART — 3 cols row 3 */}
        {cell({
          gridColumn: "1 / 4", gridRow: "3",
          background: `linear-gradient(160deg, ${C.quick}10 0%, rgba(19,19,19,0.9) 55%)`,
          border: `1px solid ${C.quick}25`,
          padding: 22,
          opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(18px)",
          transition: "all 0.65s cubic-bezier(.4,0,.2,1) 100ms",
        }, (
          <>
            <TAG color={C.quick}>WEEKLY CALLS</TAG>
            <div style={{ fontSize: 26, fontWeight: 900, fontFamily: "'Bebas Neue',cursive", color: C.text, lineHeight: 1, marginTop: 10, marginBottom: 16 }}>
              {vis ? <Counter value={4281} dur={1400} prefix="" /> : "0"} <span style={{ fontSize: 14, color: C.muted }}>runs</span>
            </div>
            {barChart(weekBars, 60)}
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12 }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 800, color: C.quick }}>SAT PEAK</div>
                <div style={{ fontSize: 9, color: C.muted }}>+38% vs avg</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: C.accentL }}>$2.4M</div>
                <div style={{ fontSize: 9, color: C.muted }}>this week</div>
              </div>
            </div>
          </>
        ), "weekly")}

        {/* ⑦ MARKET TYPES — 5 cols row 3 */}
        {cell({
          gridColumn: "4 / 9", gridRow: "3",
          background: "rgba(19,19,19,0.88)", border: `1px solid rgba(255,255,255,0.06)`,
          padding: 22,
          opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(18px)",
          transition: "all 0.65s cubic-bezier(.4,0,.2,1) 160ms",
        }, (
          <>
            <TAG color={C.muted}>PREDICTION TYPES</TAG>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 14 }}>
              {[
                { icon: "Eye",     label: "View Count",     sub: "Hit X views in Y hours",     color: C.quick,  pct: 78 },
                { icon: "TrendUp", label: "Follower Growth",sub: "Gain N followers in window",  color: C.skill,  pct: 62 },
                { icon: "Chat",    label: "Engagement",     sub: "Like/comment ratio threshold",color: C.accent, pct: 84 },
                { icon: "Link",    label: "Cross-Platform", sub: "Viral across 2+ networks",    color: C.hrr,    pct: 45 },
              ].map((m, i) => (
                <div key={i} style={{
                  background: C.bg, border: `1px solid ${C.border}`,
                  borderRadius: 12, padding: "12px 14px",
                  borderLeft: `3px solid ${m.color}`,
                  transition: "transform 0.2s",
                }}
                  onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "none"}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                    <Icon name={m.icon} size={18} color={m.color}/>
                    <span style={{ fontSize: 11, fontWeight: 900, color: m.color, fontFamily: "'Bebas Neue',cursive" }}>{m.pct}%</span>
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 800, color: C.text, marginBottom: 2 }}>{m.label}</div>
                  <div style={{ fontSize: 9.5, color: C.muted, marginBottom: 8 }}>{m.sub}</div>
                  <div style={{ height: 3, background: C.border, borderRadius: 2 }}>
                    <div style={{
                      height: "100%", borderRadius: 2,
                      background: `linear-gradient(90deg, ${m.color}, ${m.color}80)`,
                      width: vis ? `${m.pct}%` : "0%",
                      transition: `width 1.2s cubic-bezier(.4,0,.2,1) ${500 + i * 150}ms`,
                      boxShadow: `0 0 6px ${m.color}50`,
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </>
        ), "markets")}

        {/* ⑧ WHY IT'S DIFFERENT — 4 cols row 3 */}
        {cell({
          gridColumn: "9 / 13", gridRow: "3",
          background: `linear-gradient(160deg, ${C.skill}12 0%, rgba(19,19,19,0.9) 55%)`,
          border: `1px solid ${C.skill}28`,
          padding: 22,
          opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(18px)",
          transition: "all 0.65s cubic-bezier(.4,0,.2,1) 220ms",
        }, (
          <>
            <TAG color={C.skill}>WHY IT'S DIFFERENT</TAG>
            <div style={{ display: "flex", flexDirection: "column", gap: 11, marginTop: 16 }}>
              {[
                { icon: "✓", label: "No house edge",          sub: "Shared pool, algo resolution" },
                { icon: "✓", label: "No manual intervention", sub: "Metrics resolve algorithmically"   },
                { icon: "✓", label: "No limits",              sub: "Scale your stake freely"            },
                { icon: "✓", label: "Cash out anytime",       sub: "Exit at your own discretion"        },
                { icon: "✓", label: "Transparent pool",       sub: "Full pool visibility always"        },
              ].map((item, i) => (
                <div key={i} style={{
                  display: "flex", gap: 11, alignItems: "center",
                  opacity: vis ? 1 : 0, transform: vis ? "none" : "translateX(-10px)",
                  transition: `all 0.45s ease ${300 + i * 85}ms`,
                }}>
                  <div style={{
                    width: 24, height: 24, borderRadius: "50%", flexShrink: 0,
                    background: `${C.accent}18`, border: `1px solid ${C.accent}40`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 11, color: C.accent,
                  }}><Icon name="Target" size={11} color={C.accent}/></div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: C.text, lineHeight: 1.2 }}>{item.label}</div>
                    <div style={{ fontSize: 9.5, color: C.muted, marginTop: 2 }}>{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ), "diff")}

        {/* ⑨ LIVE TICKER — 5 cols row 4 */}
        {cell({
          gridColumn: "1 / 6", gridRow: "4",
          background: "rgba(19,19,19,0.88)", border: `1px solid rgba(255,255,255,0.06)`,
          padding: 22, overflow: "hidden",
          opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(18px)",
          transition: "all 0.65s cubic-bezier(.4,0,.2,1) 140ms",
        }, (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: C.red,
                boxShadow: `0 0 8px ${C.red}`, animation: "ping 1.4s ease-out infinite" }} />
              <TAG color={C.red}>LIVE ACTIVITY</TAG>
            </div>
            {[
              { name: "K***ov", action: "cashed out", tier: "Oracle",amount: "+$12,400", color: C.accent },
              { name: "T***ng", action: "predicted",   tier: "Analyst",amount: "$200",    color: C.quick  },
              { name: "M***ez", action: "cashed out",  tier: "Oracle",amount: "→ 5.2×",  color: C.hrr    },
              { name: "V***sk", action: "predicted",   tier: "Quick",  amount: "$10",      color: C.quick  },
              { name: "A***an", action: "cashed out", tier: "Analyst",amount: "+$840",    color: C.accent },
            ].map((ev, i) => {
              const ageMs = ((tick + (5 - i)) % 5) * 1800;
              const fresh = i === (tick % 5);
              return (
                <div key={i} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "9px 0", borderBottom: i < 4 ? `1px solid ${C.border}` : "none",
                  opacity: fresh ? 1 : 0.55,
                  transition: "opacity 0.6s ease",
                }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <div style={{ width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
                      background: `${ev.color}20`, border: `1px solid ${ev.color}40`,
                      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: ev.color, fontWeight: 800 }}>
                      {ev.name[0]}
                    </div>
                    <div>
                      <span style={{ fontSize: 11.5, fontWeight: 800, color: C.text }}>{ev.name}</span>
                      <span style={{ fontSize: 11, color: C.muted }}> {ev.action}</span>
                      <span style={{ fontSize: 9, padding: "2px 6px", borderRadius: 3, background: `${C.dim}50`,
                        color: C.muted, marginLeft: 6, letterSpacing: "0.05em" }}>{ev.tier}</span>
                    </div>
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 900, color: ev.color, fontFamily: "'Bebas Neue',cursive" }}>{ev.amount}</div>
                </div>
              );
            })}
          </>
        ), "ticker")}

        {/* ⑩ PLATFORM PROMISE — 4 cols row 4 */}
        {cell({
          gridColumn: "6 / 10", gridRow: "4",
          background: `linear-gradient(160deg, ${C.accent}10 0%, rgba(19,19,19,0.9) 60%)`,
          border: `1px solid ${C.accent}25`,
          padding: 24,
          opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(18px)",
          transition: "all 0.65s cubic-bezier(.4,0,.2,1) 200ms",
        }, (
          <>
            <TAG color={C.accent}>OUR PROMISE</TAG>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 16 }}>
              {[
                { icon: "Target", v: "0",   u: "%", label: "House edge",      color: C.accent },
                { icon: "Signal", v: "100", u: "%", label: "Algo resolution",  color: C.quick  },
                { icon: "Crown",  v: "40",  u: "×", label: "Max multiplier",   color: C.hrr    },
                { icon: "Globe",  v: "∞",   u: "",  label: "No stake limits",  color: C.skill  },
              ].map((s, i) => (
                <div key={i} style={{ background: C.bg, borderRadius: 12, padding: "14px 14px",
                  border: `1px solid ${C.border}`, textAlign: "center" }}>
                  <div style={{ display:"flex", justifyContent:"center", marginBottom:8 }}><Icon name={s.icon} size={18} color={s.color}/></div>
                  <div style={{ fontSize: 28, fontWeight: 900, color: s.color, fontFamily: "'Bebas Neue',cursive", lineHeight: 1 }}>
                    {s.v}<span style={{ fontSize: 16 }}>{s.u}</span>
                  </div>
                  <div style={{ fontSize: 9, color: C.muted, marginTop: 4, letterSpacing: "0.05em" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </>
        ), "promise")}

        {/* ⑪ CTA CARD — 3 cols row 4 */}
        {cell({
          gridColumn: "10 / 13", gridRow: "4",
          background: `linear-gradient(160deg, ${C.accent}14, ${C.surface})`,
          border: `1.5px solid ${C.accent}35`,
          padding: 24, display: "flex", flexDirection: "column", justifyContent: "space-between",
          opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(18px)",
          transition: "all 0.65s cubic-bezier(.4,0,.2,1) 300ms",
        }, (
          <>
            <div style={{ position: "absolute", bottom: -20, right: -10, fontSize: 90, opacity: 0.06,
              fontFamily: "'Bebas Neue',cursive", lineHeight: 1, color: C.accent, userSelect: "none" }}>♛</div>
            <div>
              <div style={{ marginBottom: 12 }}><Icon name="Crown" size={36} color={C.accent}/></div>
              <div style={{ fontSize: 22, fontWeight: 900, fontFamily: "'Bebas Neue',cursive",
                color: C.text, letterSpacing: "0.04em", lineHeight: 1.1, marginBottom: 10 }}>READY<br/>TO RUN?</div>
              <div style={{ fontSize: 11, color: C.muted, lineHeight: 1.65 }}>
                Choose your tier and enter your first prediction chain.
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 20 }}>
              <button onClick={() => { setSelRun("hrr"); setTab("play"); }} style={{
                padding: "13px 16px", borderRadius: 10,
                background: `linear-gradient(135deg, ${C.accent}, ${C.accentD})`,
                border: "none", color: "#000", fontWeight: 900, fontSize: 12, cursor: "pointer",
                letterSpacing: "0.1em", boxShadow: `0 4px 20px ${C.accent}40`,
                transition: "all 0.2s",
              }}>START HIGH-ROLLER →</button>
              <button onClick={() => setTab("play")} style={{
                padding: "11px 16px", borderRadius: 10,
                background: "transparent", border: `1px solid ${C.borderL}`,
                color: C.muted, fontWeight: 700, fontSize: 11, cursor: "pointer",
                letterSpacing: "0.08em", transition: "all 0.2s",
              }}>VIEW ALL RUNS</button>
            </div>
          </>
        ), "cta")}

      </div>{/* end bento grid */}
    </div>
  );
}



// ─── SPORTS BANNERS (homepage) ────────────────────────────────────────────────


// ─── Promotional banners ─────────────────────────────────────────────────────
const PROMO_BANNERS = [
  {
    id:"welcome",
    tag:"LIMITED TIME",
    title:"First Call\nBonus",
    sub:"Get 2× payout on your first prediction chain. No minimum stake.",
    cta:"CLAIM BONUS →",
    badge:"target3d",
    accent:"#00E87B",
    bg:["#001810","#003020"],
    expires:"48h left",
  },
  {
    id:"viral",
    tag:"HOT RIGHT NOW",
    title:"MrBeast 50M\nChallenge",
    sub:"Will he hit 50M views in 24h? Pool now at $284K. Enter before 6h 14m.",
    cta:"PREDICT NOW →",
    badge:"fire3d",
    accent:"#FF6B35",
    bg:["#1a0800","#3a1200"],
    expires:"6h 14m",
  },
  {
    id:"weekly",
    tag:"WEEKLY ORACLE",
    title:"Top Caller\nLeaderboard",
    sub:"Win a share of $50,000 prize pool. 3 days left to enter this week's Oracle Cup.",
    cta:"JOIN ORACLE CUP →",
    badge:"crown3d",
    accent:"#A855F7",
    bg:["#0d0020","#1a0040"],
    expires:"3 days",
  },
  {
    id:"refer",
    tag:"EARN MORE",
    title:"Refer &\nEarn 20%",
    sub:"Share your link. Earn 20% of every prediction your friend makes. Forever.",
    cta:"GET MY LINK →",
    badge:"cash3d",
    accent:"#10B981",
    bg:["#001a0d","#003320"],
    expires:null,
  },
];


// ─── Promo 3D Icons — SVG-based, no emojis ────────────────────────────────────
function PromoIcon3D({ name, size=36, accent="#00E87B" }) {
  const s = size;
  const h = Math.round(s * 0.9);

  if (name === "target3d") return (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
      <defs>
        <radialGradient id="tg1" cx="40%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#33FF99"/>
          <stop offset="100%" stopColor="#00965A"/>
        </radialGradient>
        <radialGradient id="tg2" cx="40%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
          <stop offset="100%" stopColor="#ccffe8" stopOpacity="0.7"/>
        </radialGradient>
      </defs>
      {/* Outer ring */}
      <circle cx="24" cy="24" r="21" fill="none" stroke="url(#tg1)" strokeWidth="3.5"/>
      {/* Middle ring */}
      <circle cx="24" cy="24" r="14" fill="none" stroke="url(#tg1)" strokeWidth="3" opacity="0.7"/>
      {/* Inner ring */}
      <circle cx="24" cy="24" r="7" fill="url(#tg1)" opacity="0.9"/>
      {/* Bullseye dot */}
      <circle cx="24" cy="24" r="3" fill="url(#tg2)"/>
      {/* Cross hairs */}
      <line x1="24" y1="2" x2="24" y2="10" stroke={accent} strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
      <line x1="24" y1="38" x2="24" y2="46" stroke={accent} strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
      <line x1="2" y1="24" x2="10" y2="24" stroke={accent} strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
      <line x1="38" y1="24" x2="46" y2="24" stroke={accent} strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
      {/* Shine */}
      <ellipse cx="18" cy="16" rx="4" ry="2.5" fill="white" opacity="0.25" transform="rotate(-30 18 16)"/>
    </svg>
  );

  if (name === "fire3d") return (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
      <defs>
        <linearGradient id="fg1" x1="24" y1="48" x2="24" y2="4" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF2200"/>
          <stop offset="40%" stopColor="#FF6B35"/>
          <stop offset="80%" stopColor="#FFB347"/>
          <stop offset="100%" stopColor="#FFE566"/>
        </linearGradient>
        <linearGradient id="fg2" x1="24" y1="48" x2="24" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF4400" stopOpacity="0.9"/>
          <stop offset="100%" stopColor="#FF9500" stopOpacity="0"/>
        </linearGradient>
      </defs>
      {/* Main flame */}
      <path d="M24 4C24 4 16 14 16 22C16 26.4 18.5 30 22 32C21 29 22 26 24 24C26 26 27 29 26 32C29.5 30 32 26.4 32 22C32 18 30 14 28 10C28 10 29 18 26 20C24 16 24 4 24 4Z"
        fill="url(#fg1)"/>
      {/* Inner flame */}
      <path d="M24 18C24 18 20 24 20 28C20 31.3 21.8 34 24 35C26.2 34 28 31.3 28 28C28 24 24 18 24 18Z"
        fill="url(#fg2)"/>
      {/* Hot core */}
      <ellipse cx="24" cy="30" rx="4" ry="5" fill="white" opacity="0.4"/>
      {/* Base glow */}
      <ellipse cx="24" cy="44" rx="10" ry="3" fill="#FF4400" opacity="0.25"/>
      {/* Shine */}
      <ellipse cx="20" cy="20" rx="2" ry="3" fill="white" opacity="0.3" transform="rotate(-20 20 20)"/>
    </svg>
  );

  if (name === "crown3d") return (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
      <defs>
        <linearGradient id="cg1" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C084FC"/>
          <stop offset="50%" stopColor="#A855F7"/>
          <stop offset="100%" stopColor="#7C3AED"/>
        </linearGradient>
        <linearGradient id="cg2" x1="24" y1="14" x2="24" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E9D5FF"/>
          <stop offset="100%" stopColor="#A855F7"/>
        </linearGradient>
      </defs>
      {/* Crown body */}
      <path d="M6 34H42V38C42 39.1 41.1 40 40 40H8C6.9 40 6 39.1 6 38V34Z" fill="url(#cg1)"/>
      {/* Crown teeth */}
      <path d="M6 34L6 18L14 26L24 10L34 26L42 18L42 34Z" fill="url(#cg1)"/>
      {/* Crown outline for depth */}
      <path d="M6 34L6 18L14 26L24 10L34 26L42 18L42 34" fill="none" stroke="#E9D5FF" strokeWidth="1" opacity="0.4"/>
      {/* Base band */}
      <rect x="6" y="34" width="36" height="6" rx="1" fill="url(#cg2)" opacity="0.8"/>
      {/* Gems */}
      <circle cx="24" cy="34" r="3" fill="#fff" opacity="0.9"/>
      <circle cx="12" cy="34" r="2" fill="#E9D5FF" opacity="0.7"/>
      <circle cx="36" cy="34" r="2" fill="#E9D5FF" opacity="0.7"/>
      {/* Top gem */}
      <circle cx="24" cy="10" r="2.5" fill="#FFE566" opacity="0.9"/>
      {/* Side gems */}
      <circle cx="14" cy="26" r="2" fill="#C084FC" opacity="0.8"/>
      <circle cx="34" cy="26" r="2" fill="#C084FC" opacity="0.8"/>
      {/* Shine */}
      <path d="M10 20L10 28" stroke="white" strokeWidth="1.5" opacity="0.2" strokeLinecap="round"/>
      <ellipse cx="16" cy="18" rx="3" ry="1.5" fill="white" opacity="0.2" transform="rotate(-35 16 18)"/>
    </svg>
  );

  if (name === "cash3d") return (
    <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
      <defs>
        <linearGradient id="mng1" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399"/>
          <stop offset="100%" stopColor="#059669"/>
        </linearGradient>
        <linearGradient id="mng2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6EE7B7"/>
          <stop offset="100%" stopColor="#10B981"/>
        </linearGradient>
      </defs>
      {/* Back bill */}
      <rect x="10" y="18" width="34" height="20" rx="3" fill="#065F46" opacity="0.8" transform="rotate(-8 10 18)"/>
      {/* Middle bill */}
      <rect x="8" y="16" width="34" height="20" rx="3" fill="#047857" opacity="0.9" transform="rotate(-3 8 16)"/>
      {/* Front bill */}
      <rect x="6" y="14" width="36" height="22" rx="3" fill="url(#mng1)"/>
      {/* Bill details */}
      <rect x="10" y="18" width="28" height="14" rx="2" fill="none" stroke="#6EE7B7" strokeWidth="0.8" opacity="0.5"/>
      {/* Dollar sign */}
      <text x="24" y="28" textAnchor="middle" fill="white" fontSize="12" fontWeight="900" fontFamily="'Bebas Neue',cursive" opacity="0.9">$</text>
      {/* Oval watermark */}
      <ellipse cx="24" cy="25" rx="7" ry="5" fill="none" stroke="#6EE7B7" strokeWidth="0.8" opacity="0.35"/>
      {/* Corner dots */}
      <circle cx="12" cy="19" r="2.5" fill="#6EE7B7" opacity="0.6"/>
      <circle cx="36" cy="31" r="2.5" fill="#6EE7B7" opacity="0.6"/>
      {/* Shine */}
      <rect x="6" y="14" width="36" height="6" rx="3" fill="white" opacity="0.08"/>
      <ellipse cx="14" cy="18" rx="4" ry="1.5" fill="white" opacity="0.2" transform="rotate(-10 14 18)"/>
      {/* Flying dollar coin */}
      <circle cx="38" cy="10" r="6" fill="url(#mng2)"/>
      <circle cx="38" cy="10" r="4.5" fill="none" stroke="#6EE7B7" strokeWidth="0.8" opacity="0.5"/>
      <text x="38" y="13.5" textAnchor="middle" fill="white" fontSize="7" fontWeight="900" fontFamily="'Bebas Neue',cursive">$</text>
    </svg>
  );

  // Fallback
  return <div style={{ width:s, height:s, borderRadius:8, background:`${accent}30`,
    display:"flex", alignItems:"center", justifyContent:"center",
    fontSize:s*0.5 }}>✦</div>;
}

// ─── Promotional Banners ─────────────────────────────────────────────────────
function PromoBanners({ setTab }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [hov, setHov] = useState(null);
  const [tick, setTick] = useState(0);
  const winW = useWindowWidth();
  const isMobile = winW < 768;

  useEffect(() => {
    const iv = setInterval(() => setActiveSlide(s => (s+1) % PROMO_BANNERS.length), 5000);
    return () => clearInterval(iv);
  }, []);
  useEffect(() => {
    const iv = setInterval(() => setTick(t => t+1), 50);
    return () => clearInterval(iv);
  }, []);

  return (
    <div style={{ marginBottom:48 }}>

      {/* Section label */}
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:16 }}>
        <div style={{ fontSize:10, fontWeight:700, color:"rgba(255,255,255,0.35)", letterSpacing:"0.25em" }}>
          PROMOTIONS
        </div>
        <div style={{ display:"flex", gap:6 }}>
          {PROMO_BANNERS.map((_, i) => (
            <button key={i} onClick={() => setActiveSlide(i)} style={{
              width: activeSlide===i ? 20 : 6, height:6, borderRadius:3,
              background: activeSlide===i ? C.accent : "rgba(255,255,255,0.15)",
              border:"none", cursor:"pointer", padding:0,
              transition:"all 0.35s cubic-bezier(0.16,1,0.3,1)",
              boxShadow: activeSlide===i ? `0 0 8px ${C.accent}80` : "none",
            }}/>
          ))}
        </div>
      </div>

      {/* Mobile: stacked, Desktop: horizontal row with featured */}
      {isMobile ? (
        /* Mobile — single active banner */
        <div>
          {PROMO_BANNERS.slice(0,1).map(b => (
            <PromoBannerCard key={b.id} b={b} featured setTab={setTab} tick={tick}/>
          ))}
        </div>
      ) : (
        /* Desktop — 4 equal cards in a row */
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14 }}>
          {PROMO_BANNERS.map((b, i) => (
            <PromoBannerCard key={b.id} b={b} setTab={setTab} tick={tick}
              onClick={() => setActiveSlide(i)}/>
          ))}
        </div>
      )}
    </div>
  );
}

function PromoBannerCard({ b, featured=false, tall=false, setTab, tick, onClick }) {
  const [hov, setHov] = useState(false);
  const winW = useWindowWidth();
  const isMobile = winW < 768;

  const handleCTA = () => {
    if (b.id === "refer")                      { setTab("referral"); return; }
    if (b.id === "viral" || b.id === "weekly") { setTab("play");     return; }
    if (b.id === "welcome")                    { setTab("play");     return; }
  };

  const shimX = ((tick * 1.2) % 160) - 20;
  const iconSz = featured ? 140 : 96;
  const pad    = featured ? "28px 28px 26px" : "22px 22px 20px";

  return (
    <TiltCard intensity={featured ? 5 : 7} style={{
      borderRadius:22, cursor:"pointer",
      height: "100%",
      minHeight: featured ? 320 : 0,
      display:"flex", flexDirection:"column",
    }} onClick={onClick || handleCTA}>
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          borderRadius:22,
          padding: pad,
          background:`linear-gradient(145deg, ${b.bg[0]} 0%, ${b.bg[1]} 60%, ${b.bg[1]}EE 100%)`,
          border:`1px solid ${hov ? b.accent+"60" : b.accent+"28"}`,
          boxShadow: hov
            ? `0 0 0 1px ${b.accent}50, 0 20px 60px ${b.accent}30, inset 0 1px 0 ${b.accent}20`
            : `0 0 0 0.5px ${b.accent}15, 0 8px 28px rgba(0,0,0,0.5)`,
          position:"relative", overflow:"hidden",
          height: "100%",
          minHeight: featured ? 320 : 0,
          display:"flex", flexDirection:"column",
          transition:"all 0.3s cubic-bezier(0.16,1,0.3,1)",
          boxSizing:"border-box",
        }}>

        {/* ── Top accent stripe ── */}
        <div style={{ position:"absolute", top:0, left:0, right:0, height:3,
          background:`linear-gradient(90deg, transparent 0%, ${b.accent} 30%, ${b.accent} 70%, transparent 100%)`,
          opacity: hov ? 0.9 : 0.5, transition:"opacity 0.3s" }}/>

        {/* ── Giant background icon — fills card ── */}
        <div style={{
          position:"absolute",
          bottom: featured ? -24 : -16,
          right: featured ? -24 : -16,
          opacity: hov ? 0.22 : 0.13,
          transition:"opacity 0.4s, transform 0.4s",
          transform: hov ? "scale(1.08) rotate(6deg)" : "scale(1) rotate(0deg)",
          pointerEvents:"none", zIndex:0,
        }}>
          <PromoIcon3D name={b.badge} size={iconSz} accent={b.accent}/>
        </div>

        {/* ── Radial glow top-left ── */}
        <div style={{
          position:"absolute", top:-40, left:-40, width:220, height:220, borderRadius:"50%",
          background:`radial-gradient(circle, ${b.accent}20 0%, transparent 65%)`,
          pointerEvents:"none", zIndex:0,
          opacity: hov ? 1 : 0.6, transition:"opacity 0.3s",
        }}/>

        {/* ── Shimmer sweep on hover ── */}
        <div style={{
          position:"absolute", top:0, bottom:0,
          left:`${shimX}%`, width:"35%",
          background:"linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)",
          transform:"skewX(-15deg)", pointerEvents:"none", zIndex:1,
          opacity: hov ? 1 : 0, transition:"opacity 0.2s",
        }}/>

        {/* ── Content layer ── */}
        <div style={{ position:"relative", zIndex:2, flex:1, display:"flex", flexDirection:"column" }}>

          {/* Tag row */}
          <div style={{
            display:"flex", alignItems:"center",
            justifyContent:"space-between", marginBottom: featured ? 20 : 14,
          }}>
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              {/* Small inline icon */}
              <div style={{
                width: featured ? 42 : 34, height: featured ? 42 : 34,
                borderRadius:12,
                background:`${b.accent}18`,
                border:`1px solid ${b.accent}30`,
                display:"flex", alignItems:"center", justifyContent:"center",
                boxShadow: hov ? `0 0 16px ${b.accent}40` : "none",
                transition:"box-shadow 0.3s",
                flexShrink:0,
              }}>
                <PromoIcon3D name={b.badge} size={featured ? 28 : 22} accent={b.accent}/>
              </div>
              <div style={{
                padding:"3px 10px", borderRadius:100,
                background:`${b.accent}18`, border:`1px solid ${b.accent}35`,
                fontSize:8, fontWeight:800, color:b.accent, letterSpacing:"0.12em",
                whiteSpace:"nowrap", lineHeight:1.4,
              }}>
                {b.tag}
              </div>
            </div>

            {b.expires && (
              <div style={{
                display:"flex", alignItems:"center", gap:5,
                padding:"4px 11px", borderRadius:100,
                background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.12)",
                fontSize:9, color:"rgba(255,255,255,0.6)", fontWeight:700,
              }}>
                <div style={{ width:5, height:5, borderRadius:"50%", background:b.accent,
                  boxShadow:`0 0 6px ${b.accent}`, animation:"ping 1.2s ease-out infinite" }}/>
                {b.expires}
              </div>
            )}
          </div>

          {/* Title */}
          <div style={{
            fontSize: featured ? "clamp(22px,2.8vw,32px)" : tall ? 19 : 17,
            fontWeight:900, color:"white", lineHeight:1.05,
            fontFamily:"'Instrument Sans','Plus Jakarta Sans',sans-serif", letterSpacing:"-0.01em",
            marginBottom: featured ? 14 : 10,
            textShadow: hov ? `0 0 40px ${b.accent}60` : `0 2px 8px rgba(0,0,0,0.5)`,
            transition:"text-shadow 0.3s",
          }}>
            {b.title.split("\n").map((line, i) => (
              <span key={i}>{i > 0 && <br/>}{line}</span>
            ))}
          </div>

          {/* Sub */}
          <div style={{
            fontSize: featured ? 13 : 11.5,
            color:"rgba(255,255,255,0.5)", lineHeight:1.65,
            marginBottom: featured ? 24 : 18,
            flex:1, fontWeight:400,
            maxWidth: featured ? 340 : "none",
          }}>
            {b.sub}
          </div>

          {/* CTA button */}
          <div>
            <button
              onClick={(e) => { e.stopPropagation(); handleCTA(); }}
              style={{
                padding: featured ? "13px 28px" : "10px 20px",
                borderRadius:100, border:"none",
                background:`linear-gradient(135deg, ${b.accent}, ${b.accent}CC)`,
                color: b.accent === "#A855F7" || b.accent === "#FF6B35" ? "white" : "#000",
                fontSize: featured ? 12.5 : 11, fontWeight:800,
                cursor:"pointer", letterSpacing:"0.1em",
                fontFamily:"'Plus Jakarta Sans',sans-serif",
                boxShadow:`0 4px 20px ${b.accent}50`,
                display:"inline-flex", alignItems:"center", gap:6,
                transition:"all 0.2s cubic-bezier(0.16,1,0.3,1)",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-2px) scale(1.02)";
                e.currentTarget.style.boxShadow = `0 8px 32px ${b.accent}70`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.boxShadow = `0 4px 20px ${b.accent}50`;
              }}
            >
              {b.cta}
            </button>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}

// ─── Referral Page ────────────────────────────────────────────────────────────
function ReferralPage({ user, setTab, setShowSignUp }) {
  const [copied, setCopied]     = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [tick, setTick]           = useState(0);
  const winW    = useWindowWidth();
  const isMobile = winW < 768;

  useEffect(() => {
    const iv = setInterval(() => setTick(t => t+1), 50);
    return () => clearInterval(iv);
  }, []);

  const refCode = user ? `THERUN-${user.name.slice(0,4).toUpperCase()}${Math.floor(user.balance||1000).toString().slice(-3)}` : "THERUN-JOIN";
  const refLink = `https://therun.app/join?ref=${refCode}`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(refLink).catch(()=>{});
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const TIERS_REF = [
    { label:"Starter",  refs:0,  reward:"10%",  bonus:"—",      color:"rgba(255,255,255,0.4)" },
    { label:"Runner",   refs:3,  reward:"15%",  bonus:"+$20",   color:C.accent },
    { label:"Oracle",   refs:10, reward:"20%",  bonus:"+$100",  color:"#A855F7" },
    { label:"Legend",   refs:25, reward:"25%",  bonus:"+$500",  color:"#F59E0B" },
  ];

  const SAMPLE_REFERRALS = [
    { name:"K***v",  joined:"2d ago",  earnings:"$124", active:true,  tier:"Analyst" },
    { name:"T***g",  joined:"5d ago",  earnings:"$88",  active:true,  tier:"Quick"   },
    { name:"M***z",  joined:"1w ago",  earnings:"$240", active:false, tier:"Oracle"  },
    { name:"A***n",  joined:"2w ago",  earnings:"$36",  active:true,  tier:"Quick"   },
  ];

  const totalEarned = user ? 488 : 0;
  const totalRefs   = user ? 4 : 0;
  const currentTier = TIERS_REF[1];

  const ringR = 80;
  const ringC = 2 * Math.PI * ringR;
  const progress = totalRefs >= 10 ? 1 : totalRefs >= 3 ? 0.55 : totalRefs >= 1 ? 0.25 : 0;

  return (
    <div style={{ animation:"fade-up 0.45s cubic-bezier(0.16,1,0.3,1) forwards",
      fontFamily:"'Plus Jakarta Sans','Inter',sans-serif" }}>

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <div style={{ textAlign:"center", padding: isMobile ? "32px 0 40px" : "56px 0 64px",
        marginBottom:48, borderBottom:"1px solid rgba(255,255,255,0.05)",
        position:"relative", overflow:"hidden" }}>

        {/* Background glows */}
        <div style={{ position:"absolute", top:"20%", left:"50%", transform:"translateX(-50%)",
          width:600, height:300, pointerEvents:"none",
          background:`radial-gradient(ellipse, ${C.green}10, transparent 65%)` }}/>
        <div style={{ position:"absolute", top:"10%", right:"10%", width:200, height:200,
          borderRadius:"50%", pointerEvents:"none",
          background:`radial-gradient(circle, #A855F720, transparent 70%)` }}/>

        <div style={{ position:"relative" }}>
          <div style={{ display:"flex", justifyContent:"center", marginBottom:14, opacity:0.4 }}>
            <TheRunLogoIcon size={24} glow={false}/>
          </div>
          <div style={{ fontSize:10, letterSpacing:"0.3em", color:C.green, fontWeight:700,
            marginBottom:14, display:"flex", alignItems:"center", justifyContent:"center", gap:10 }}>
            <span style={{ width:24, height:1, background:C.green, display:"inline-block" }}/>
            REFERRAL PROGRAM
            <span style={{ width:24, height:1, background:C.green, display:"inline-block" }}/>
          </div>

          <div style={{ fontSize:"clamp(30px,6vw,60px)", fontWeight:800, lineHeight:1.05,
            letterSpacing:"-0.02em", marginBottom:16, color:"white",
            fontFamily:"'Instrument Sans','Plus Jakarta Sans',sans-serif" }}>
            Earn while your<br/>
            <span style={{ background:"linear-gradient(90deg, #10B981, #34D399)",
              WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
              friends predict.
            </span>
          </div>

          <div style={{ fontSize:15, color:"rgba(255,255,255,0.45)", maxWidth:420,
            margin:"0 auto 40px", lineHeight:1.75 }}>
            Share your unique link. Earn 10–25% of every prediction your referral makes — forever, with no cap.
          </div>

          {/* Stat pills */}
          <div style={{ display:"flex", justifyContent:"center", gap:10, flexWrap:"wrap" }}>
            {[
              { v:"25%",   l:"Max earnings",   icon:"Star",   col:C.green },
              { v:"∞",     l:"No cap ever",    icon:"Globe",  col:"#A855F7" },
              { v:"Instant", l:"Paid daily",   icon:"Bolt",   col:"#F59E0B" },
              { v:"4 tiers", l:"Level up",     icon:"Crown",  col:C.accent  },
            ].map((s,i) => (
              <div key={i} style={{ padding:"10px 18px", borderRadius:100,
                background:`${s.col}10`, border:`1px solid ${s.col}25`,
                display:"flex", alignItems:"center", gap:8,
                opacity: 1,
                animation:`fade-up 0.5s cubic-bezier(0.16,1,0.3,1) ${i*80}ms both`,
              }}>
                <Icon name={s.icon} size={13} color={s.col}/>
                <div>
                  <div style={{ fontSize:16, fontWeight:800, color:"white",
                    letterSpacing:"-0.02em", lineHeight:1 }}>{s.v}</div>
                  <div style={{ fontSize:9, color:"rgba(255,255,255,0.4)", marginTop:2,
                    fontWeight:500, letterSpacing:"0.06em" }}>{s.l}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── REFERRAL LINK CARD ─────────────────────────────────────────────── */}
        <TiltCard intensity={4} style={{ borderRadius:20 }}>
          <div style={{ borderRadius:20, padding: isMobile ? "24px 18px" : "28px 32px",
            background:`linear-gradient(145deg, ${C.green}12, rgba(8,8,8,0.97))`,
            border:`1px solid ${C.green}25`,
            boxShadow:`0 0 60px ${C.green}08, 0 20px 50px rgba(0,0,0,0.5)`,
            position:"relative", overflow:"hidden" }}>

            <div style={{ position:"absolute", top:0, left:0, right:0, height:3,
              background:`linear-gradient(90deg, transparent, ${C.green}, transparent)`, opacity:0.7 }}/>
            <div style={{ position:"absolute", top:-40, right:-40, width:200, height:200,
              borderRadius:"50%", background:`radial-gradient(circle, ${C.green}08, transparent 70%)`,
              pointerEvents:"none" }}/>

            <div style={{ display:"flex", alignItems: isMobile ? "flex-start" : "center",
              gap: isMobile ? 16 : 24, flexDirection: isMobile ? "column" : "row",
              position:"relative", zIndex:1 }}>

              {/* Left: info */}
              <div style={{ flex:1 }}>
                <div style={{ fontSize:9, color:C.green, letterSpacing:"0.3em",
                  fontWeight:700, marginBottom:8 }}>YOUR REFERRAL LINK</div>
                <div style={{ fontSize: isMobile ? 22 : 28, fontWeight:800, color:"white",
                  letterSpacing:"-0.02em", marginBottom:6 }}>
                  Share. Earn. Repeat.
                </div>
                <div style={{ fontSize:12, color:"rgba(255,255,255,0.4)", fontWeight:400 }}>
                  Every prediction your referee makes earns you {currentTier.reward} — instantly.
                </div>
              </div>

              {/* Right: link box */}
              <div style={{ flexShrink:0, width: isMobile ? "100%" : 320 }}>
                {user ? (
                  <>
                    {/* Link display */}
                    <div style={{ display:"flex", alignItems:"center", gap:0,
                      background:"rgba(255,255,255,0.04)", borderRadius:12,
                      border:`1px solid ${C.green}25`, overflow:"hidden", marginBottom:10 }}>
                      <div style={{ flex:1, padding:"12px 14px", fontSize:11,
                        color:"rgba(255,255,255,0.6)", fontFamily:"'DM Mono',monospace",
                        letterSpacing:"0.02em", overflow:"hidden", textOverflow:"ellipsis",
                        whiteSpace:"nowrap" }}>{refLink}</div>
                      <button onClick={handleCopy} style={{
                        padding:"12px 18px", background: copied ? C.green : "rgba(255,255,255,0.06)",
                        border:"none", borderLeft:`1px solid ${C.green}25`,
                        color: copied ? "white" : "rgba(255,255,255,0.6)",
                        fontSize:11, fontWeight:700, cursor:"pointer",
                        fontFamily:"'Plus Jakarta Sans',sans-serif",
                        transition:"all 0.2s", whiteSpace:"nowrap",
                        display:"flex", alignItems:"center", gap:6,
                      }}>
                        {copied ? "✓ Copied!" : "Copy"}
                      </button>
                    </div>

                    {/* Ref code pill */}
                    <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap" }}>
                      <div style={{ padding:"6px 14px", borderRadius:100,
                        background:`${C.green}12`, border:`1px solid ${C.green}30`,
                        fontSize:12, fontWeight:800, color:C.green,
                        fontFamily:"'DM Mono',monospace", letterSpacing:"0.05em" }}>
                        {refCode}
                      </div>
                      <span style={{ fontSize:10, color:"rgba(255,255,255,0.3)" }}>
                        share code or full link
                      </span>
                    </div>
                  </>
                ) : (
                  <div style={{ textAlign:"center", padding:"20px 0" }}>
                    <div style={{ fontSize:12, color:"rgba(255,255,255,0.4)", marginBottom:16 }}>
                      Create an account to get your unique referral link
                    </div>
                    <button onClick={() => setShowSignUp(true)} style={{
                      padding:"12px 28px", borderRadius:100,
                      background:`linear-gradient(135deg, ${C.green}, #059669)`,
                      border:"none", color:"white", fontSize:13, fontWeight:700,
                      cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif",
                      boxShadow:`0 4px 20px ${C.green}40`,
                    }}>Get My Link →</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </TiltCard>
      {/* ── TIER PROGRESS + REFERRALS GRID ────────────────────────────────── */}
      <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1.4fr",
        gap:16, marginBottom:24 }}>

        {/* Left — tier progress ring */}
        <div style={{ borderRadius:20, background:"rgba(255,255,255,0.02)",
          border:"1px solid rgba(255,255,255,0.07)", padding:"28px 24px",
          display:"flex", flexDirection:"column", alignItems:"center" }}>

          <div style={{ fontSize:9, color:C.green, letterSpacing:"0.3em",
            fontWeight:700, marginBottom:20, textAlign:"center" }}>REFERRAL TIER</div>

          {/* Ring */}
          <div style={{ position:"relative", width:200, height:200, marginBottom:24, flexShrink:0 }}>
            <svg width="200" height="200" viewBox="0 0 200 200" style={{ transform:"rotate(-90deg)" }}>
              <circle cx="100" cy="100" r={ringR} fill="none"
                stroke="rgba(255,255,255,0.06)" strokeWidth="12"/>
              <circle cx="100" cy="100" r={ringR} fill="none"
                stroke="url(#ref_ring_g)" strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={`${progress * ringC} ${ringC}`}
                style={{ filter:`drop-shadow(0 0 10px ${C.green}80)`,
                  transition:"stroke-dasharray 1.2s cubic-bezier(0.16,1,0.3,1)" }}/>
              <defs>
                <linearGradient id="ref_ring_g" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={C.green}/>
                  <stop offset="100%" stopColor="#34D399"/>
                </linearGradient>
              </defs>
            </svg>
            <div style={{ position:"absolute", inset:0, display:"flex",
              flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
              <div style={{ fontSize:42, fontWeight:800, color:"white",
                lineHeight:1, letterSpacing:"-0.02em" }}>{totalRefs}</div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.35)", marginTop:4,
                letterSpacing:"0.1em", fontWeight:500 }}>REFERRALS</div>
              <div style={{ fontSize:11, fontWeight:700, color:C.green, marginTop:6 }}>
                {currentTier.label}
              </div>
            </div>
          </div>

          {/* Tier ladder */}
          <div style={{ width:"100%", display:"flex", flexDirection:"column", gap:8 }}>
            {TIERS_REF.map((t, i) => {
              const isActive = t.label === currentTier.label;
              const isPast   = TIERS_REF.indexOf(currentTier) > i;
              return (
                <div key={t.label} style={{ display:"flex", alignItems:"center",
                  justifyContent:"space-between", padding:"10px 14px", borderRadius:12,
                  background: isActive ? `${t.color}12` : "rgba(255,255,255,0.02)",
                  border:`1px solid ${isActive ? t.color+"40" : "rgba(255,255,255,0.05)"}`,
                  transition:"all 0.3s" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <div style={{ width:8, height:8, borderRadius:"50%",
                      background: isPast||isActive ? t.color : "rgba(255,255,255,0.15)",
                      boxShadow: isActive ? `0 0 10px ${t.color}` : "none" }}/>
                    <div>
                      <div style={{ fontSize:12, fontWeight:700,
                        color: isActive ? "white" : "rgba(255,255,255,0.45)" }}>{t.label}</div>
                      <div style={{ fontSize:9, color:"rgba(255,255,255,0.25)",
                        marginTop:1 }}>{t.refs} referrals</div>
                    </div>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <div style={{ fontSize:14, fontWeight:900, color: isActive ? t.color : "rgba(255,255,255,0.3)",
                      fontFamily:"'Bebas Neue',cursive" }}>{t.reward}</div>
                    {t.bonus !== "—" && (
                      <div style={{ fontSize:9, color: isActive ? t.color : "rgba(255,255,255,0.2)",
                        fontWeight:600 }}>{t.bonus}</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right — stats + referral list */}
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>

          {/* Stats row */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
            {[
              { label:"Total Earned",    value: user ? `$${totalEarned}` : "$0",   col:C.green  },
              { label:"Active Referrals",value: user ? String(totalRefs) : "0",    col:C.accent },
              { label:"This Month",      value: user ? "$124" : "$0",              col:"#F59E0B" },
            ].map(s => (
              <div key={s.label} style={{ padding:"16px 14px", borderRadius:14, textAlign:"center",
                background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)" }}>
                <div style={{ fontSize:22, fontWeight:800, color:s.col,
                  fontFamily:"'Bebas Neue',cursive", lineHeight:1 }}>{s.value}</div>
                <div style={{ fontSize:9.5, color:"rgba(255,255,255,0.35)",
                  marginTop:4, fontWeight:500 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Referral list */}
          <div style={{ flex:1, borderRadius:18,
            background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.07)",
            overflow:"hidden" }}>
            <div style={{ padding:"14px 18px", borderBottom:"1px solid rgba(255,255,255,0.05)",
              display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div style={{ fontSize:9, fontWeight:700, color:"rgba(255,255,255,0.35)",
                letterSpacing:"0.25em" }}>YOUR REFERRALS</div>
              <div style={{ fontSize:9, color:"rgba(255,255,255,0.25)" }}>
                {totalRefs} total
              </div>
            </div>

            {user ? SAMPLE_REFERRALS.map((r, i) => (
              <div key={i} style={{ display:"flex", alignItems:"center",
                justifyContent:"space-between", padding:"13px 18px",
                borderBottom: i < SAMPLE_REFERRALS.length-1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                transition:"background 0.2s" }}
                onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.03)"}
                onMouseLeave={e=>e.currentTarget.style.background="transparent"}>

                <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                  <DefaultAvatar s={36} handle={r.name} col={r.active ? C.green : C.dim}/>
                  <div>
                    <div style={{ fontSize:13, fontWeight:700, color:"white" }}>{r.name}</div>
                    <div style={{ fontSize:9.5, color:"rgba(255,255,255,0.3)", marginTop:1 }}>
                      {r.joined} · {r.tier}
                    </div>
                  </div>
                </div>

                <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                  <div style={{ textAlign:"right" }}>
                    <div style={{ fontSize:14, fontWeight:800, color:C.green,
                      fontFamily:"'Bebas Neue',cursive" }}>{r.earnings}</div>
                    <div style={{ fontSize:9, color:"rgba(255,255,255,0.25)" }}>earned</div>
                  </div>
                  <div style={{ width:8, height:8, borderRadius:"50%",
                    background: r.active ? C.green : "rgba(255,255,255,0.15)",
                    boxShadow: r.active ? `0 0 8px ${C.green}` : "none" }}/>
                </div>
              </div>
            )) : (
              <div style={{ padding:"32px 18px", textAlign:"center" }}>
                <div style={{ fontSize:13, color:"rgba(255,255,255,0.25)", marginBottom:16 }}>
                  Sign up to track your referrals
                </div>
                <button onClick={() => setShowSignUp?.(true)} style={{
                  padding:"10px 22px", borderRadius:100,
                  background:C.green, border:"none", color:"white",
                  fontSize:12, fontWeight:700, cursor:"pointer",
                  fontFamily:"'Plus Jakarta Sans',sans-serif",
                }}>Create Account</button>
              </div>
            )}
          </div>
        </div>
      </div>
      <RevealBox delay={80} dir="up">
      {/* ── HOW IT WORKS ──────────────────────────────────────────────────── */}
      <div style={{ borderRadius:20, background:"rgba(255,255,255,0.02)",
        border:"1px solid rgba(255,255,255,0.07)", padding:"28px 28px 24px" }}>
        <div style={{ fontSize:9, letterSpacing:"0.3em", color:"rgba(255,255,255,0.35)",
          fontWeight:700, marginBottom:20 }}>HOW IT WORKS</div>
        <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4,1fr)", gap:14 }}>
          {[
            { n:"01", title:"Share your link",    body:"Copy your unique link or code and share anywhere.",  icon:"Link",    col:C.green  },
            { n:"02", title:"Friend joins",        body:"They sign up and make their first prediction.",       icon:"User",    col:C.accent },
            { n:"03", title:"They predict",        body:"Every call they make — you earn your % cut.",        icon:"TrendUp", col:"#A855F7" },
            { n:"04", title:"You get paid",        body:"Earnings credited to your wallet daily. No limits.", icon:"Wallet",  col:"#F59E0B" },
          ].map((s, i) => (
            <div key={s.n} style={{ padding:"18px 16px", borderRadius:16,
              background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.06)" }}>
              <div style={{ fontSize:28, fontWeight:900, color:`${s.col}18`,
                fontFamily:"'Bebas Neue',cursive", lineHeight:1, marginBottom:10 }}>{s.n}</div>
              <div style={{ width:34, height:34, borderRadius:10,
                background:`${s.col}12`, border:`1px solid ${s.col}25`,
                display:"flex", alignItems:"center", justifyContent:"center", marginBottom:12 }}>
                <Icon name={s.icon} size={16} color={s.col}/>
              </div>
              <div style={{ fontSize:13, fontWeight:700, color:"white",
                marginBottom:6, letterSpacing:"-0.01em" }}>{s.title}</div>
              <div style={{ fontSize:11, color:"rgba(255,255,255,0.35)",
                lineHeight:1.6, fontWeight:400 }}>{s.body}</div>
            </div>
          ))}
        </div>
      </div>
      </RevealBox>

    </div>
  );
}

// ─── Platform SVG Logos + SocialBanners ────────────────────────────────────

// Reusable platform badge (inline SVG circle icon)
// ─── PLATFORM SVGS + SOCIAL BANNERS ─────────────────────────────────────────

// Each platform gets a real SVG logo treatment
let _psvgC = 0;
const PSVG = {
  YouTube: ({ s=32 }) => { const u=++_psvgC; return (
    <svg width={s} height={s} viewBox="0 0 32 32" style={{display:"block"}}>
      <defs><linearGradient id={`yt${u}`} x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#FF2400"/><stop offset="100%" stopColor="#CC0000"/></linearGradient></defs>
      <circle cx="16" cy="16" r="16" fill={`url(#yt${u})`}/>
      <polygon points="13,11 23,16 13,21" fill="white"/>
    </svg>
  );},
  TikTok: ({ s=32 }) => (
    <svg width={s} height={s} viewBox="0 0 32 32" style={{display:"block"}}>
      <circle cx="16" cy="16" r="16" fill="#010101"/>
      <path d="M20 7.5h-2.8v11.2a2.8 2.8 0 11-2.8-2.8c.3 0 .55.04.8.1V13.1a6.1 6.1 0 00-.8-.05 5.7 5.7 0 105.7 5.7V11.1a7.8 7.8 0 003.9 1V9.4a4.5 4.5 0 01-4-1.9z" fill="#69C9D0"/>
      <path d="M19.5 7.5h-2.8v11.2a2.8 2.8 0 11-2.8-2.8c.3 0 .55.04.8.1V13.1a6.1 6.1 0 00-.8-.05 5.7 5.7 0 105.7 5.7V11.1a7.8 7.8 0 003.4.8V9.4a4.5 4.5 0 01-3.5-1.9z" fill="white"/>
    </svg>
  ),
  Instagram: ({ s=32 }) => (
    <svg width={s} height={s} viewBox="0 0 32 32" style={{display:"block"}}>
      <defs>
        <radialGradient id={`ig${++_psvgC}`} cx="30%" cy="107%" r="120%">
          <stop offset="0%" stopColor="#FCAF45"/>
          <stop offset="25%" stopColor="#F56040"/>
          <stop offset="55%" stopColor="#E1306C"/>
          <stop offset="100%" stopColor="#833AB4"/>
        </radialGradient>
      </defs>
      <circle cx="16" cy="16" r="16" fill={`url(#ig${_psvgC})`}/>
      <rect x="9" y="9" width="14" height="14" rx="4.5" fill="none" stroke="white" strokeWidth="2.2"/>
      <circle cx="16" cy="16" r="3.5" fill="none" stroke="white" strokeWidth="2"/>
      <circle cx="21.5" cy="10.5" r="1.5" fill="white"/>
    </svg>
  ),
  Twitter: ({ s=32 }) => (
    <svg width={s} height={s} viewBox="0 0 32 32" style={{display:"block"}}>
      <circle cx="16" cy="16" r="16" fill="#000"/>
      <path d="M8.5 9h4.8l3.4 4.7 4.1-4.7H24l-5.8 6.6L24.5 23h-4.9l-3.7-5.1L11.3 23H8l6.4-7.3z" fill="white"/>
    </svg>
  ),
  Twitch: ({ s=32 }) => (
    <svg width={s} height={s} viewBox="0 0 32 32" style={{display:"block"}}>
      <defs><linearGradient id={`tw${++_psvgC}`} x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#9146FF"/><stop offset="100%" stopColor="#6441A5"/></linearGradient></defs>
      <circle cx="16" cy="16" r="16" fill={`url(#tw${_psvgC})`}/>
      <path d="M9 8h14v9.5l-4 4h-3.5l-2 2v-2H9z" fill="white" fillOpacity="0.95"/>
      <rect x="17" y="11" width="2" height="5" rx="0.5" fill="#9146FF"/>
      <rect x="13" y="11" width="2" height="5" rx="0.5" fill="#9146FF"/>
    </svg>
  ),
  Facebook: ({ s=32 }) => (
    <svg width={s} height={s} viewBox="0 0 32 32" style={{display:"block"}}>
      <defs><linearGradient id={`fb${++_psvgC}`} x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#1877F2"/><stop offset="100%" stopColor="#0A52D4"/></linearGradient></defs>
      <circle cx="16" cy="16" r="16" fill={`url(#fb${_psvgC})`}/>
      <path d="M20 10h-2.5c-1.1 0-1.8.7-1.8 1.8V14h-2v3h2v8h3v-8h2.3l.5-3H19v-1.3c0-.5.2-.7.8-.7H20z" fill="white"/>
    </svg>
  ),
  Snapchat: ({ s=32 }) => (
    <svg width={s} height={s} viewBox="0 0 32 32" style={{display:"block"}}>
      <circle cx="16" cy="16" r="16" fill="#FFFC00"/>
      <path d="M16 8c-2.6 0-4.5 2-4.5 4.5v2c-.5 0-1 .3-1 .8s.4.8 1 .8c-.3.8-1 1.8-1.8 2.1.3.4.9.8 1.8.9l.4.9c.4-.2 1-.3 1.5-.1l.6.3.6-.3c.5-.2 1-.1 1.5.1l.4-.9c.9-.1 1.5-.5 1.8-.9-.8-.3-1.5-1.3-1.8-2.1.6-.1 1-.4 1-.8s-.5-.8-1-.8v-2c0-2.5-1.9-4.5-4.5-4.5z" fill="#111"/>
    </svg>
  ),
  LinkedIn: ({ s=32 }) => (
    <svg width={s} height={s} viewBox="0 0 32 32" style={{display:"block"}}>
      <defs><linearGradient id={`li${++_psvgC}`} x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#0A66C2"/><stop offset="100%" stopColor="#084E9A"/></linearGradient></defs>
      <circle cx="16" cy="16" r="16" fill={`url(#li${_psvgC})`}/>
      <rect x="8" y="13" width="3" height="10" rx="0.5" fill="white"/>
      <circle cx="9.5" cy="10" r="2" fill="white"/>
      <path d="M14.5 13h3v1.5c.7-1.1 2-1.8 3.2-1.8 3 0 4.3 2 4.3 5.2V23H22v-4.8c0-1.5-.6-2.5-2-2.5-1.4 0-2.2 1-2.2 2.6V23h-3z" fill="white"/>
    </svg>
  ),
};

// ─── Creator Avatar System ────────────────────────────────────────────────────
// Real photos via unavatar.io with gradient fallback

const CREATOR_PHOTO_URLS = {
  "@mrbeast":       "https://unavatar.io/twitter/mrbeast",
  "@charlidamelio": "https://unavatar.io/twitter/charlidamelio",
  "@ksi":           "https://unavatar.io/twitter/ksi",
  "@mkbhd":         "https://unavatar.io/twitter/mkbhd",
  "@elonmusk":      "https://unavatar.io/twitter/elonmusk",
  "@ninja":         "https://unavatar.io/twitter/ninja",
  "@pokimane":      "https://unavatar.io/twitter/pokimane",
  "@selenagomez":   "https://unavatar.io/twitter/selenagomez",
  "@cristiano":     "https://unavatar.io/twitter/cristiano",
  "@addisonre":     "https://unavatar.io/twitter/addisonre",
  "@xqc":           "https://unavatar.io/twitter/xqc",
  "@nasa":          "https://unavatar.io/twitter/nasa",
  "@emma":          "https://unavatar.io/twitter/emmachamberlain",
  "@khaby.lame":    "https://unavatar.io/twitter/khabylame",
};

const CREATOR_GRADIENTS = {
  "@mrbeast":       ["#FF4500","#CC0000"],
  "@charlidamelio": ["#E91E8C","#6918E9"],
  "@ksi":           ["#E1306C","#833AB4"],
  "@mkbhd":         ["#CC0000","#880000"],
  "@elonmusk":      ["#1D9BF0","#0a66c2"],
  "@ninja":         ["#00E87B","#9146FF"],
  "@pokimane":      ["#9146FF","#6441a5"],
  "@selenagomez":   ["#E1306C","#C13584"],
  "@cristiano":     ["#16A34A","#15803D"],
  "@addisonre":     ["#EE1D52","#69C9D0"],
  "@xqc":           ["#9146FF","#4B0082"],
  "@nasa":          ["#1D9BF0","#003087"],
  "@emma":          ["#FF6B6B","#CC0000"],
  "@khaby.lame":    ["#69C9D0","#010101"],
};

function CreatorAvatar({ handle, size=56 }) {
  const [loaded, setLoaded] = useState(false);
  const [error,  setError ] = useState(false);
  useEffect(() => { setLoaded(false); setError(false); }, [handle]);

  const lc       = handle.toLowerCase();
  const url      = CREATOR_PHOTO_URLS[lc];
  const [g1, g2] = CREATOR_GRADIENTS[lc] || ["#00E87B","#00B85E"];
  const initials = handle.replace("@","").slice(0,2).toUpperCase();
  const showPhoto = loaded && !error;

  return (
    <div style={{ width:size, height:size, borderRadius:"50%", overflow:"hidden",
      position:"relative", flexShrink:0 }}>
      {/* Gradient + initials fallback */}
      <div style={{
        position:"absolute", inset:0,
        background:`linear-gradient(135deg, ${g1}, ${g2})`,
        display:"flex", alignItems:"center", justifyContent:"center",
        opacity: showPhoto ? 0 : 1,
        transition:"opacity 0.3s",
      }}>
        <span style={{
          fontSize: size * 0.34, fontWeight:900, color:"white",
          fontFamily:"'Bebas Neue',cursive",
          letterSpacing:"0.04em",
          textShadow:"0 1px 6px rgba(0,0,0,0.5)",
        }}>{initials}</span>
      </div>
      {/* Real photo */}
      {url && (
        <img src={url} alt={handle}
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          style={{ position:"absolute", inset:0, width:"100%", height:"100%",
            objectFit:"cover", opacity: showPhoto ? 1 : 0,
            transition:"opacity 0.4s ease" }}/>
      )}
    </div>
  );
}

function DefaultAvatar({ s=56, handle="?", col="#00E87B" }) {
  const initials = handle.replace("@","").replace(/[^a-zA-Z0-9]/g,"").slice(0,2).toUpperCase() || "??";
  return (
    <div style={{ width:s, height:s, borderRadius:"50%",
      background:`linear-gradient(135deg, ${col}30, ${col}10)`,
      border:`1.5px solid ${col}40`,
      display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
      <span style={{ fontSize:s*0.3, fontWeight:900, color:col,
        fontFamily:"'Bebas Neue',cursive" }}>{initials}</span>
    </div>
  );
}



function PlatformBadge({ platform, size=32 }) {
  const Logo = PSVG[platform] || PSVG.Twitter;
  return (
    <div style={{ width:size, height:size, borderRadius:"50%", overflow:"hidden", flexShrink:0, display:"flex" }}>
      <Logo s={size}/>
    </div>
  );
}

// Animated metric ring for each creator prediction
function MetricRing({ pct, platform, size=140, val, target, timeLeft, live, handle="" }) {
  const [tick,      setTick     ] = useState(0);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError,  setImgError ] = useState(false);

  useEffect(() => {
    const iv = setInterval(() => setTick(t => t + 1), 50);
    return () => clearInterval(iv);
  }, []);
  useEffect(() => { setImgLoaded(false); setImgError(false); }, [handle]);

  const PCOLS = {
    YouTube:"#FF0000", TikTok:"#69C9D0", Instagram:"#E1306C",
    Twitter:"#1D9BF0", Twitch:"#9146FF", Facebook:"#1877F2",
    Snapchat:"#FFD700", LinkedIn:"#0A66C2",
  };
  const CGRADIENTS = {
    "@mrbeast":       ["#1a0800","#0d0400"],
    "@charlidamelio": ["#140020","#0a0015"],
    "@ksi":           ["#1a0010","#0d0008"],
    "@mkbhd":         ["#1a0000","#0d0000"],
    "@elonmusk":      ["#001a12","#000d0a"],
    "@ninja":         ["#001a12","#0d0020"],
    "@pokimane":      ["#0d0020","#06000d"],
    "@selenagomez":   ["#1a0010","#0d0008"],
    "@cristiano":     ["#001a08","#000d04"],
    "@addisonre":     ["#1a0008","#0a0015"],
    "@xqc":           ["#0d0020","#06000d"],
    "@nasa":          ["#001010","#000810"],
    "@emma":          ["#1a0800","#0d0400"],
    "@khaby.lame":    ["#001a0d","#000d0d"],
  };
  const PHOTO_URLS = {
    "@mrbeast":       "https://unavatar.io/twitter/mrbeast",
    "@charlidamelio": "https://unavatar.io/twitter/charlidamelio",
    "@ksi":           "https://unavatar.io/twitter/ksi",
    "@mkbhd":         "https://unavatar.io/twitter/mkbhd",
    "@elonmusk":      "https://unavatar.io/twitter/elonmusk",
    "@ninja":         "https://unavatar.io/twitter/ninja",
    "@pokimane":      "https://unavatar.io/twitter/pokimane",
    "@selenagomez":   "https://unavatar.io/twitter/selenagomez",
    "@cristiano":     "https://unavatar.io/twitter/cristiano",
    "@addisonre":     "https://unavatar.io/twitter/addisonre",
    "@xqc":           "https://unavatar.io/twitter/xqc",
    "@nasa":          "https://unavatar.io/twitter/nasa",
    "@emma":          "https://unavatar.io/twitter/emmachamberlain",
    "@khaby.lame":    "https://unavatar.io/twitter/khabylame",
  };

  const col      = PCOLS[platform] || C.accent;
  const hkey     = handle.toLowerCase();
  const photoUrl = PHOTO_URLS[hkey];
  const [g1, g2] = CGRADIENTS[hkey] || ["#0a0a0a","#050505"];
  const showPhoto = imgLoaded && !imgError;

  const trackR = size / 2 - 10;
  const innerR = trackR - 9;
  const innerD = innerR * 2;
  const circ   = 2 * Math.PI * trackR;
  const filled = (pct / 100) * circ;
  const pulse  = 1 + 0.022 * Math.sin(tick * 0.06);
  const cx = size / 2, cy = size / 2;

  return (
    <div style={{ position:"relative", width:size, height:size, flexShrink:0 }}>

      {/* ── Inner circle: dark bg + photo (if loaded) + numbers always on top ── */}
      <div style={{
        position:"absolute",
        left: cx - innerR, top: cy - innerR,
        width: innerD, height: innerD,
        borderRadius:"50%", overflow:"hidden",
        border:`2px solid ${col}50`,
        zIndex:1,
      }}>
        {/* Dark background */}
        <div style={{
          position:"absolute", inset:0,
          background:`linear-gradient(135deg, ${g1}, ${g2})`,
        }}/>

        {/* Photo — fades in when loaded */}
        {photoUrl && (
          <img src={photoUrl} alt={handle}
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
            style={{
              position:"absolute", inset:0,
              width:"100%", height:"100%", objectFit:"cover",
              opacity: showPhoto ? 1 : 0,
              transition:"opacity 0.5s ease",
            }}/>
        )}

        {/* Dark gradient over bottom half — always present, ensures text legibility */}
        <div style={{
          position:"absolute", inset:0,
          background:"linear-gradient(to bottom, transparent 20%, rgba(0,0,0,0.75) 60%, rgba(0,0,0,0.92) 100%)",
        }}/>

        {/* ── Numbers — centered, always visible ── */}
        <div style={{
          position:"absolute", inset:0,
          display:"flex", flexDirection:"column",
          alignItems:"center", justifyContent:"center",
          gap:2,
        }}>
          {/* Main value */}
          <div style={{
            fontSize: innerR * 0.48,
            fontWeight:900,
            fontFamily:"'Bebas Neue',cursive",
            color:"white",
            letterSpacing:"0.02em",
            lineHeight:1,
            textShadow:"0 2px 12px rgba(0,0,0,0.9), 0 0 24px rgba(0,0,0,0.8)",
          }}>{val}</div>

          {/* "of target" */}
          <div style={{
            fontSize: innerR * 0.18,
            color:"rgba(255,255,255,0.55)",
            fontFamily:"'DM Mono',monospace,Arial",
            letterSpacing:"0.05em",
            textShadow:"0 1px 6px rgba(0,0,0,1)",
          }}>of {target}</div>

          {/* Live timer */}
          {live && (
            <div style={{
              display:"flex", alignItems:"center", gap:4, marginTop:2,
            }}>
              <div style={{ width:5, height:5, borderRadius:"50%", background:C.red,
                boxShadow:`0 0 6px ${C.red}`, animation:"ping 1.1s ease-out infinite" }}/>
              <span style={{ fontSize:innerR*0.17, color:"rgba(255,255,255,0.7)",
                fontFamily:"'DM Mono',monospace", fontWeight:700,
                textShadow:"0 1px 4px rgba(0,0,0,1)" }}>{timeLeft}</span>
            </div>
          )}
        </div>
      </div>

      {/* ── SVG ring on top ── */}
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}
        style={{ position:"absolute", inset:0, overflow:"visible", zIndex:2, pointerEvents:"none" }}>
        <defs>
          <radialGradient id={`mr_bg_${hkey.replace(/[^a-z]/g,"")}`} cx="50%" cy="50%">
            <stop offset="0%" stopColor={col} stopOpacity="0.14"/>
            <stop offset="100%" stopColor={col} stopOpacity="0"/>
          </radialGradient>
        </defs>

        {/* Outer halo */}
        <circle cx={cx} cy={cy} r={trackR+16} fill={`url(#mr_bg_${hkey.replace(/[^a-z]/g,"")})`}/>

        {/* Orbit dots */}
        {[0,120,240].map((deg,i) => {
          const a = (deg + tick*0.7)*Math.PI/180;
          return <circle key={i}
            cx={cx+(trackR+16)*Math.cos(a)} cy={cy+(trackR+16)*Math.sin(a)}
            r={2} fill={col} opacity={0.4+0.3*Math.sin(tick*0.05+i)}/>;
        })}

        {/* Track */}
        <circle cx={cx} cy={cy} r={trackR} fill="none"
          stroke={col} strokeWidth="8" strokeOpacity="0.1"/>

        {/* Progress arc */}
        <circle cx={cx} cy={cy} r={trackR} fill="none"
          stroke={col} strokeWidth="8"
          strokeDasharray={`${(filled*pulse).toFixed(1)} ${circ.toFixed(1)}`}
          strokeDashoffset={circ/4} strokeLinecap="round"
          style={{ filter:`drop-shadow(0 0 8px ${col})` }}/>

        {/* Pct label at arc tip */}
        <text
          x={cx + (trackR+22)*Math.cos((pct/100*2*Math.PI - Math.PI/2))}
          y={cy + (trackR+22)*Math.sin((pct/100*2*Math.PI - Math.PI/2)) + 4}
          textAnchor="middle" fill={col}
          fontSize={innerR*0.2} fontWeight="900"
          fontFamily="'DM Mono',monospace,Arial">
          {pct}%
        </text>
      </svg>
    </div>
  );
}
// Social platform vibes illustration — animated floating icons
function PlatformVibesIllu({ activeTab }) {
  const [tick, setTick] = useState(0);
  useEffect(() => { const iv = setInterval(()=>setTick(t=>t+1), 50); return ()=>clearInterval(iv); },[]);

  const platforms = [
    { name:"YouTube",  x:60,  y:40,  r:22, col:"#FF0000" },
    { name:"TikTok",   x:180, y:25,  r:18, col:"#69C9D0" },
    { name:"Instagram",x:290, y:50,  r:20, col:"#E1306C" },
    { name:"Twitter",  x:120, y:120, r:16, col:"#1D9BF0" },
    { name:"Twitch",   x:240, y:110, r:19, col:"#9146FF" },
    { name:"Facebook", x:50,  y:160, r:15, col:"#1877F2" },
    { name:"Snapchat", x:310, y:145, r:17, col:"#FFFC00" },
    { name:"LinkedIn", x:185, y:175, r:14, col:"#0A66C2" },
  ];

  return (
    <svg viewBox="0 0 360 210" style={{ width:"100%", height:"100%", overflow:"visible" }}>
      <defs>
        {platforms.map(p => (
          <radialGradient key={p.name} id={`pvg_${p.name}`} cx="50%" cy="50%">
            <stop offset="0%" stopColor={p.col} stopOpacity="0.3"/>
            <stop offset="100%" stopColor={p.col} stopOpacity="0"/>
          </radialGradient>
        ))}
      </defs>

      {/* Connection lines */}
      {platforms.map((a,i) => platforms.slice(i+1).map((b,j) => {
        const dx=a.x-b.x, dy=a.y-b.y, d=Math.sqrt(dx*dx+dy*dy);
        if(d>160) return null;
        const alpha = (1-d/160)*0.12;
        return <line key={`${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
          stroke={C.accent} strokeWidth="0.6" strokeOpacity={alpha + 0.05*Math.sin(tick*0.04+i)}/>;
      }))}

      {platforms.map((p,i) => {
        const floatY = p.y + 5*Math.sin(tick*0.04 + i*0.8);
        const scale = 0.9 + 0.08*Math.sin(tick*0.05+i*1.2);
        const SYMBOLS = { YouTube:"▶", TikTok:"♪", Instagram:"◉", Twitter:"𝕏", Twitch:"◈", Facebook:"f", Snapchat:"👻", LinkedIn:"in" };
        const sym = SYMBOLS[p.name] || "?";
        return (
          <g key={p.name} transform={`translate(${p.x},${floatY})`}>
            <circle cx="0" cy="0" r={p.r*scale+6} fill={`url(#pvg_${p.name})`}/>
            <circle cx="0" cy="0" r={p.r*scale} fill={p.col} fillOpacity="0.18" stroke={p.col} strokeWidth="1.2" strokeOpacity="0.6"/>
            <text x="0" y={p.r*scale*0.35} textAnchor="middle" fill={p.col}
              fontSize={p.r*scale*0.85} fontWeight="900"
              fontFamily="Arial Black,sans-serif" opacity="0.9">{sym}</text>
          </g>
        );
      })}

      {/* Floating metric labels */}
      {[
        { x:80,  y:80,  txt:"+2.4M views",   col:"#FF0000" },
        { x:210, y:65,  txt:"1.2M likes",     col:"#69C9D0" },
        { x:145, y:155, txt:"+500K followers", col:"#E1306C" },
        { x:285, y:100, txt:"8.4% ER",        col:"#9146FF" },
      ].map((lb,i) => (
        <text key={i} x={lb.x} y={lb.y + 3*Math.sin(tick*0.05+i*0.7)}
          fill={lb.col} fontSize="8" fontWeight="800" fontFamily="Arial" opacity={0.5+0.3*Math.sin(tick*0.04+i)}>{lb.txt}</text>
      ))}
    </svg>
  );
}

const SOCIAL_TABS = [
  {
    id:"yt", name:"YouTube", platform:"YouTube", col:"#FF0000", headerBg:"#1A0000",
    tag:"CREATOR VIEWS · SUBS · MILESTONES",
    creators:[
      { handle:"@mrbeast",     event:"Views in 24h",      target:"50M",  current:"38.2M", pct:76, live:true,  timeLeft:"6h 14m" },
      { handle:"@mkbhd",       event:"Subscriber milestone",target:"20M",current:"18.8M", pct:94, live:true,  timeLeft:"2d 3h"  },
      { handle:"@emma",        event:"Views on new video",  target:"10M", current:"4.1M",  pct:41, live:false, kickoff:"In 2 days" },
    ],
  },
  {
    id:"tt", name:"TikTok", platform:"TikTok", col:"#69C9D0", headerBg:"#001516",
    tag:"LIKES · SHARES · VIRAL SOUNDS",
    creators:[
      { handle:"@charlidamelio",event:"Likes on post",     target:"2M",   current:"1.44M", pct:72, live:true,  timeLeft:"11h 32m" },
      { handle:"@addisonre",    event:"Views 48h",         target:"30M",  current:"21.9M", pct:73, live:true,  timeLeft:"8h 55m"  },
      { handle:"@khaby.lame",   event:"Shares on reel",    target:"500K", current:"188K",  pct:38, live:false, kickoff:"Tomorrow" },
    ],
  },
  {
    id:"ig", name:"Instagram", platform:"Instagram", col:"#E1306C", headerBg:"#1A0010",
    tag:"REELS · FOLLOWERS · ENGAGEMENT",
    creators:[
      { handle:"@ksi",          event:"Followers gained",  target:"500K", current:"312K",  pct:62, live:true,  timeLeft:"14h 20m" },
      { handle:"@selenagomez",  event:"Reel views",        target:"5M",   current:"3.2M",  pct:64, live:true,  timeLeft:"9h 15m"  },
      { handle:"@cristiano",    event:"Post likes",        target:"10M",  current:"6.8M",  pct:68, live:false, kickoff:"In 3 days" },
    ],
  },
  {
    id:"tw", name:"Twitter / X", platform:"Twitter", col:"#1D9BF0", headerBg:"#001010",
    tag:"IMPRESSIONS · RETWEETS · THREADS",
    creators:[
      { handle:"@elonmusk",     event:"Impressions 24h",   target:"100M", current:"73M",   pct:73, live:true,  timeLeft:"4h 42m" },
      { handle:"@mrbeast",      event:"Retweets on post",  target:"50K",  current:"28K",   pct:56, live:true,  timeLeft:"16h 10m"},
      { handle:"@nasa",         event:"Followers gained",  target:"1M",   current:"610K",  pct:61, live:false, kickoff:"Next week" },
    ],
  },
  {
    id:"tw2", name:"Twitch", platform:"Twitch", col:"#9146FF", headerBg:"#0D0020",
    tag:"CONCURRENT VIEWERS · SUBS · CLIPS",
    creators:[
      { handle:"@ninja",        event:"Peak concurrent",   target:"100K", current:"72K",   pct:72, live:true,  timeLeft:"3h 20m" },
      { handle:"@pokimane",     event:"Sub milestone",     target:"10M",  current:"7.8M",  pct:78, live:true,  timeLeft:"5d"      },
      { handle:"@xqc",          event:"Clip views 48h",    target:"5M",   current:"1.9M",  pct:38, live:false, kickoff:"Tonight"  },
    ],
  },
];

function SocialBanners({ setTab }) {
  const [active,   setActive  ] = useState(0);
  const [activeCr, setActiveCr] = useState(0);
  const [scrollX,  setScrollX ] = useState(0);
  const [hoverCr,  setHoverCr ] = useState(null);
  const [tick,     setTick    ] = useState(0);
  const [flashRow, setFlashRow] = useState(null);
  const winW    = useWindowWidth();
  const isMobile = winW < 768;

  useEffect(() => { const iv = setInterval(()=>setActiveCr(c=>(c+1)%3),4500); return ()=>clearInterval(iv); }, [active]);
  useEffect(() => { const iv = setInterval(()=>setScrollX(x=>x-0.9),16); return ()=>clearInterval(iv); }, []);
  useEffect(() => { const iv = setInterval(()=>setTick(t=>t+1),50); return ()=>clearInterval(iv); }, []);
  useEffect(() => {
    const iv = setInterval(()=>{ setFlashRow(Math.floor(Math.random()*3)); setTimeout(()=>setFlashRow(null),700); }, 3200);
    return ()=>clearInterval(iv);
  }, []);

  const tab = SOCIAL_TABS[active];
  const cr  = tab.creators[activeCr];
  const liveCount = tab.creators.filter(c=>c.live).length;

  return (
    <div style={{ marginBottom:56 }}>

      {/* ── TICKER ─────────────────────────────────────────────────────── */}
      <div style={{ overflow:"hidden", marginBottom:20, position:"relative",
        background:"rgba(255,255,255,0.025)", border:"1px solid rgba(255,255,255,0.07)",
        borderRadius:10, padding:"8px 0" }}>
        <div style={{ position:"absolute", left:0, top:0, bottom:0, width:80, zIndex:2, pointerEvents:"none",
          background:"linear-gradient(90deg,#000 30%,transparent)" }}/>
        <div style={{ position:"absolute", right:0, top:0, bottom:0, width:80, zIndex:2, pointerEvents:"none",
          background:"linear-gradient(270deg,#000 30%,transparent)" }}/>
        <div style={{ display:"flex", gap:0, willChange:"transform",
          transform:`translateX(${scrollX%1300}px)`, whiteSpace:"nowrap" }}>
          {[...SOCIAL_TABS,...SOCIAL_TABS,...SOCIAL_TABS].flatMap((t,ti)=>
            t.creators.filter(c=>c.live).map((c,ci)=>(
              <div key={`${ti}-${ci}`} style={{ display:"flex", alignItems:"center",
                gap:8, padding:"0 22px", borderRight:"1px solid rgba(255,255,255,0.05)", flexShrink:0 }}>
                <div style={{ width:22, height:22, borderRadius:"50%", overflow:"hidden", flexShrink:0,
                  border:`1.5px solid ${t.col}60` }}>
                  <CreatorAvatar handle={c.handle} size={22}/>
                </div>
                <PlatformBadge platform={t.platform} size={16}/>
                <span style={{ fontSize:10, fontWeight:800, color:t.col, letterSpacing:"0.12em",
                  fontFamily:"'Instrument Sans',sans-serif" }}>{t.platform.toUpperCase()}</span>
                <span style={{ fontSize:11, fontWeight:700, color:"white",
                  fontFamily:"'Instrument Sans',sans-serif" }}>{c.handle}</span>
                <span style={{ fontSize:13, fontWeight:900, color:t.col,
                  fontFamily:"'Bebas Neue',cursive" }}>{c.current}</span>
                <span style={{ fontSize:9, color:"rgba(255,255,255,0.35)" }}>/ {c.target}</span>
                <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                  <div style={{ width:5, height:5, borderRadius:"50%", background:"#FF3333",
                    animation:"ping 1.2s ease-out infinite", boxShadow:"0 0 6px #FF3333" }}/>
                  <span style={{ fontSize:9, color:"#FF4444", fontWeight:800,
                    fontFamily:"'Instrument Sans',sans-serif" }}>{c.timeLeft}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* ── PLATFORM SELECTOR — prominent cards ────────────────────────── */}
      <div style={{ display:"grid", gridTemplateColumns:`repeat(${SOCIAL_TABS.length},1fr)`,
        gap:10, marginBottom:16 }}>
        {SOCIAL_TABS.map((t,i)=>(
          <button key={t.id} onClick={()=>{setActive(i);setActiveCr(0);}} style={{
            display:"flex", flexDirection:"column", alignItems:"center", gap:8,
            padding: active===i ? "14px 10px" : "12px 10px",
            borderRadius:16, border:`1.5px solid ${active===i ? t.col : "rgba(255,255,255,0.07)"}`,
            background: active===i
              ? `linear-gradient(145deg, ${t.col}22, ${t.col}08, rgba(0,0,0,0))`
              : "rgba(255,255,255,0.025)",
            cursor:"pointer", transition:"all 0.25s cubic-bezier(0.16,1,0.3,1)",
            boxShadow: active===i ? `0 0 28px ${t.col}30, inset 0 1px 0 ${t.col}20` : "none",
            transform: active===i ? "translateY(-2px)" : "none",
            position:"relative", overflow:"hidden",
          }}>
            {/* Active top glow line */}
            {active===i && (
              <div style={{ position:"absolute", top:0, left:0, right:0, height:2,
                background:`linear-gradient(90deg, transparent, ${t.col}, transparent)`,
                opacity:0.9 }}/>
            )}
            {/* Logo */}
            <div style={{
              width: active===i ? 40 : 36, height: active===i ? 40 : 36,
              borderRadius:"50%", overflow:"hidden", flexShrink:0,
              boxShadow: active===i ? `0 0 20px ${t.col}70, 0 0 0 3px ${t.col}20` : `0 0 0 1px rgba(255,255,255,0.1)`,
              transition:"all 0.25s",
            }}>
              <PlatformBadge platform={t.platform} size={active===i?40:36}/>
            </div>
            {/* Name */}
            <span style={{
              fontSize: active===i ? 11 : 10, fontWeight: active===i ? 800 : 500,
              color: active===i ? t.col : "rgba(255,255,255,0.4)",
              letterSpacing:"0.05em", fontFamily:"'Instrument Sans',sans-serif",
              transition:"color 0.25s",
            }}>{t.name}</span>
            {/* Live count badge */}
            {t.creators.filter(c=>c.live).length > 0 && (
              <div style={{ padding:"1px 7px", borderRadius:100,
                background: active===i ? `${t.col}25` : "rgba(255,51,51,0.1)",
                border:`1px solid ${active===i ? t.col+"40" : "rgba(255,51,51,0.2)"}`,
                fontSize:8, fontWeight:800,
                color: active===i ? t.col : "#FF4444",
                fontFamily:"'Instrument Sans',sans-serif",
              }}>
                {t.creators.filter(c=>c.live).length} LIVE
              </div>
            )}
          </button>
        ))}
      </div>

      {/* ── MAIN PANEL ────────────────────────────────────────────────── */}
      <div style={{ borderRadius:20, overflow:"hidden", position:"relative",
        background:`linear-gradient(160deg, ${tab.headerBg}F0 0%, rgba(6,6,6,0.97) 60%)`,
        border:`1.5px solid ${tab.col}30`,
        boxShadow:`0 0 0 0.5px ${tab.col}10, 0 24px 80px rgba(0,0,0,0.7), 0 0 80px ${tab.col}08`,
        transition:"border-color 0.4s",
      }}>
        <div style={{ height:3, background:`linear-gradient(90deg,transparent,${tab.col},rgba(255,255,255,0.8),${tab.col},transparent)`, opacity:0.75 }}/>

        {/* Platform header */}
        <div style={{ display:"flex", alignItems:"center", gap:14, padding:"16px 24px",
          background:`${tab.col}0C`, borderBottom:`1px solid ${tab.col}12` }}>
          <div style={{ width:44, height:44, borderRadius:"50%", overflow:"hidden",
            border:`2px solid ${tab.col}`, boxShadow:`0 0 24px ${tab.col}60`, flexShrink:0 }}>
            <PlatformBadge platform={tab.platform} size={44}/>
          </div>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:8.5, fontWeight:700, color:`${tab.col}CC`,
              letterSpacing:"0.28em", marginBottom:3,
              fontFamily:"'Instrument Sans',sans-serif" }}>{tab.tag}</div>
            <div style={{ fontSize:18, fontWeight:900, color:"white",
              fontFamily:"'Instrument Sans',sans-serif",
              letterSpacing:"-0.01em" }}>{tab.name} Predictions</div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:5 }}>
            <div style={{ display:"flex", alignItems:"center", gap:7, padding:"5px 14px",
              borderRadius:100, background:"rgba(255,51,51,0.12)", border:"1px solid rgba(255,51,51,0.28)" }}>
              <div style={{ width:6, height:6, borderRadius:"50%", background:"#FF3333",
                boxShadow:"0 0 8px #FF3333", animation:"ping 1.2s ease-out infinite" }}/>
              <span style={{ fontSize:9, color:"#FF4444", fontWeight:800,
                letterSpacing:"0.15em", fontFamily:"'Instrument Sans',sans-serif" }}>LIVE</span>
            </div>
            <div style={{ fontSize:9, color:"rgba(255,255,255,0.3)",
              fontFamily:"'Instrument Sans',sans-serif" }}>
              Pool: <span style={{ color:tab.col, fontWeight:800 }}>$284K</span>
            </div>
          </div>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:isMobile?"1fr":"1fr 1fr" }}>

          {/* LEFT — creator list */}
          {!isMobile && (
            <div style={{ padding:"20px 22px", borderRight:`1px solid ${tab.col}10` }}>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14 }}>
                <span style={{ fontSize:8.5, fontWeight:700, color:"rgba(255,255,255,0.3)",
                  letterSpacing:"0.25em", fontFamily:"'Instrument Sans',sans-serif" }}>ACTIVE PREDICTIONS</span>
                <div style={{ padding:"2px 10px", borderRadius:100,
                  background:`${tab.col}18`, border:`1px solid ${tab.col}35`,
                  fontSize:8.5, color:tab.col, fontWeight:800,
                  fontFamily:"'Instrument Sans',sans-serif" }}>{liveCount} LIVE</div>
              </div>

              <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                {tab.creators.map((c,i)=>(
                  <div key={i} onClick={()=>setActiveCr(i)}
                    onMouseEnter={()=>setHoverCr(i)} onMouseLeave={()=>setHoverCr(null)}
                    style={{ padding:"14px 16px", borderRadius:14, cursor:"pointer",
                      background: activeCr===i
                        ? `linear-gradient(135deg, ${tab.col}18, rgba(14,14,14,0.96))`
                        : hoverCr===i ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.02)",
                      border:`1px solid ${activeCr===i ? tab.col+"50" : flashRow===i ? tab.col+"55" : "rgba(255,255,255,0.06)"}`,
                      transition:"all 0.22s cubic-bezier(0.16,1,0.3,1)",
                      boxShadow: activeCr===i ? `0 0 24px ${tab.col}15, inset 0 1px 0 ${tab.col}10` : "none",
                      position:"relative", overflow:"hidden",
                    }}>
                    {flashRow===i && <div style={{ position:"absolute", top:0, left:0, right:0, height:2,
                      background:`linear-gradient(90deg,transparent,${tab.col},transparent)`,
                      animation:"shimmer 0.7s ease" }}/>}
                    {activeCr===i && <div style={{ position:"absolute", left:0, top:0, bottom:0, width:3,
                      background:`linear-gradient(180deg,${tab.col},${tab.col}40)`,
                      borderRadius:"4px 0 0 4px" }}/>}

                    <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:8 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                        <div style={{ position:"relative", flexShrink:0 }}>
                          <div style={{ width:40, height:40, borderRadius:"50%", overflow:"hidden",
                            border:`2px solid ${activeCr===i?tab.col:"rgba(255,255,255,0.1)"}`,
                            boxShadow:activeCr===i?`0 0 16px ${tab.col}60`:"none",
                            transition:"all 0.22s" }}>
                            <CreatorAvatar handle={c.handle} size={40}/>
                          </div>
                          <div style={{ position:"absolute", bottom:-1, right:-1, width:14, height:14,
                            borderRadius:"50%", overflow:"hidden", border:"1.5px solid rgba(0,0,0,0.9)" }}>
                            <PlatformBadge platform={tab.platform} size={14}/>
                          </div>
                        </div>
                        <div>
                          <div style={{ fontSize:13, fontWeight:800, color:"white",
                            fontFamily:"'Instrument Sans',sans-serif" }}>{c.handle}</div>
                          <div style={{ fontSize:10, color:"rgba(255,255,255,0.4)", marginTop:1,
                            fontFamily:"'Instrument Sans',sans-serif" }}>{c.event}</div>
                        </div>
                      </div>
                      {c.live ? (
                        <div style={{ display:"flex", alignItems:"center", gap:5, padding:"4px 10px",
                          borderRadius:100, background:"rgba(255,51,51,0.1)", border:"1px solid rgba(255,51,51,0.25)",
                          whiteSpace:"nowrap" }}>
                          <div style={{ width:4, height:4, borderRadius:"50%", background:"#FF3333",
                            animation:"ping 1.2s ease-out infinite" }}/>
                          <span style={{ fontSize:9, color:"#FF4444", fontWeight:800,
                            fontFamily:"'Instrument Sans',sans-serif" }}>{c.timeLeft}</span>
                        </div>
                      ) : (
                        <span style={{ fontSize:9, color:"rgba(255,255,255,0.3)",
                          fontFamily:"'Instrument Sans',sans-serif" }}>{c.kickoff}</span>
                      )}
                    </div>

                    <div style={{ height:4, background:"rgba(255,255,255,0.06)", borderRadius:2, overflow:"hidden", marginBottom:7 }}>
                      <div style={{ height:"100%", borderRadius:2,
                        background:`linear-gradient(90deg, ${tab.col}, ${tab.col}80)`,
                        width:`${c.pct}%`, boxShadow:`0 0 8px ${tab.col}80`,
                        transition:"width 1s ease", position:"relative" }}>
                        {c.live && <div style={{ position:"absolute", top:0, right:0, bottom:0, width:10,
                          background:"linear-gradient(90deg,transparent,rgba(255,255,255,0.6))",
                          animation:"shimmer 1.8s ease-in-out infinite" }}/>}
                      </div>
                    </div>

                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                      <span style={{ fontSize:14, fontWeight:900, color:tab.col,
                        fontFamily:"'Bebas Neue',cursive" }}>{c.current}</span>
                      <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                        <div style={{ padding:"2px 8px", borderRadius:4,
                          background:`${tab.col}15`, border:`1px solid ${tab.col}25`,
                          fontSize:9, fontWeight:700, color:tab.col,
                          fontFamily:"'Instrument Sans',sans-serif" }}>{c.pct}%</div>
                        <span style={{ fontSize:9.5, color:"rgba(255,255,255,0.25)",
                          fontFamily:"'Instrument Sans',sans-serif" }}>/ {c.target}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* RIGHT — gamified featured panel */}
          <div style={{ padding:"22px 24px", position:"relative", overflow:"hidden" }}>

            {/* Atmospheric glow */}
            <div style={{ position:"absolute", top:-60, right:-60, width:280, height:280,
              borderRadius:"50%", pointerEvents:"none",
              background:`radial-gradient(circle, ${tab.col}20 0%, transparent 65%)` }}/>

            {/* LIVE / time row */}
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
              marginBottom:14, position:"relative", zIndex:1 }}>
              {cr.live ? (
                <div style={{ display:"flex", alignItems:"center", gap:6, padding:"5px 14px",
                  borderRadius:100,
                  background:"linear-gradient(135deg, rgba(255,30,30,0.28), rgba(255,30,30,0.1))",
                  border:"1.5px solid rgba(255,51,51,0.55)",
                  boxShadow:"0 0 18px rgba(255,30,30,0.35)" }}>
                  <div style={{ width:7, height:7, borderRadius:"50%", background:"#FF3333",
                    boxShadow:"0 0 10px #FF3333", animation:"ping 1.2s ease-out infinite" }}/>
                  <span style={{ fontSize:10, color:"#FF5555", fontWeight:800,
                    letterSpacing:"0.2em", fontFamily:"'Instrument Sans',sans-serif" }}>LIVE</span>
                </div>
              ) : (
                <div style={{ padding:"5px 14px", borderRadius:100,
                  background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.12)" }}>
                  <span style={{ fontSize:10, color:"rgba(255,255,255,0.4)", fontWeight:600,
                    fontFamily:"'Instrument Sans',sans-serif" }}>UPCOMING</span>
                </div>
              )}
              {cr.live && (
                <div style={{ display:"flex", alignItems:"center", gap:6, padding:"5px 14px",
                  borderRadius:100,
                  background:`${tab.col}18`, border:`1px solid ${tab.col}45`,
                  boxShadow:`0 0 14px ${tab.col}30` }}>
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <circle cx="5" cy="5" r="4" stroke={tab.col} strokeWidth="1.2"/>
                    <path d="M5 3v2.2l1.3 1" stroke={tab.col} strokeWidth="1.2" strokeLinecap="round"/>
                  </svg>
                  <span style={{ fontSize:12, color:tab.col, fontWeight:800,
                    fontFamily:"'Bebas Neue',cursive", letterSpacing:"0.08em" }}>{cr.timeLeft}</span>
                </div>
              )}
            </div>

            {/* Creator card — bright + prominent */}
            <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:16,
              padding:"14px 16px", borderRadius:16, position:"relative",
              background:`linear-gradient(135deg, ${tab.col}22 0%, ${tab.col}0A 60%, rgba(0,0,0,0) 100%)`,
              border:`2px solid ${tab.col}45`,
              boxShadow:`0 0 0 0.5px ${tab.col}15, 0 8px 32px ${tab.col}18, inset 0 1px 0 ${tab.col}25` }}>
              <div style={{ position:"absolute", left:0, top:0, bottom:0, width:4,
                background:`linear-gradient(180deg, ${tab.col}, ${tab.col}40)`,
                borderRadius:"4px 0 0 4px", boxShadow:`3px 0 16px ${tab.col}60` }}/>
              <div style={{ position:"relative", flexShrink:0 }}>
                <div style={{ width:54, height:54, borderRadius:"50%", overflow:"hidden",
                  border:`2.5px solid ${tab.col}`,
                  boxShadow:`0 0 0 4px ${tab.col}20, 0 0 32px ${tab.col}60` }}>
                  <CreatorAvatar handle={cr.handle} size={54}/>
                </div>
                <div style={{ position:"absolute", bottom:-2, right:-2, width:20, height:20,
                  borderRadius:"50%", overflow:"hidden", border:"2px solid rgba(0,0,0,0.9)",
                  boxShadow:`0 0 10px ${tab.col}60` }}>
                  <PlatformBadge platform={tab.platform} size={20}/>
                </div>
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:17, fontWeight:800, color:"white",
                  fontFamily:"'Instrument Sans',sans-serif", letterSpacing:"-0.01em",
                  textShadow:`0 0 20px ${tab.col}40` }}>{cr.handle}</div>
                <div style={{ display:"flex", alignItems:"center", gap:6, marginTop:3 }}>
                  <span style={{ fontSize:9, fontWeight:800, color:tab.col,
                    letterSpacing:"0.14em", fontFamily:"'Instrument Sans',sans-serif" }}>{tab.platform.toUpperCase()}</span>
                  <span style={{ color:"rgba(255,255,255,0.2)", fontSize:8 }}>•</span>
                  <span style={{ fontSize:10, color:"rgba(255,255,255,0.5)",
                    fontFamily:"'Instrument Sans',sans-serif" }}>{cr.event}</span>
                </div>
              </div>
            </div>

            {/* Ring */}
            <div style={{ display:"flex", justifyContent:"center", marginBottom:16 }}>
              <MetricRing platform={tab.platform} pct={cr.pct} val={cr.current}
                target={cr.target} timeLeft={cr.timeLeft} live={cr.live}
                size={isMobile?150:178} handle={cr.handle}/>
            </div>

            {/* Stats row — bright */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8, marginBottom:12 }}>
              {[
                { l:"Current",  v:cr.current,    col:tab.col,                              glow:true  },
                { l:"Target",   v:cr.target,      col:"rgba(255,255,255,0.75)",             glow:false },
                { l:"Progress", v:`${cr.pct}%`,   col:cr.pct>75?"#22CC66":cr.pct>40?tab.col:"#FF9500", glow:true },
              ].map(s=>(
                <div key={s.l} style={{ padding:"12px 8px", borderRadius:12, textAlign:"center",
                  background: s.glow ? `linear-gradient(145deg,${s.col}22,${s.col}08)` : "rgba(255,255,255,0.04)",
                  border:`1.5px solid ${s.glow ? s.col+"50" : "rgba(255,255,255,0.1)"}`,
                  boxShadow: s.glow ? `0 0 20px ${s.col}22, inset 0 1px 0 ${s.col}25` : "none" }}>
                  <div style={{ fontSize:7.5, color:"rgba(255,255,255,0.4)", letterSpacing:"0.2em",
                    marginBottom:5, fontWeight:700,
                    fontFamily:"'Instrument Sans',sans-serif" }}>{s.l.toUpperCase()}</div>
                  <div style={{ fontSize:21, fontWeight:900, color:s.col,
                    fontFamily:"'Bebas Neue',cursive", lineHeight:1,
                    textShadow: s.glow ? `0 0 24px ${s.col}90` : "none" }}>{s.v}</div>
                </div>
              ))}
            </div>

            {/* YES / NO — big, bright, clickable odds */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:12 }}>
              {[
                { label:"YES",  sub:"Will hit target", odds:"1.72×", col:tab.col,   hot:cr.pct>60 },
                { label:"NO",   sub:"Won't make it",   odds:"2.14×", col:"#FF3333", hot:cr.pct<40 },
              ].map(o=>(
                <div key={o.label} onClick={()=>setTab("play")}
                  style={{ padding:"16px 10px", borderRadius:14, cursor:"pointer",
                    background:`linear-gradient(145deg, ${o.col}25, ${o.col}0C)`,
                    border:`2px solid ${o.col}${o.hot?"88":"50"}`,
                    textAlign:"center", position:"relative", overflow:"hidden",
                    boxShadow: o.hot
                      ? `0 0 0 0.5px ${o.col}30, 0 8px 32px ${o.col}40, inset 0 1px 0 ${o.col}30`
                      : `0 0 0 0.5px ${o.col}15, 0 4px 16px ${o.col}15`,
                    transition:"all 0.2s cubic-bezier(0.16,1,0.3,1)" }}
                  onMouseEnter={e=>{
                    e.currentTarget.style.transform="translateY(-3px) scale(1.03)";
                    e.currentTarget.style.boxShadow=`0 0 0 1px ${o.col}70, 0 12px 40px ${o.col}55, inset 0 1px 0 ${o.col}35`;
                  }}
                  onMouseLeave={e=>{
                    e.currentTarget.style.transform="none";
                    e.currentTarget.style.boxShadow=o.hot?`0 0 0 0.5px ${o.col}30, 0 8px 32px ${o.col}40`:`0 0 0 0.5px ${o.col}15, 0 4px 16px ${o.col}15`;
                  }}>
                  {o.hot && (
                    <div style={{ position:"absolute", top:0, right:0, padding:"3px 9px",
                      background:o.col, borderRadius:"0 14px 0 10px",
                      fontSize:7, fontWeight:900, color:"#000",
                      letterSpacing:"0.1em", fontFamily:"'Instrument Sans',sans-serif" }}>HOT</div>
                  )}
                  <div style={{ fontSize:10, color:`${o.col}CC`, fontWeight:700,
                    marginBottom:4, fontFamily:"'Instrument Sans',sans-serif",
                    letterSpacing:"0.06em" }}>{o.label}</div>
                  <div style={{ fontSize:34, fontWeight:900, color:o.col,
                    fontFamily:"'Bebas Neue',cursive", lineHeight:1,
                    textShadow:`0 0 30px ${o.col}AA, 0 0 60px ${o.col}40` }}>{o.odds}</div>
                  <div style={{ fontSize:9, color:`${o.col}80`, marginTop:5,
                    fontFamily:"'Instrument Sans',sans-serif" }}>{o.sub}</div>
                </div>
              ))}
            </div>

            {/* Live pool */}
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
              marginBottom:12, padding:"9px 14px", borderRadius:12,
              background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.08)" }}>
              <span style={{ fontSize:10, color:"rgba(255,255,255,0.4)",
                fontFamily:"'Instrument Sans',sans-serif" }}>Live pool</span>
              <div style={{ display:"flex", alignItems:"center", gap:7 }}>
                <div style={{ width:7, height:7, borderRadius:"50%", background:tab.col,
                  boxShadow:`0 0 10px ${tab.col}`, animation:"ping 1.5s ease-out infinite" }}/>
                <span style={{ fontSize:18, fontWeight:900, color:tab.col,
                  fontFamily:"'Bebas Neue',cursive",
                  textShadow:`0 0 20px ${tab.col}90, 0 0 40px ${tab.col}40` }}>$284,000</span>
              </div>
            </div>

            {/* CTA — solid, bright */}
            <button onClick={()=>setTab("play")} style={{
              width:"100%", padding:"15px",
              background:`linear-gradient(135deg, ${tab.col} 0%, ${tab.col}EE 100%)`,
              border:"none", borderRadius:14, color:"white",
              fontSize:15, fontWeight:800, cursor:"pointer",
              fontFamily:"'Instrument Sans',sans-serif", letterSpacing:"0.05em",
              boxShadow:`0 4px 0 ${tab.col}60, 0 10px 36px ${tab.col}55`,
              display:"flex", alignItems:"center", justifyContent:"center", gap:10,
              transition:"all 0.18s cubic-bezier(0.16,1,0.3,1)",
            }}
            onMouseEnter={e=>{
              e.currentTarget.style.transform="translateY(-2px)";
              e.currentTarget.style.boxShadow=`0 6px 0 ${tab.col}60, 0 14px 52px ${tab.col}75`;
            }}
            onMouseLeave={e=>{
              e.currentTarget.style.transform="none";
              e.currentTarget.style.boxShadow=`0 4px 0 ${tab.col}60, 0 10px 36px ${tab.col}55`;
            }}>
              <svg width="14" height="14" viewBox="0 0 12 12" fill="none">
                <polygon points="2,1 11,6 2,11" fill="white"/>
              </svg>
              Make a Prediction
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── ABOUT TAB ────────────────────────────────────────────────────────────────

function AboutTab({ setTab, setSelRun }) {
  const [active,   setActive  ] = useState(null);
  const [hovVs,    setHovVs   ] = useState(null);
  const [tick,     setTick    ] = useState(0);
  const winW = useWindowWidth();
  const isMobile = winW < 768;
  const isTablet = winW < 1024;
  const sectionRef = useRef(null);
  const [secVis,   setSecVis  ] = useState(false);
  const statsRef   = useRef(null);
  const [statsVis, setStatsVis] = useState(false);

  useEffect(() => {
    const iv = setInterval(() => setTick(t => t + 1), 50);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const observe = (ref, setter) => {
      if (!ref.current) return;
      const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setter(true); }, { threshold:0.1 });
      ob.observe(ref.current); return () => ob.disconnect();
    };
    const c1 = observe(sectionRef, setSecVis);
    const c2 = observe(statsRef,   setStatsVis);
    return () => { c1?.(); c2?.(); };
  }, []);

  const STATS = [
    { v:"8×",   l:"Max Multiplier",   icon:"Crown"   },
    { v:"5",    l:"Max Steps",        icon:"TrendUp" },
    { v:"100%", l:"Algo Resolved",    icon:"Target"  },
    { v:"$0",   l:"House Edge",       icon:"Globe"   },
  ];

  const STEPS = [
    { n:"01", title:"Pick a Creator", body:"Choose any influencer across YouTube, TikTok, Instagram, X, Twitch and more.", icon:"Eye",     col:"#0ACC88" },
    { n:"02", title:"Set Your Call",  body:"Predict whether their metrics hit the target within the window.", icon:"Target",  col:"#00E87B" },
    { n:"03", title:"Ride the Chain", body:"Each step that resolves compounds your multiplier. Cash out at any point.", icon:"TrendUp", col:"#00B85E" },
    { n:"04", title:"Collect",        body:"Winnings settle algorithmically. No delays, no disputes, no limits.", icon:"Crown",   col:"#006640" },
  ];

  const VS = [
    ["House sets odds",     "Shared pool — you decide"],
    ["Manual settlement",   "Algorithmic resolution"  ],
    ["Limits for winners",  "No limits, ever"         ],
    ["Opaque liquidity",    "Full pool visibility"     ],
  ];

  // Animated funnel bars data
  const FUNNEL = [
    { label:"ENTER",  pct:100, mult:"1×",   col:C.accent    },
    { label:"STEP 2", pct:76,  mult:"2.4×", col:C.accentL   },
    { label:"STEP 3", pct:51,  mult:"3.5×", col:C.accentD   },
    { label:"STEP 4", pct:29,  mult:"5.2×", col:"#007a50"   },
    { label:"FINALE", pct:11,  mult:"8×",   col:"#005535"   },
  ];

  return (
    <div style={{ fontFamily:"'Plus Jakarta Sans','Inter',sans-serif" }}>

      {/* ── HERO ────────────────────────────────────────────────────────────── */}
      <div style={{ textAlign:"center", padding: isMobile ? "32px 0 40px" : "60px 0 72px", marginBottom: isMobile ? 40 : 72, borderBottom:"1px solid rgba(255,255,255,0.05)", position:"relative" }}>
        <div style={{ position:"absolute", top:"20%", left:"50%", transform:"translateX(-50%)", width:600, height:300, background:`radial-gradient(ellipse, ${C.accent}10, transparent 70%)`, pointerEvents:"none" }}/>
        <div style={{ position:"relative" }}>
          <div style={{ display:"flex", justifyContent:"center", marginBottom:16, opacity:0.5 }}>
            <TheRunLogoIcon size={28} glow={false}/>
          </div>
          <div style={{ fontSize:10, letterSpacing:"0.3em", color:C.accent, fontWeight:700, marginBottom:18, display:"flex", alignItems:"center", justifyContent:"center", gap:12 }}>
            <span style={{ width:28, height:1, background:`${C.accent}60`, display:"inline-block" }}/>HOW THE RUN WORKS<span style={{ width:28, height:1, background:`${C.accent}60`, display:"inline-block" }}/>
          </div>
          <div style={{ fontSize:"clamp(34px,5.5vw,68px)", fontWeight:800, lineHeight:1.05, letterSpacing:"-0.02em", marginBottom:20, color:"white" }}>
            Rewarding conviction,<br/>
            <span style={{ background:`linear-gradient(90deg,${C.accent},${C.accentL})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>not luck.</span>
          </div>
          <div style={{ fontSize:15, color:"rgba(255,255,255,0.4)", maxWidth:440, margin:"0 auto 44px", lineHeight:1.75, fontWeight:400 }}>
            A step-based prediction platform on creator metrics. You decide when to exit — every step of the way.
          </div>

          {/* Animated stat pills */}
          <div ref={statsRef} style={{ display:"flex", justifyContent:"center", gap:10, flexWrap:"wrap" }}>
            {STATS.map((s, i) => (
              <div key={s.l} style={{
                padding: isMobile ? "10px 16px" : "14px 24px", borderRadius:100,
                background: statsVis ? `linear-gradient(135deg, ${C.accent}14, rgba(19,19,19,0.9))` : "rgba(255,255,255,0.03)",
                border:`1px solid ${statsVis ? C.accent+"30" : "rgba(255,255,255,0.06)"}`,
                backdropFilter:"blur(12px)",
                display:"flex", alignItems:"center", gap:10,
                opacity: statsVis ? 1 : 0,
                transform: statsVis ? "none" : "translateY(16px)",
                transition:`all 0.55s cubic-bezier(0.16,1,0.3,1) ${i * 90}ms`,
              }}>
                <Icon name={s.icon} size={14} color={C.accent}/>
                <div>
                  <div style={{ fontSize:20, fontWeight:800, color:"white", letterSpacing:"-0.02em", lineHeight:1 }}>{s.v}</div>
                  <div style={{ fontSize:9, color:"rgba(255,255,255,0.4)", marginTop:2, fontWeight:500, letterSpacing:"0.06em" }}>{s.l}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── 4-STEP FLOW ─────────────────────────────────────────────────────── */}
      <div ref={sectionRef} style={{ marginBottom:72 }}>
        <div style={{ textAlign:"center", marginBottom:44 }}>
          <div style={{ fontSize:10, letterSpacing:"0.3em", color:C.accent, fontWeight:700, marginBottom:12 }}>THE PROCESS</div>
          <div style={{ fontSize:28, fontWeight:800, color:"white", letterSpacing:"-0.02em" }}>Four steps. Endless multipliers.</div>
        </div>
        <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4,1fr)", gap: isMobile ? 10 : 14 }}>
          {STEPS.map((s, i) => (
            <div key={s.n}
              onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)}
              style={{
                padding: isMobile ? "18px 14px 16px" : "26px 20px 22px", borderRadius: isMobile ? 16 : 20, cursor:"default",
                background: active===i ? `linear-gradient(145deg, ${s.col}18, rgba(10,10,10,0.96))` : "rgba(255,255,255,0.03)",
                border:`1px solid ${active===i ? s.col+"45" : "rgba(255,255,255,0.07)"}`,
                backdropFilter:"blur(12px)", position:"relative", overflow:"hidden",
                opacity: secVis ? 1 : 0,
                transform: secVis ? "none" : "translateY(28px)",
                transition:`opacity 0.55s cubic-bezier(0.16,1,0.3,1) ${i*90}ms, transform 0.55s cubic-bezier(0.16,1,0.3,1) ${i*90}ms, background 0.3s, border-color 0.3s`,
                boxShadow: active===i ? `0 20px 50px ${s.col}20` : "none",
              }}>
              {active===i && <div style={{ position:"absolute", inset:0, background:`radial-gradient(ellipse at 50% 0%, ${s.col}10, transparent 65%)`, pointerEvents:"none" }}/>}
              <div style={{ fontSize:40, fontWeight:900, color:`${s.col}15`, letterSpacing:"-0.04em", lineHeight:1, marginBottom:14, fontFamily:"'Bebas Neue',cursive" }}>{s.n}</div>
              <div style={{ width:38, height:38, borderRadius:11, background:`${s.col}${active===i?"22":"0D"}`, border:`1px solid ${s.col}${active===i?"45":"25"}`, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:16, transition:"all 0.3s" }}>
                <Icon name={s.icon} size={18} color={active===i ? s.col : `${s.col}99`}/>
              </div>
              <div style={{ fontSize:14, fontWeight:700, color:"white", marginBottom:8, letterSpacing:"-0.01em" }}>{s.title}</div>
              <div style={{ fontSize:11.5, color:"rgba(255,255,255,0.38)", lineHeight:1.65, fontWeight:400 }}>{s.body}</div>
              {i < 3 && !isMobile && (
                <div style={{ position:"absolute", right:-10, top:"50%", transform:"translateY(-50%)", zIndex:3, width:20, height:20, borderRadius:"50%", background:"#000", border:"1px solid rgba(255,255,255,0.08)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <span style={{ fontSize:10, color:"rgba(255,255,255,0.2)" }}>›</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* ── INFOGRAPHIC ROW: Funnel + Pool ──────────────────────────────────── */}
      <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 12 : 16, marginBottom: isMobile ? 36 : 72 }}>

        {/* Survivor funnel */}
        <div style={{ borderRadius:22, background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", padding:"28px 26px", position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:`linear-gradient(90deg, transparent, ${C.accent}, transparent)`, opacity:0.5 }}/>
          <div style={{ fontSize:9.5, color:C.accent, letterSpacing:"0.25em", fontWeight:700, marginBottom:6 }}>SURVIVOR FUNNEL</div>
          <div style={{ fontSize:19, fontWeight:800, color:"white", letterSpacing:"-0.01em", marginBottom:20 }}>Who makes it through?</div>
          {FUNNEL.map((b, i) => {
            const w = `${b.pct}%`;
            const pulse = 1 + 0.015 * Math.sin(tick * 0.06 + i * 0.9);
            return (
              <div key={b.label} style={{ marginBottom:10 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5, alignItems:"center" }}>
                  <span style={{ fontSize:9, fontWeight:700, color:"rgba(255,255,255,0.5)", letterSpacing:"0.15em" }}>{b.label}</span>
                  <span style={{ fontSize:11, fontWeight:800, color:b.col, fontFamily:"'Bebas Neue',cursive" }}>{b.mult}</span>
                </div>
                <div style={{ height:8, borderRadius:4, background:"rgba(255,255,255,0.05)", overflow:"hidden" }}>
                  <div style={{
                    height:"100%", borderRadius:4,
                    background:`linear-gradient(90deg, ${b.col}, ${b.col}80)`,
                    width:`${b.pct * pulse}%`,
                    boxShadow:`0 0 10px ${b.col}60`,
                    transition:"width 0.1s",
                  }}/>
                </div>
                <div style={{ fontSize:9, color:"rgba(255,255,255,0.25)", marginTop:3 }}>{b.pct}% survive</div>
              </div>
            );
          })}
        </div>

        {/* Animated ring + decision */}
        <div style={{ borderRadius:22, background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", padding:"28px 26px", display:"flex", flexDirection:"column", position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:`linear-gradient(90deg, transparent, ${C.accentL}, transparent)`, opacity:0.5 }}/>
          <div style={{ fontSize:9.5, color:C.accentL, letterSpacing:"0.25em", fontWeight:700, marginBottom:6 }}>MULTIPLIER CURVE</div>
          <div style={{ fontSize:19, fontWeight:800, color:"white", letterSpacing:"-0.01em", marginBottom:20 }}>Compounds every step</div>

          {/* Animated concentric rings */}
          <div style={{ position:"relative", width: isMobile ? 130 : 170, height: isMobile ? 130 : 170, margin:"0 auto 20px", flexShrink:0 }}>
            {[1, 0.76, 0.52, 0.3].map((sc, i) => (
              <div key={i} style={{
                position:"absolute", inset:0,
                border:`${i===0?2:1}px solid ${C.accent}${["40","28","18","0C"][i]}`,
                borderRadius:"50%",
                transform:`scale(${sc + (i===0 ? 0.012*Math.sin(tick*0.06) : 0)})`,
                transition:"transform 0.05s",
                boxShadow: i===0 ? `0 0 20px ${C.accent}20` : "none",
              }}/>
            ))}
            <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
              <div style={{ fontSize:44, fontWeight:800, color:"white", lineHeight:1, letterSpacing:"-0.03em" }}>8×</div>
              <div style={{ fontSize:9, color:"rgba(255,255,255,0.35)", marginTop:3, letterSpacing:"0.1em" }}>STEP 5</div>
            </div>
          </div>

          {/* Step multipliers */}
          <div style={{ display:"flex", gap:6, justifyContent:"center", flexWrap:"wrap" }}>
            {["1×","2.4×","3.5×","5.2×","8×"].map((m, i) => (
              <div key={i} style={{
                flex:1, padding:"8px 4px", borderRadius:8, textAlign:"center",
                background:`${C.accent}${i===4?"20":"0A"}`,
                border:`1px solid ${C.accent}${i===4?"40":"18"}`,
              }}>
                <div style={{ fontSize:13, fontWeight:800, color: i===4 ? C.accent : "rgba(255,255,255,0.5)", fontFamily:"'Bebas Neue',cursive" }}>{m}</div>
                <div style={{ fontSize:8, color:"rgba(255,255,255,0.2)", marginTop:1 }}>S{i+1}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <RevealBox delay={0} dir="up">
      {/* ── VS TABLE ────────────────────────────────────────────────────────── */}
      <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap:16, marginBottom: isMobile ? 28 : 64 }}>
        <div style={{ borderRadius:22, background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", padding:"32px 28px" }}>
          <div style={{ fontSize:9.5, color:C.accent, letterSpacing:"0.25em", fontWeight:700, marginBottom:20 }}>THE RUN vs SPORTSBOOKS</div>
          {VS.map((row, i) => (
            <div key={i} onMouseEnter={()=>setHovVs(i)} onMouseLeave={()=>setHovVs(null)} style={{
              display:"grid", gridTemplateColumns:"1fr 1fr",
              borderBottom: i < VS.length-1 ? "1px solid rgba(255,255,255,0.05)" : "none",
              padding:"13px 0",
              transition:"background 0.2s", cursor:"default",
            }}>
              <div style={{ display:"flex", alignItems:"center", gap:9 }}>
                <div style={{ width:18, height:18, borderRadius:"50%", background:"rgba(255,51,51,0.12)", border:"1px solid rgba(255,51,51,0.2)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, fontSize:8, color:"#FF3333" }}>✕</div>
                <span style={{ fontSize:12, color:`rgba(255,255,255,${hovVs===i?0.5:0.3})`, transition:"color 0.2s" }}>{row[0]}</span>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:9, paddingLeft:16, borderLeft:"1px solid rgba(255,255,255,0.05)" }}>
                <div style={{ width:18, height:18, borderRadius:"50%", background:`${C.accent}15`, border:`1px solid ${C.accent}35`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, fontSize:8, color:C.accent }}>✓</div>
                <span style={{ fontSize:12, color:`rgba(255,255,255,${hovVs===i?1:0.75})`, fontWeight:600, transition:"color 0.2s" }}>{row[1]}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Mission statement */}
        <div style={{ borderRadius:22, background:`linear-gradient(145deg, ${C.accent}10, rgba(10,10,10,0.95))`, border:`1px solid ${C.accent}22`, padding:"32px 28px", display:"flex", flexDirection:"column", justifyContent:"space-between" }}>
          <div>
            <div style={{ fontSize:9.5, color:C.accent, letterSpacing:"0.25em", fontWeight:700, marginBottom:16 }}>OUR MISSION</div>
            <div style={{ fontSize:22, fontWeight:800, color:"white", letterSpacing:"-0.02em", lineHeight:1.2, marginBottom:16 }}>Built for every player.</div>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {["Shared pool — no house","Fixed rules — no surprises","Exit any step — your choice"].map((pt,i) => (
                <div key={i} style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <div style={{ width:6, height:6, borderRadius:"50%", background:C.accent, flexShrink:0, boxShadow:`0 0 8px ${C.accent}` }}/>
                  <span style={{ fontSize:13, color:"rgba(255,255,255,0.65)", fontWeight:500 }}>{pt}</span>
                </div>
              ))}
            </div>
          </div>
          <button onClick={()=>setTab("play")} style={{
            marginTop:28, padding:"12px 22px", borderRadius:100,
            background:`linear-gradient(135deg, ${C.accent}, ${C.accentD})`,
            border:"none", color:"white", fontSize:13, fontWeight:700,
            cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif",
            boxShadow:`0 4px 24px ${C.accent}40`,
            display:"flex", alignItems:"center", justifyContent:"center", gap:8,
          }}>
            Make your first call
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M7 2l5 5-5 5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>
      </div>
      </RevealBox>

    </div>
  );
}


// ─── SIGN-UP MODAL ────────────────────────────────────────────────────────────

function SignUpModal({ onClose, onSignUp }) {
  const [step,    setStep   ] = useState(1); // 1=details 2=avatar 3=tier 4=done
  const winW    = useWindowWidth();
  const isMobile = winW < 768;
  const [form,    setForm   ] = useState({ name:"", email:"", country:"" });
  const [selAvatar, setSelAvatar] = useState("phantom");
  const [selTier, setSelTier] = useState("skill");
  const [errors,  setErrors ] = useState({});
  const [loading, setLoading] = useState(false);
  const [tick,    setTick   ] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => setTick(t => t+1), 50);
    return () => clearInterval(iv);
  }, []);

  const tiers = [
    { id:"quick", label:"Quick Run",   sub:"$1–$10",   icon:"Bolt",   color:C.quick, desc:"3-step chains, fast markets, instant results." },
    { id:"skill", label:"Skill Run",   sub:"$10–$200", icon:"Target", color:C.skill, desc:"4 steps, mixed markets, timing matters."         },
    { id:"hrr",   label:"High Roller", sub:"$500+",    icon:"Crown",  color:C.hrr,   desc:"5 steps, no limits, maximum multiplier."          },
  ];
  const tier = tiers.find(t => t.id === selTier);
  const av   = PLAYER_AVATARS.find(a => a.id === selAvatar) || PLAYER_AVATARS[0];

  const validate1 = () => {
    const e = {};
    if (!form.name.trim())        e.name  = "Name required";
    if (!form.email.includes("@")) e.email = "Valid email required";
    if (!form.country.trim())     e.country = "Country required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && !validate1()) return;
    if (step === 3) {
      setLoading(true);
      setTimeout(() => {
        const initials = form.name.trim().split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);
        onSignUp({
          name: form.name.trim().split(" ")[0],
          fullName: form.name.trim(),
          email: form.email,
          country: form.country,
          tier: tier.label,
          tierId: selTier,
          tierIcon: tier.icon,
          color: tier.color,
          avatar: selAvatar,
          initials,
          joinedAt: new Date().toLocaleDateString("en-US", { month:"short", year:"numeric" }),
          balance: selTier==="hrr" ? 2840 : selTier==="skill" ? 320 : 45,
          totalRuns:0, winRate:0, bestMult:0, xp:0, level:1,
        });
        setLoading(false);
      }, 1200);
      return;
    }
    setStep(s => s + 1);
  };

  const STEP_LABELS = ["Profile", "Avatar", "Tier", "Ready"];
  const totalSteps = 3;

  const inputStyle = (field) => ({
    width:"100%", padding:"12px 16px", borderRadius:12,
    background:"rgba(255,255,255,0.04)",
    border:`1px solid ${errors[field] ? C.red : "rgba(255,255,255,0.1)"}`,
    color:"white", fontSize:14, outline:"none",
    transition:"border-color 0.2s", fontFamily:"inherit",
  });

  return (
    <div style={{
      position:"fixed", inset:0, zIndex:1000,
      display:"flex", flexDirection:"column",
      justifyContent: isMobile ? "flex-end" : "center",
      alignItems:"center",
      background:"rgba(0,0,0,0.85)", backdropFilter:"blur(16px)",
    }}>
      <div style={{
        width:"100%", maxWidth: isMobile ? "100%" : 520,
        background:"rgba(10,10,10,0.98)",
        border:`1px solid rgba(255,255,255,0.08)`,
        borderRadius: isMobile ? "24px 24px 0 0" : 24,
        overflow:"hidden", position:"relative",
        boxShadow:"0 40px 120px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.06)",
        animation:"fade-up 0.4s cubic-bezier(0.16,1,0.3,1) forwards",
      }}>

        {/* Accent top stripe */}
        <div style={{ height:3, background:`linear-gradient(90deg, transparent, ${C.accent}, ${av.colors[0]}, transparent)` }}/>

        {/* Progress bar */}
        <div style={{ height:2, background:"rgba(255,255,255,0.05)" }}>
          <div style={{
            height:"100%",
            background:`linear-gradient(90deg, ${C.accent}, ${av.colors[0] || C.accentL})`,
            width:`${(step / totalSteps) * 100}%`,
            transition:"width 0.5s cubic-bezier(.4,0,.2,1)",
            boxShadow:`0 0 10px ${C.accent}80`,
          }}/>
        </div>

        <div style={{ padding: isMobile ? "24px 20px" : "32px 36px" }}>

          {/* Close button */}
          <button onClick={onClose} style={{
            position:"absolute", top:18, right:18,
            width:32, height:32, borderRadius:"50%",
            background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.1)",
            color:"rgba(255,255,255,0.5)", fontSize:18, cursor:"pointer",
            display:"flex", alignItems:"center", justifyContent:"center",
            transition:"all 0.2s",
          }}
          onMouseEnter={e=>{e.currentTarget.style.background="rgba(255,255,255,0.12)";e.currentTarget.style.color="white";}}
          onMouseLeave={e=>{e.currentTarget.style.background="rgba(255,255,255,0.06)";e.currentTarget.style.color="rgba(255,255,255,0.5)";}}
          >×</button>

          {/* Step indicators */}
          <div style={{ display:"flex", alignItems:"center", gap:0, marginBottom:28 }}>
            {STEP_LABELS.slice(0, totalSteps).map((label, i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:0, flex: i < totalSteps-1 ? 1 : "none" }}>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                  <div style={{
                    width:28, height:28, borderRadius:"50%",
                    display:"flex", alignItems:"center", justifyContent:"center",
                    background: i < step-1 ? C.accent : i === step-1 ? `${C.accent}18` : "rgba(255,255,255,0.05)",
                    border:`1.5px solid ${i <= step-1 ? C.accent : "rgba(255,255,255,0.1)"}`,
                    fontSize:11, fontWeight:800,
                    color: i < step-1 ? "#000" : i === step-1 ? C.accent : "rgba(255,255,255,0.3)",
                    transition:"all 0.4s",
                    boxShadow: i === step-1 ? `0 0 14px ${C.accent}40` : "none",
                  }}>{i < step-1 ? "✓" : i+1}</div>
                  <span style={{ fontSize:9, fontWeight:i===step-1?700:400,
                    color:i===step-1?C.accent:"rgba(255,255,255,0.25)",
                    letterSpacing:"0.08em", whiteSpace:"nowrap", transition:"all 0.3s" }}>
                    {label}
                  </span>
                </div>
                {i < totalSteps-1 && (
                  <div style={{ flex:1, height:1, margin:"0 8px 14px",
                    background: i < step-1 ? C.accent : "rgba(255,255,255,0.08)",
                    transition:"background 0.4s" }}/>
                )}
              </div>
            ))}
          </div>

          {/* ── STEP 1: Profile details ── */}
          {step === 1 && (
            <div>
              <div style={{ marginBottom:24 }}>
                <div style={{ display:"flex", justifyContent:"center", marginBottom:14 }}>
                  <TheRunWordmark size={28} textColor="white"/>
                </div>
                <div style={{ fontSize:22, fontWeight:900, fontFamily:"'Bebas Neue',cursive",
                  letterSpacing:"0.05em", marginBottom:6, textAlign:"center" }}>CREATE YOUR ACCOUNT</div>
                <div style={{ fontSize:13, color:"rgba(255,255,255,0.4)", textAlign:"center" }}>
                  Join thousands of predictors on The Run
                </div>
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                {[
                  { field:"name",    label:"Full Name",     placeholder:"Alex Johnson",    type:"text"  },
                  { field:"email",   label:"Email Address", placeholder:"you@example.com", type:"email" },
                  { field:"country", label:"Country",       placeholder:"UAE, UK, US…",    type:"text"  },
                ].map(f => (
                  <div key={f.field}>
                    <div style={{ fontSize:9.5, fontWeight:700, color:"rgba(255,255,255,0.4)",
                      letterSpacing:"0.15em", marginBottom:7 }}>{f.label.toUpperCase()}</div>
                    <input type={f.type} placeholder={f.placeholder}
                      value={form[f.field]}
                      onChange={e=>{ setForm(p=>({...p,[f.field]:e.target.value})); setErrors(p=>({...p,[f.field]:""})); }}
                      style={inputStyle(f.field)}
                      onFocus={e=>e.target.style.borderColor=C.accent}
                      onBlur={e=>e.target.style.borderColor=errors[f.field]?C.red:"rgba(255,255,255,0.1)"}
                    />
                    {errors[f.field] && <div style={{ fontSize:10, color:C.red, marginTop:5 }}>{errors[f.field]}</div>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── STEP 2: Avatar picker ── */}
          {step === 2 && (
            <div>
              <div style={{ marginBottom:20 }}>
                <div style={{ fontSize:22, fontWeight:900, fontFamily:"'Bebas Neue',cursive",
                  letterSpacing:"0.05em", marginBottom:6 }}>CHOOSE YOUR AVATAR</div>
                <div style={{ fontSize:13, color:"rgba(255,255,255,0.4)" }}>
                  This is how you'll appear on the leaderboard
                </div>
              </div>

              {/* Selected preview */}
              <div style={{ display:"flex", alignItems:"center", gap:16,
                padding:"16px 18px", borderRadius:16, marginBottom:20,
                background:`linear-gradient(135deg, ${av.colors[0]}15, rgba(0,0,0,0))`,
                border:`1px solid ${av.colors[0]}30` }}>
                <div style={{ width:60, height:60, borderRadius:"50%", overflow:"hidden", flexShrink:0,
                  border:`2.5px solid ${av.colors[0]}`,
                  boxShadow:`0 0 20px ${av.colors[0]}50` }}>
                  {av.svg(60)}
                </div>
                <div>
                  <div style={{ fontSize:18, fontWeight:900, color:"white",
                    fontFamily:"'Bebas Neue',cursive", letterSpacing:"0.05em" }}>{av.label}</div>
                  <div style={{ fontSize:11, color:av.colors[0], fontWeight:600, marginTop:2 }}>
                    Selected · tap another to change
                  </div>
                </div>
              </div>

              {/* Avatar grid — 5×2 */}
              <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:10 }}>
                {PLAYER_AVATARS.map(a => (
                  <div key={a.id} onClick={() => setSelAvatar(a.id)} style={{
                    display:"flex", flexDirection:"column", alignItems:"center",
                    gap:6, padding:"10px 6px", borderRadius:14,
                    cursor:"pointer",
                    background: selAvatar===a.id
                      ? `linear-gradient(145deg, ${a.colors[0]}22, ${a.colors[0]}08)`
                      : "rgba(255,255,255,0.02)",
                    border:`1.5px solid ${selAvatar===a.id ? a.colors[0]+"80" : "rgba(255,255,255,0.06)"}`,
                    transition:"all 0.22s cubic-bezier(0.16,1,0.3,1)",
                    boxShadow: selAvatar===a.id ? `0 0 20px ${a.colors[0]}25` : "none",
                    transform: selAvatar===a.id ? "scale(1.04)" : "scale(1)",
                  }}>
                    <div style={{ width:44, height:44, borderRadius:"50%", overflow:"hidden",
                      border:`2px solid ${selAvatar===a.id ? a.colors[0] : "rgba(255,255,255,0.08)"}`,
                      boxShadow: selAvatar===a.id ? `0 0 14px ${a.colors[0]}60` : "none",
                      transition:"all 0.22s",
                    }}>
                      {a.svg(44)}
                    </div>
                    <span style={{ fontSize:9, fontWeight:selAvatar===a.id?800:500,
                      color:selAvatar===a.id?a.colors[0]:"rgba(255,255,255,0.35)",
                      letterSpacing:"0.05em", transition:"color 0.2s",
                    }}>{a.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── STEP 3: Tier selection ── */}
          {step === 3 && (
            <div>
              <div style={{ marginBottom:20 }}>
                <div style={{ fontSize:22, fontWeight:900, fontFamily:"'Bebas Neue',cursive",
                  letterSpacing:"0.05em", marginBottom:6 }}>CHOOSE YOUR TIER</div>
                <div style={{ fontSize:13, color:"rgba(255,255,255,0.4)" }}>
                  Pick how you want to play · upgrade anytime
                </div>
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                {tiers.map(t => (
                  <div key={t.id} onClick={() => setSelTier(t.id)} style={{
                    padding:"16px 18px", borderRadius:16, cursor:"pointer",
                    border:`1.5px solid ${selTier===t.id ? t.color : "rgba(255,255,255,0.07)"}`,
                    background: selTier===t.id
                      ? `linear-gradient(135deg, ${t.color}12, rgba(0,0,0,0))`
                      : "rgba(255,255,255,0.025)",
                    transition:"all 0.22s",
                    display:"flex", alignItems:"center", gap:14,
                    boxShadow: selTier===t.id ? `0 0 24px ${t.color}18, inset 0 1px 0 ${t.color}15` : "none",
                    position:"relative", overflow:"hidden",
                  }}>
                    {selTier===t.id && (
                      <div style={{ position:"absolute", left:0, top:0, bottom:0, width:3,
                        background:`linear-gradient(180deg, ${t.color}, ${t.color}40)`,
                        borderRadius:"4px 0 0 4px" }}/>
                    )}
                    <div style={{ width:46, height:46, borderRadius:12,
                      background:`${t.color}15`, border:`1px solid ${t.color}30`,
                      display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0,
                      boxShadow: selTier===t.id ? `0 0 16px ${t.color}30` : "none" }}>
                      <Icon name={t.icon} size={22} color={t.color}/>
                    </div>
                    <div style={{ flex:1 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4 }}>
                        <span style={{ fontSize:15, fontWeight:900,
                          color: selTier===t.id ? t.color : "white",
                          fontFamily:"'Bebas Neue',cursive", letterSpacing:"0.05em",
                          transition:"color 0.2s" }}>{t.label}</span>
                        <span style={{ fontSize:10, padding:"2px 8px", borderRadius:100,
                          background:`${t.color}15`, color:t.color, fontWeight:700,
                          border:`1px solid ${t.color}25` }}>{t.sub}</span>
                      </div>
                      <div style={{ fontSize:11, color:"rgba(255,255,255,0.4)", lineHeight:1.5 }}>{t.desc}</div>
                    </div>
                    <div style={{ width:22, height:22, borderRadius:"50%", flexShrink:0,
                      border:`2px solid ${selTier===t.id ? t.color : "rgba(255,255,255,0.15)"}`,
                      background: selTier===t.id ? t.color : "transparent",
                      display:"flex", alignItems:"center", justifyContent:"center",
                      fontSize:11, color:"#000", transition:"all 0.22s",
                    }}>{selTier===t.id ? "✓" : ""}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <button onClick={handleNext} disabled={loading} style={{
            width:"100%", marginTop:24, padding:"15px",
            borderRadius:100, border:"none", cursor:loading?"wait":"pointer",
            background: step===2
              ? `linear-gradient(135deg, ${av.colors[0]}, ${av.colors[1]||av.colors[0]})`
              : `linear-gradient(135deg, ${C.accent}, ${C.accentD})`,
            color: step===2 && av.colors[0]==="rgba(248,72,182,1)" ? "white" : "#000",
            fontSize:14, fontWeight:900, letterSpacing:"0.1em",
            boxShadow:`0 4px 24px ${step===2 ? av.colors[0] : C.accent}50`,
            opacity:loading?0.7:1, transition:"all 0.3s",
            display:"flex", alignItems:"center", justifyContent:"center", gap:10,
            fontFamily:"'Plus Jakarta Sans',sans-serif",
          }}>
            {loading ? (
              <><span style={{ display:"inline-block", width:18, height:18, border:"2.5px solid rgba(0,0,0,0.3)", borderTopColor:"#000", borderRadius:"50%", animation:"spin 0.8s linear infinite" }}/> CREATING YOUR ACCOUNT…</>
            ) : step===1 ? "CONTINUE →" : step===2 ? `LOCK IN ${av.label.toUpperCase()} →` : "CREATE MY ACCOUNT →"}
          </button>

          {step===1 && (
            <div style={{ textAlign:"center", marginTop:14, fontSize:11, color:"rgba(255,255,255,0.2)" }}>
              By signing up you agree to our terms of service
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── PLAYER DASHBOARD ─────────────────────────────────────────────────────────

const SAMPLE_RUNS = [
  { id:1, match:"MrBeast — 50M views in 24h",         creator:"@mrbeast",       platform:"YouTube",  tier:"HRR",    steps:4, result:"win",    mult:"5.2x", profit:+4120, date:"Today, 2:14 PM" },
  { id:2, match:"Charli D'Amelio — TikTok viral post", creator:"@charlidamelio", platform:"TikTok",   tier:"Analyst",steps:2, result:"cashout",mult:"2.4x", profit:+580,  date:"Today, 11:02 AM" },
  { id:3, match:"KSI — Instagram 500K gain",           creator:"@ksi",           platform:"Instagram",tier:"Analyst",steps:1, result:"loss",   mult:"0x",   profit:-100,  date:"Yesterday, 8:30 PM" },
  { id:4, match:"Emma Chamberlain — YT comeback",      creator:"@emma",          platform:"YouTube",  tier:"Quick",  steps:3, result:"win",    mult:"3.5x", profit:+25,   date:"Yesterday, 5:10 PM" },
  { id:5, match:"Ninja — Twitch 100K concurrent",      creator:"@ninja",         platform:"Twitch",   tier:"HRR",    steps:5, result:"win",    mult:"8x",   profit:+7000, date:"Dec 14, 9:45 PM" },
];

const BADGES = [
  { icon:"Crown", label:"Oracle",    sub:"Viral Oracle tier",        unlocked:true,  color:C.hrr    },
  { icon:"Zap",   label:"Speedcaller",sub:"3 correct calls in 1 day",unlocked:true,  color:C.quick  },
  { icon:"Target",label:"Trendsetter",sub:"5 correct calls straight",unlocked:false, color:C.skill  },
  { icon:"Star",   label:"Legend",   sub:"40x multiplier hit",       unlocked:false, color:C.accentL},
];

function StatCard({ label, value, sub, color, delay=0, icon }) {
  const ref = useRef(null);
  const vis = useInView(ref, 0.1);
  return (
    <div ref={ref} style={{
      background:`linear-gradient(145deg, ${color}12 0%, rgba(19,19,19,0.92) 60%)`,
      backdropFilter:"blur(16px)",
      border:`1px solid ${color}28`,
      borderRadius:18, padding:"20px 22px",
      position:"relative", overflow:"hidden",
      boxShadow:`0 0 24px ${color}10, 0 16px 40px rgba(0,0,0,0.4), inset 0 1px 0 ${color}20`,
      opacity: vis?1:0, transform: vis?"none":"translateY(16px)",
      transition:`all 0.5s cubic-bezier(.4,0,.2,1) ${delay}ms`,
    }}>
      <div style={{ position:"absolute", top:-18, right:-10, fontSize:72, opacity:0.05, lineHeight:1 }}>{icon}</div>
      <div style={{ fontSize:9.5, fontWeight:800, color:C.muted, letterSpacing:"0.18em", marginBottom:10 }}>{label}</div>
      <div style={{ fontSize:36, fontWeight:900, color, fontFamily:"'Bebas Neue',cursive", lineHeight:1, marginBottom:4 }}>{value}</div>
      {sub && <div style={{ fontSize:11, color:C.dim }}>{sub}</div>}
    </div>
  );
}

function XPBar({ xp, level }) {
  const ref = useRef(null);
  const vis = useInView(ref, 0.1);
  const xpInLevel  = xp % 1000;
  const xpNeeded   = 1000;
  const pct        = Math.min(xpInLevel / xpNeeded * 100, 100);

  // Level unlocks
  const LEVEL_PERKS = [
    { lvl:1,  icon:"Bolt",    col:"#33FF99", label:"Access Quick Calls",        desc:"3-step prediction chains" },
    { lvl:2,  icon:"Target",  col:"#00E87B", label:"Unlock Creator Calls",       desc:"4-step chains, mixed markets" },
    { lvl:3,  icon:"Signal",  col:"#00B85E", label:"Leaderboard ranking",        desc:"Compete for season prizes" },
    { lvl:5,  icon:"Crown",   col:"#F59E0B", label:"Viral Oracle access",        desc:"5-step chains, $500+ stakes" },
    { lvl:7,  icon:"Star",    col:"#A855F7", label:"Oracle badge",               desc:"Purple crown on profile" },
    { lvl:10, icon:"Trophy",  col:"#F59E0B", label:"Season Prize Pool entry",    desc:"Compete for $50K pool" },
    { lvl:15, icon:"Diamond", col:"#F472B6", label:"VIP Early access",           desc:"New markets first" },
  ];

  const nextPerk = LEVEL_PERKS.find(p => p.lvl > level);
  const earnedPerks = LEVEL_PERKS.filter(p => p.lvl <= level);

  return (
    <div ref={ref}>
      {/* XP progress row */}
      <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:16 }}>
        <div style={{
          width:52, height:52, borderRadius:"50%", flexShrink:0,
          background:`linear-gradient(135deg, ${C.accent}, ${C.accentD})`,
          display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
          boxShadow:`0 0 0 3px ${C.accent}20, 0 0 24px ${C.accent}40`,
        }}>
          <div style={{ fontSize:7.5, fontWeight:800, color:"#000", letterSpacing:"0.1em" }}>LVL</div>
          <div style={{ fontSize:20, fontWeight:900, color:"#000", fontFamily:"'Bebas Neue',cursive", lineHeight:1 }}>{level}</div>
        </div>
        <div style={{ flex:1 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:7 }}>
            <span style={{ fontSize:11, fontWeight:700, color:"white" }}>Level {level} · {xp.toLocaleString()} XP</span>
            <span style={{ fontSize:10, color:"rgba(255,255,255,0.35)" }}>{xpNeeded - xpInLevel} XP to next</span>
          </div>
          <div style={{ height:8, background:"rgba(255,255,255,0.06)", borderRadius:4, overflow:"hidden", position:"relative" }}>
            <div style={{
              height:"100%", borderRadius:4,
              background:`linear-gradient(90deg, ${C.accent}, ${C.accentL})`,
              width: vis ? `${pct}%` : "0%",
              transition:"width 1.4s cubic-bezier(.4,0,.2,1) 0.3s",
              boxShadow:`0 0 10px ${C.accent}70`,
              position:"relative",
            }}>
              {/* Shimmer tip */}
              <div style={{ position:"absolute", right:0, top:0, bottom:0, width:20,
                background:"linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)" }}/>
            </div>
          </div>
        </div>
      </div>

      {/* Unlocked perks row */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))", gap:8, marginBottom: nextPerk ? 10 : 0 }}>
        {earnedPerks.slice(-4).map((p, i) => (
          <div key={p.lvl} style={{
            padding:"9px 12px", borderRadius:10, display:"flex", alignItems:"center", gap:8,
            background:`${p.col}0C`, border:`1px solid ${p.col}25`,
            opacity: 0.85,
          }}>
            <div style={{ width:24, height:24, borderRadius:7, background:`${p.col}18`,
              border:`1px solid ${p.col}30`, display:"flex", alignItems:"center",
              justifyContent:"center", flexShrink:0 }}>
              <Icon name={p.icon} size={12} color={p.col}/>
            </div>
            <div>
              <div style={{ fontSize:9.5, fontWeight:700, color:"white", lineHeight:1.2 }}>{p.label}</div>
              <div style={{ fontSize:8, color:"rgba(255,255,255,0.3)", marginTop:1 }}>{p.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Next unlock teaser */}
      {nextPerk && (
        <div style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 14px",
          borderRadius:10, background:"rgba(255,255,255,0.02)",
          border:"1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ width:6, height:6, borderRadius:"50%",
            background:"rgba(255,255,255,0.2)", flexShrink:0 }}/>
          <span style={{ fontSize:10, color:"rgba(255,255,255,0.3)" }}>
            Reach <span style={{ color:nextPerk.col, fontWeight:700 }}>Level {nextPerk.lvl}</span> to unlock{" "}
            <span style={{ color:"white", fontWeight:600 }}>{nextPerk.label}</span>
          </span>
        </div>
      )}
    </div>
  );
}

function MiniDonut({ pct, color, size=64, stroke=7, label }) {
  const ref = useRef(null);
  const vis = useInView(ref, 0.1);
  const r=(size-stroke*2)/2, circ=2*Math.PI*r, filled=vis?(pct/100)*circ:0;
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:5 }}>
      <div style={{ position:"relative", width:size, height:size }}>
        <svg width={size} height={size} style={{ transform:"rotate(-90deg)" }}>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={C.border} strokeWidth={stroke}/>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
            strokeDasharray={`${filled.toFixed(1)} ${circ.toFixed(1)}`}
            strokeLinecap="round"
            style={{ transition:"stroke-dasharray 1.2s cubic-bezier(.4,0,.2,1) 0.3s" }}
          />
        </svg>
        <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:900, color, fontFamily:"'Bebas Neue',cursive" }}>{pct}%</div>
      </div>
      <div style={{ fontSize:9.5, color:C.muted, textAlign:"center", letterSpacing:"0.06em" }}>{label}</div>
    </div>
  );
}

function ActivityHeatmap() {
  const ref = useRef(null);
  const vis = useInView(ref, 0.1);
  const days = Array.from({length:84}, (_,i)=>{
    const v = Math.random();
    return v < 0.5 ? 0 : v < 0.7 ? 1 : v < 0.85 ? 2 : v < 0.95 ? 3 : 4;
  });
  const colors = ["transparent", `${C.accent}20`, `${C.accent}45`, `${C.accent}75`, C.accent];
  const weeks = [];
  for(let w=0;w<12;w++) weeks.push(days.slice(w*7,(w+1)*7));

  return (
    <div ref={ref}>
      <div style={{ fontSize:9.5, color:C.dim, letterSpacing:"0.1em", marginBottom:10 }}>ACTIVITY — LAST 12 WEEKS</div>
      <div style={{ display:"flex", gap:3 }}>
        {weeks.map((week,wi)=>(
          <div key={wi} style={{ display:"flex", flexDirection:"column", gap:3 }}>
            {week.map((val,di)=>(
              <div key={di} style={{
                width:12, height:12, borderRadius:3,
                background: vis&&val>0 ? colors[val] : C.border,
                border:`1px solid ${C.border}`,
                transition:`background 0.3s ease ${(wi*7+di)*8}ms`,
              }}/>
            ))}
          </div>
        ))}
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:6, marginTop:8, justifyContent:"flex-end" }}>
        <span style={{ fontSize:9, color:C.dim }}>Less</span>
        {colors.map((c,i)=><div key={i} style={{ width:10, height:10, borderRadius:2, background:i===0?C.border:c, border:`1px solid ${C.border}` }}/>)}
        <span style={{ fontSize:9, color:C.dim }}>More</span>
      </div>
    </div>
  );
}


// ─── WALLET SECTION ───────────────────────────────────────────────────────────

const PAYMENT_METHODS = [
  { id:"card",   label:"Credit / Debit Card",   icon:"Wallet", sub:"Visa, Mastercard, Amex",  fee:"0%",    time:"Instant",   color:"#4A9EBF" },
  { id:"crypto", label:"Cryptocurrency",         icon:"Diamond", sub:"BTC, ETH, USDT, USDC",   fee:"0%",    time:"~10 min",   color:"#F7931A" },
  { id:"bank",   label:"Bank Transfer",          icon:"Home", sub:"SWIFT, SEPA, local wire", fee:"0.5%",  time:"1-3 days",  color:"#3DAA72" },
  { id:"wallet", label:"Digital Wallet",         icon:"Signal", sub:"Apple Pay, Google Pay",   fee:"0%",    time:"Instant",   color:"#8B5CF6" },
];

const WITHDRAW_METHODS = [
  { id:"card",   label:"Back to Card",           icon:"Wallet", sub:"Original payment card",   fee:"0%",    time:"2-5 days",  min:10,   color:"#4A9EBF" },
  { id:"crypto", label:"Crypto Wallet",          icon:"Diamond", sub:"BTC, ETH, USDT, USDC",   fee:"0%",    time:"~10 min",   min:20,   color:"#F7931A" },
  { id:"bank",   label:"Bank Transfer",          icon:"Home", sub:"Any bank worldwide",      fee:"0.5%",  time:"1-5 days",  min:50,   color:"#3DAA72" },
];

const TX_HISTORY = [
  { id:1,  type:"deposit",  method:"card",   amount:500,   status:"complete", date:"Today, 14:22",      note:"Visa ····4832"    },
  { id:2,  type:"withdraw", method:"crypto", amount:1200,  status:"complete", date:"Today, 09:11",      note:"ETH ···a7f2"      },
  { id:3,  type:"deposit",  method:"crypto", amount:2000,  status:"complete", date:"Yesterday, 18:45",  note:"USDT TRC-20"      },
  { id:4,  type:"deposit",  method:"bank",   amount:5000,  status:"complete", date:"Dec 14, 11:30",     note:"SWIFT wire"       },
  { id:5,  type:"withdraw", method:"card",   amount:800,   status:"pending",  date:"Dec 13, 16:02",     note:"Visa ····4832"    },
  { id:6,  type:"deposit",  method:"wallet", amount:150,   status:"complete", date:"Dec 12, 08:18",     note:"Apple Pay"        },
];

function WalletSection({ balance, setBalance, userColor }) {
  const [mode, setMode] = useState("overview"); // overview | deposit | withdraw
  const [step, setStep] = useState(1);           // 1=method, 2=amount, 3=confirm, 4=done
  const [selMethod, setSelMethod] = useState(null);
  const [amount, setAmount] = useState("");
  const [amountError, setAmountError] = useState("");
  const [processing, setProcessing] = useState(false);
  const [txResult, setTxResult] = useState(null);
  const [txFilter, setTxFilter] = useState("all");

  const isDeposit = mode === "deposit";
  const methods = isDeposit ? PAYMENT_METHODS : WITHDRAW_METHODS;
  const method = methods.find(m => m.id === selMethod);

  const filteredTx = txFilter === "all"
    ? TX_HISTORY
    : TX_HISTORY.filter(t => t.type === txFilter);

  const quickAmounts = isDeposit
    ? [100, 250, 500, 1000, 2500, 5000]
    : [50, 100, 200, 500, 1000, balance];

  const parsedAmount = parseFloat(amount) || 0;
  const fee = method ? (method.fee === "0%" ? 0 : parsedAmount * 0.005) : 0;
  const netAmount = isDeposit ? parsedAmount : parsedAmount - fee;
  const minWithdraw = method?.min || 10;

  const validateAmount = () => {
    if (!parsedAmount || parsedAmount <= 0) { setAmountError("Enter a valid amount"); return false; }
    if (!isDeposit && parsedAmount > balance) { setAmountError("Exceeds available balance"); return false; }
    if (!isDeposit && parsedAmount < minWithdraw) { setAmountError(`Minimum withdrawal is $${minWithdraw}`); return false; }
    if (isDeposit && parsedAmount < 10) { setAmountError("Minimum deposit is $10"); return false; }
    setAmountError("");
    return true;
  };

  const handleNext = () => {
    if (step === 1) { if (!selMethod) return; setStep(2); return; }
    if (step === 2) { if (!validateAmount()) return; setStep(3); return; }
    if (step === 3) {
      setProcessing(true);
      setTimeout(() => {
        setBalance(b => isDeposit ? b + parsedAmount : b - parsedAmount);
        setTxResult({ amount: parsedAmount, fee, net: netAmount, method: method.label, time: method.time });
        setStep(4);
        setProcessing(false);
      }, 1800);
    }
  };

  const resetFlow = () => { setStep(1); setSelMethod(null); setAmount(""); setAmountError(""); setTxResult(null); setMode("overview"); };

  const inputBase = {
    background: C.bg, border: `1px solid ${C.border}`, borderRadius: 12,
    color: C.text, fontFamily: "inherit", outline: "none", transition: "border-color 0.2s",
  };

  // ── Step progress pill ────────────────────────────────────────────────────
  const StepPill = ({ n, label, active, done }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
      <div style={{
        width: 24, height: 24, borderRadius: "50%", fontSize: 10, fontWeight: 800,
        display: "flex", alignItems: "center", justifyContent: "center",
        background: done ? userColor : active ? `${userColor}25` : C.bg,
        border: `1.5px solid ${done || active ? userColor : C.border}`,
        color: done ? "#000" : active ? userColor : C.dim,
        transition: "all 0.3s",
      }}>{done ? "✓" : n}</div>
      <span style={{ fontSize: 10, fontWeight: active ? 700 : 400, color: active ? C.text : C.dim }}>{label}</span>
    </div>
  );

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div>
      {/* ── Overview ─────────────────────────────────────────────────────── */}
      {mode === "overview" && (
        <div>
          {/* Balance hero */}
          <div style={{
            background: `linear-gradient(135deg, ${userColor}14, ${C.surface})`,
            border: `1px solid ${userColor}30`, borderRadius: 20, padding: 28, marginBottom: 20,
            position: "relative", overflow: "hidden",
          }}>
            <div style={{ position: "absolute", top: -40, right: -30, width: 220, height: 220, borderRadius: "50%", background: `radial-gradient(circle, ${userColor}10, transparent 70%)`, pointerEvents: "none" }}/>
            <div style={{ fontSize: 10, fontWeight: 800, color: C.muted, letterSpacing: "0.2em", marginBottom: 10 }}>AVAILABLE BALANCE</div>
            <div style={{ fontSize: 56, fontWeight: 900, color: C.accent, fontFamily: "'Bebas Neue',cursive", lineHeight: 1, marginBottom: 4 }}>
              ${balance.toLocaleString()}
            </div>
            <div style={{ fontSize: 12, color: C.muted, marginBottom: 28 }}>Funds available for Runs</div>

            {/* Action buttons */}
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button onClick={() => { setMode("deposit"); setStep(1); }} style={{
                flex: 1, minWidth: 140, padding: "14px 24px", borderRadius: 12,
                background: `linear-gradient(135deg, ${C.accent}, ${C.accentD})`,
                border: "none", color: "white", fontSize: 14, fontWeight: 900,
                cursor: "pointer", letterSpacing: "0.1em",
                boxShadow: `0 4px 20px ${userColor}40`, transition: "all 0.2s",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              }}>↓ DEPOSIT</button>
              <button onClick={() => { setMode("withdraw"); setStep(1); }} style={{
                flex: 1, minWidth: 140, padding: "14px 24px", borderRadius: 12,
                background: "transparent", border: `1.5px solid ${userColor}50`,
                color: userColor, fontSize: 14, fontWeight: 900, cursor: "pointer",
                letterSpacing: "0.1em", transition: "all 0.2s",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              }}>↑ WITHDRAW</button>
            </div>
          </div>

          {/* Quick stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 28 }}>
            {[
              { label: "TOTAL DEPOSITED",  value: "$7,650",  color: C.green   },
              { label: "TOTAL WITHDRAWN",  value: "$2,000",  color: C.quick    },
              { label: "NET POSITION",     value: "+$5,650", color: userColor },
            ].map(s => (
              <div key={s.label} style={{ background: "rgba(19,19,19,0.88)", border: `1px solid rgba(255,255,255,0.06)`, borderRadius: 14, padding: "18px 20px" }}>
                <div style={{ fontSize: 9, fontWeight: 800, color: C.dim, letterSpacing: "0.18em", marginBottom: 8 }}>{s.label}</div>
                <div style={{ fontSize: 24, fontWeight: 900, color: s.color, fontFamily: "'Bebas Neue',cursive", lineHeight: 1 }}>{s.value}</div>
              </div>
            ))}
          </div>

          {/* Transaction history */}
          <div style={{ background: "rgba(19,19,19,0.88)", border: `1px solid rgba(255,255,255,0.06)`, borderRadius: 18, overflow: "hidden" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 22px", borderBottom: `1px solid ${C.border}` }}>
              <div style={{ fontSize: 10, fontWeight: 800, color: C.muted, letterSpacing: "0.18em" }}>TRANSACTION HISTORY</div>
              <div style={{ display: "flex", gap: 6 }}>
                {["all", "deposit", "withdraw"].map(f => (
                  <button key={f} onClick={() => setTxFilter(f)} style={{
                    padding: "5px 12px", borderRadius: 6, fontSize: 10, fontWeight: 800, cursor: "pointer",
                    background: txFilter === f ? userColor : C.bg,
                    border: `1px solid ${txFilter === f ? userColor : C.border}`,
                    color: txFilter === f ? "#000" : C.muted,
                    transition: "all 0.18s", textTransform: "uppercase", letterSpacing: "0.08em",
                  }}>{f}</button>
                ))}
              </div>
            </div>

            {filteredTx.map((tx, i) => {
              const isIn = tx.type === "deposit";
              const methodDef = [...PAYMENT_METHODS, ...WITHDRAW_METHODS].find(m => m.id === tx.method);
              return (
                <div key={tx.id} style={{
                  display: "flex", alignItems: "center", gap: 16, padding: "16px 22px",
                  borderBottom: i < filteredTx.length - 1 ? `1px solid ${C.border}` : "none",
                  transition: "background 0.18s",
                }}
                onMouseEnter={e => e.currentTarget.style.background = C.bg}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                >
                  {/* Icon */}
                  <div style={{
                    width: 42, height: 42, borderRadius: 12, flexShrink: 0,
                    background: `${isIn ? C.accent : C.red}15`,
                    border: `1px solid ${isIn ? C.accent : C.red}30`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 18,
                  }}>{isIn ? "↓" : "↑"}</div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: C.text }}>
                        {isIn ? "Deposit" : "Withdrawal"}
                      </span>
                      <span style={{ fontSize: 10, color: C.muted }}>{methodDef?.icon} {tx.note}</span>
                    </div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <span style={{ fontSize: 10, color: C.dim }}>{tx.date}</span>
                      <span style={{
                        fontSize: 9, fontWeight: 800, padding: "2px 7px", borderRadius: 4,
                        background: tx.status === "complete" ? `${C.green}18` : `${C.accent}12`,
                        color: tx.status === "complete" ? C.green : C.accent,
                        border: `1px solid ${tx.status === "complete" ? C.green : C.accent}30`,
                        letterSpacing: "0.08em",
                      }}>{tx.status.toUpperCase()}</span>
                    </div>
                  </div>

                  {/* Amount */}
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div style={{ fontSize: 18, fontWeight: 900, color: isIn ? C.green : C.red, fontFamily: "'Bebas Neue',cursive", lineHeight: 1 }}>
                      {isIn ? "+" : "−"}${tx.amount.toLocaleString()}
                    </div>
                    <div style={{ fontSize: 9, color: C.dim, marginTop: 2 }}>USD</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Deposit / Withdraw Flow ──────────────────────────────────────── */}
      {(mode === "deposit" || mode === "withdraw") && (
        <div>
          {/* Back + title */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
            <button onClick={resetFlow} style={{
              width: 36, height: 36, borderRadius: "50%", background: C.surface,
              border: `1px solid ${C.border}`, color: C.muted, fontSize: 16,
              cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
              transition: "all 0.18s",
            }}>←</button>
            <div>
              <div style={{ fontSize: 20, fontWeight: 900, fontFamily: "'Bebas Neue',cursive", color: C.text, letterSpacing: "0.05em" }}>
                {isDeposit ? "ADD FUNDS" : "WITHDRAW FUNDS"}
              </div>
              <div style={{ fontSize: 11, color: C.muted }}>
                {isDeposit ? "Deposit to your Run wallet" : `Available: $${balance.toLocaleString()}`}
              </div>
            </div>
          </div>

          {/* Progress steps */}
          {step < 4 && (
            <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 28, padding: "16px 20px", background: C.surface, borderRadius: 14, border: `1px solid ${C.border}`, flexWrap: "wrap" }}>
              <StepPill n={1} label="Method" active={step===1} done={step>1}/>
              <div style={{ flex: 1, height: 1, background: C.border, minWidth: 20 }}/>
              <StepPill n={2} label="Amount" active={step===2} done={step>2}/>
              <div style={{ flex: 1, height: 1, background: C.border, minWidth: 20 }}/>
              <StepPill n={3} label="Confirm" active={step===3} done={step>3}/>
            </div>
          )}

          {/* ── Step 1: Method ── */}
          {step === 1 && (
            <div>
              <div style={{ fontSize: 11, color: C.muted, marginBottom: 16 }}>Choose how you want to {isDeposit ? "add funds" : "receive your money"}</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
                {methods.map(m => (
                  <div key={m.id} onClick={() => setSelMethod(m.id)} style={{
                    padding: "20px", borderRadius: 16, cursor: "pointer",
                    border: `1.5px solid ${selMethod===m.id ? m.color : C.border}`,
                    background: selMethod===m.id ? `${m.color}0E` : C.surface,
                    transition: "all 0.22s",
                    boxShadow: selMethod===m.id ? `0 0 20px ${m.color}18` : "none",
                    position: "relative", overflow: "hidden",
                  }}>
                    {selMethod===m.id && (
                      <div style={{ position: "absolute", top: 12, right: 12, width: 18, height: 18, borderRadius: "50%", background: m.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 900, color: "#000" }}>✓</div>
                    )}
                    <div style={{ width:44, height:44, borderRadius:12, background:`${m.color}18`, border:`1px solid ${m.color}30`, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:12 }}><Icon name={m.icon} size={22} color={m.color}/></div>
                    <div style={{ fontSize: 14, fontWeight: 900, color: selMethod===m.id ? m.color : C.text, fontFamily: "'Bebas Neue',cursive", letterSpacing: "0.04em", marginBottom: 4 }}>{m.label}</div>
                    <div style={{ fontSize: 11, color: C.muted, marginBottom: 14 }}>{m.sub}</div>
                    <div style={{ display: "flex", gap: 10 }}>
                      <div style={{ background: C.bg, borderRadius: 6, padding: "5px 10px", border: `1px solid ${C.border}` }}>
                        <div style={{ fontSize: 8, color: C.dim, letterSpacing: "0.1em" }}>FEE</div>
                        <div style={{ fontSize: 12, fontWeight: 800, color: m.fee==="0%" ? C.green : C.muted }}>{m.fee}</div>
                      </div>
                      <div style={{ background: C.bg, borderRadius: 6, padding: "5px 10px", border: `1px solid ${C.border}` }}>
                        <div style={{ fontSize: 8, color: C.dim, letterSpacing: "0.1em" }}>TIME</div>
                        <div style={{ fontSize: 12, fontWeight: 800, color: C.text }}>{m.time}</div>
                      </div>
                      {!isDeposit && m.min && (
                        <div style={{ background: C.bg, borderRadius: 6, padding: "5px 10px", border: `1px solid ${C.border}` }}>
                          <div style={{ fontSize: 8, color: C.dim, letterSpacing: "0.1em" }}>MIN</div>
                          <div style={{ fontSize: 12, fontWeight: 800, color: C.text }}>${m.min}</div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── Step 2: Amount ── */}
          {step === 2 && method && (
            <div>
              <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: `${method.color}18`, border: `1px solid ${method.color}30`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Icon name={method.icon} size={22} color={method.color}/></div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 800, color: C.text }}>{method.label}</div>
                  <div style={{ fontSize: 11, color: C.muted }}>{method.sub} · Fee: {method.fee} · {method.time}</div>
                </div>
              </div>

              {/* Big amount input */}
              <div style={{ position: "relative", marginBottom: 20 }}>
                <div style={{ position: "absolute", left: 20, top: "50%", transform: "translateY(-50%)", fontSize: 32, fontWeight: 900, color: C.muted, fontFamily: "'Bebas Neue',cursive", pointerEvents: "none" }}>$</div>
                <input
                  type="number" placeholder="0" value={amount}
                  onChange={e => { setAmount(e.target.value); setAmountError(""); }}
                  onFocus={e => e.target.style.borderColor = method.color}
                  onBlur={e => e.target.style.borderColor = amountError ? C.red : C.border}
                  style={{
                    ...inputBase,
                    width: "100%", padding: "22px 20px 22px 52px",
                    fontSize: 36, fontWeight: 900, fontFamily: "'Bebas Neue',cursive",
                    border: `1.5px solid ${amountError ? C.red : C.border}`,
                    letterSpacing: "0.04em",
                  }}
                />
              </div>
              {amountError && <div style={{ fontSize: 11, color: C.red, marginTop: -14, marginBottom: 16, display: "flex", alignItems: "center", gap: 6 }}>⚠ {amountError}</div>}

              {/* Quick amounts */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 9.5, color: C.dim, letterSpacing: "0.12em", marginBottom: 10 }}>QUICK SELECT</div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {quickAmounts.map(v => (
                    <button key={v} onClick={() => { setAmount(String(v)); setAmountError(""); }} style={{
                      padding: "9px 16px", borderRadius: 8,
                      background: parseFloat(amount) === v ? method.color : C.surface,
                      border: `1px solid ${parseFloat(amount) === v ? method.color : C.border}`,
                      color: parseFloat(amount) === v ? "#000" : C.muted,
                      fontSize: 13, fontWeight: 800, cursor: "pointer", letterSpacing: "0.05em",
                      transition: "all 0.18s",
                    }}>{v === balance ? "MAX" : `$${v.toLocaleString()}`}</button>
                  ))}
                </div>
              </div>

              {/* Summary preview */}
              {parsedAmount > 0 && (
                <div style={{ background: "rgba(19,19,19,0.88)", border: `1px solid rgba(255,255,255,0.06)`, borderRadius: 14, padding: "18px 20px", marginBottom: 4 }}>
                  <div style={{ fontSize: 9.5, color: C.dim, letterSpacing: "0.12em", marginBottom: 14 }}>TRANSACTION PREVIEW</div>
                  {[
                    [isDeposit ? "You send" : "You withdraw",   `$${parsedAmount.toLocaleString()}`,           C.text ],
                    ["Processing fee",                          fee === 0 ? "Free" : `-$${fee.toFixed(2)}`,    fee === 0 ? C.green : C.red ],
                    [isDeposit ? "Credited to wallet" : "You receive", `$${netAmount.toFixed(2)}`,             method.color ],
                  ].map(([l, v, col], i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: i < 2 ? `1px solid ${C.border}` : "none" }}>
                      <span style={{ fontSize: 12, color: C.muted }}>{l}</span>
                      <span style={{ fontSize: 14, fontWeight: 900, color: col, fontFamily: i===2?"'Bebas Neue',cursive":"inherit" }}>{v}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Withdrawal balance check */}
              {!isDeposit && parsedAmount > 0 && parsedAmount <= balance && (
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: C.dim, marginTop: 10 }}>
                  <span>Remaining balance after withdrawal</span>
                  <span style={{ color: C.text, fontWeight: 700 }}>${(balance - parsedAmount).toLocaleString()}</span>
                </div>
              )}
            </div>
          )}

          {/* ── Step 3: Confirm ── */}
          {step === 3 && method && (
            <div>
              <div style={{ background: "rgba(19,19,19,0.88)", border: `1px solid rgba(255,255,255,0.06)`, borderRadius: 18, overflow: "hidden", marginBottom: 20 }}>
                {/* Header */}
                <div style={{ padding: "20px 24px", background: `${method.color}10`, borderBottom: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ display:"flex" }}><Icon name={method.icon} size={32} color={method.color}/></div>
                  <div>
                    <div style={{ fontSize: 11, color: C.muted, marginBottom: 2 }}>{isDeposit ? "DEPOSITING VIA" : "WITHDRAWING VIA"}</div>
                    <div style={{ fontSize: 16, fontWeight: 900, color: method.color, fontFamily: "'Bebas Neue',cursive", letterSpacing: "0.04em" }}>{method.label.toUpperCase()}</div>
                  </div>
                  <div style={{ marginLeft: "auto", textAlign: "right" }}>
                    <div style={{ fontSize: 10, color: C.dim, marginBottom: 2 }}>ARRIVAL TIME</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: C.text }}>{method.time}</div>
                  </div>
                </div>

                {/* Rows */}
                {[
                  ["Amount",     `$${parsedAmount.toLocaleString()}`],
                  ["Fee",        fee === 0 ? "No fee" : `$${fee.toFixed(2)}`],
                  [isDeposit ? "Credited" : "You receive", `$${netAmount.toFixed(2)}`],
                  ["Reference",  `RUN-${Date.now().toString().slice(-8)}`],
                ].map(([l, v], i, arr) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "14px 24px", borderBottom: i < arr.length - 1 ? `1px solid ${C.border}` : "none" }}>
                    <span style={{ fontSize: 13, color: C.muted }}>{l}</span>
                    <span style={{ fontSize: 14, fontWeight: 800, color: i === 2 ? method.color : C.text, fontFamily: i===2?"'Bebas Neue',cursive":"inherit" }}>{v}</span>
                  </div>
                ))}
              </div>

              {/* Method-specific instructions */}
              {method.id === "crypto" && (
                <div style={{ background: `${method.color}10`, border: `1px solid ${method.color}25`, borderRadius: 14, padding: "18px 20px", marginBottom: 20 }}>
                  <div style={{ fontSize: 10, fontWeight: 800, color: method.color, letterSpacing: "0.15em", marginBottom: 10 }}>
                    {isDeposit ? "◈ SEND TO ADDRESS" : "◈ RECEIVING ADDRESS"}
                  </div>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: C.text, background: C.bg, padding: "12px 14px", borderRadius: 8, border: `1px solid ${C.border}`, wordBreak: "break-all", letterSpacing: "0.03em" }}>
                    {isDeposit ? "0x742d35Cc6634C0532925a3b8D4C9B2eA3d1A7f29" : "Your crypto address will be entered after confirmation"}
                  </div>
                  <div style={{ fontSize: 10, color: C.muted, marginTop: 10 }}>
                    Network: USDT (TRC-20) · Minimum: $20 · Confirmations required: 6
                  </div>
                </div>
              )}
              {method.id === "bank" && (
                <div style={{ background: `${method.color}10`, border: `1px solid ${method.color}25`, borderRadius: 14, padding: "18px 20px", marginBottom: 20 }}>
                  <div style={{ fontSize: 10, fontWeight: 800, color: method.color, letterSpacing: "0.15em", marginBottom: 12 }}>🏦 BANK DETAILS</div>
                  {[["Account Name","THE RUN PAYMENTS LTD"],["IBAN","GB29 NWBK 6016 1331 9268 19"],["SWIFT / BIC","NWBKGB2L"],["Reference",`RUN-${Date.now().toString().slice(-8)}`]].map(([l,v])=>(
                    <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: `1px solid ${C.border}20` }}>
                      <span style={{ fontSize: 11, color: C.dim }}>{l}</span>
                      <span style={{ fontSize: 11, fontWeight: 700, color: C.text, fontFamily: l==="IBAN"||l==="Reference"?"'DM Mono', monospace":"inherit" }}>{v}</span>
                    </div>
                  ))}
                </div>
              )}

              <div style={{ padding: "14px 20px", background: `${C.accent}08`, border: `1px solid ${C.accent}18`, borderRadius: 12, marginBottom: 20, fontSize: 11, color: C.muted, lineHeight: 1.7 }}>
                ⚠ By confirming you agree that this transaction is final. {isDeposit ? "Funds will be available once the payment is verified." : "Withdrawals are reviewed for security before processing."}
              </div>
            </div>
          )}

          {/* ── Step 4: Success ── */}
          {step === 4 && txResult && (
            <div style={{ textAlign: "center", padding: "20px 0 40px" }}>
              <div style={{ width: 80, height: 80, borderRadius: "50%", background: `${C.accent}18`, border: `2px solid ${C.accent}50`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: 36, boxShadow: `0 0 32px ${C.accent}30` }}>✓</div>
              <div style={{ fontSize: 28, fontWeight: 900, color: C.accent, fontFamily: "'Bebas Neue',cursive", letterSpacing: "0.04em", marginBottom: 8 }}>
                {isDeposit ? "DEPOSIT INITIATED" : "WITHDRAWAL SUBMITTED"}
              </div>
              <div style={{ fontSize: 48, fontWeight: 900, color: C.text, fontFamily: "'Bebas Neue',cursive", lineHeight: 1, marginBottom: 4 }}>
                ${txResult.net.toFixed(0)}
              </div>
              <div style={{ fontSize: 13, color: C.muted, marginBottom: 32 }}>
                {isDeposit ? "Will be credited to your wallet" : "On its way to"} · {txResult.time}
              </div>
              <div style={{ background: "rgba(19,19,19,0.88)", border: `1px solid rgba(255,255,255,0.06)`, borderRadius: 14, padding: "18px 24px", maxWidth: 360, margin: "0 auto 28px", textAlign: "left" }}>
                {[["Method", txResult.method],["Amount", `$${txResult.amount.toLocaleString()}`],["Fee", txResult.fee === 0 ? "Free" : `$${txResult.fee.toFixed(2)}`],[isDeposit?"New balance":"Remaining", `$${balance.toLocaleString()}`]].map(([l,v],i)=>(
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: i < 3 ? `1px solid ${C.border}` : "none" }}>
                    <span style={{ fontSize: 12, color: C.muted }}>{l}</span>
                    <span style={{ fontSize: 13, fontWeight: 800, color: C.text }}>{v}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
                <button onClick={resetFlow} style={{
                  padding: "13px 28px", borderRadius: 12,
                  background: `linear-gradient(135deg, ${userColor}, ${userColor}CC)`,
                  border: "none", color: "#000", fontSize: 13, fontWeight: 900, cursor: "pointer", letterSpacing: "0.1em",
                }}>← BACK TO WALLET</button>
                <button onClick={() => { resetFlow(); setMode("deposit"); setStep(1); }} style={{
                  padding: "13px 24px", borderRadius: 12,
                  background: "transparent", border: `1px solid ${C.border}`,
                  color: C.muted, fontSize: 13, fontWeight: 700, cursor: "pointer",
                }}>New Transaction</button>
              </div>
            </div>
          )}

          {/* ── CTA button (steps 1-3) ── */}
          {step < 4 && (
            <button onClick={handleNext} disabled={processing || (step===1 && !selMethod)} style={{
              width: "100%", marginTop: 24, padding: "16px",
              borderRadius: 12, border: "none",
              cursor: (processing || (step===1 && !selMethod)) ? "not-allowed" : "pointer",
              background: (step===1 && !selMethod) ? C.surf2 : `linear-gradient(135deg, ${userColor}, ${userColor}CC)`,
              color: (step===1 && !selMethod) ? C.muted : "white",
              fontSize: 14, fontWeight: 900, letterSpacing: "0.12em",
              boxShadow: (step===1 && !selMethod) ? "none" : `0 4px 20px ${userColor}40`,
              opacity: processing ? 0.8 : 1, transition: "all 0.2s",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            }}>
              {processing
                ? <><span style={{ display:"inline-block", width:16, height:16, border:"2px solid #000", borderTopColor:"transparent", borderRadius:"50%", animation:"spin 0.8s linear infinite" }}/> PROCESSING…</>
                : step === 1 ? `SELECT METHOD TO CONTINUE →`
                : step === 2 ? `REVIEW ${isDeposit ? "DEPOSIT" : "WITHDRAWAL"} →`
                : `CONFIRM ${isDeposit ? "DEPOSIT" : "WITHDRAWAL"} →`
              }
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function PlayerDashboard({ user, setTab, setSelRun }) {
  const [activeSection,   setActiveSection  ] = useState("overview");
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);
  const [localAvatar,      setLocalAvatar     ] = useState(user.avatar || "phantom");
  const winW = useWindowWidth();
  const isMobile = winW < 768;
  const isTablet = winW < 1024;
  const [filterTier, setFilterTier] = useState("all");
  const [balance, setBalance] = useState(user.balance);
  const totalProfit = SAMPLE_RUNS.reduce((s,r)=>s+r.profit, 0);
  const wins = SAMPLE_RUNS.filter(r=>r.result==="win"||r.result==="cashout").length;
  const winRate = Math.round(wins/SAMPLE_RUNS.length*100);
  const userWithStats = { ...user, totalRuns:SAMPLE_RUNS.length, winRate, bestMult:"8x", xp:2340, level:5, balance };

  const sections = [
    { id:"overview",  label:"Overview",    icon:"BarChart" },
    { id:"history",   label:"Run History", icon:"History"  },
    { id:"wallet",    label:"Wallet",      icon:"Wallet"   },
    { id:"badges",    label:"Badges",      icon:"Medal"    },
    { id:"settings",  label:"Settings",    icon:"Settings" },
  ];

  const filteredRuns = filterTier==="all" ? SAMPLE_RUNS : SAMPLE_RUNS.filter(r=>r.tier.toLowerCase()===filterTier);

  return (
    <div style={{ animation:"fade-up 0.45s cubic-bezier(0.16,1,0.3,1) forwards" }}>

      {/* ── Dashboard hero banner ───────────────────────────────────────────── */}
      <div style={{
        background:`linear-gradient(135deg, ${user.color}14, rgba(19,19,19,0.92))`,
        backdropFilter:"blur(20px)",
        WebkitBackdropFilter:"blur(20px)",
        border:`1px solid ${user.color}30`,
        boxShadow:`0 0 40px ${user.color}10, 0 30px 80px rgba(0,0,0,0.5), inset 0 1px 0 ${user.color}15`,
        borderRadius:20, padding: isMobile ? "20px 18px" : "28px 32px", marginBottom: isMobile ? 18 : 28,
        position:"relative", overflow:"hidden",
      }}>
        <div style={{ position:"absolute", top:-60, right:-40, width:280, height:280, borderRadius:"50%", background:`radial-gradient(circle, ${user.color}12, transparent 70%)`, pointerEvents:"none" }}/>
        <div style={{ position:"absolute", bottom:-30, left:-20, fontSize:140, opacity:0.04, fontFamily:"'Bebas Neue',cursive", lineHeight:1, userSelect:"none" }}>RUN</div>

        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:16, position:"relative" }}>
          <div style={{ display:"flex", alignItems:"center", gap:18 }}>
            {/* Avatar — shows selected SVG avatar */}
            {(() => {
              const av = PLAYER_AVATARS.find(a => a.id === localAvatar) || PLAYER_AVATARS.find(a => a.id === user.avatar) || null;
              return (
                <div style={{ position:"relative", flexShrink:0 }}>
                  <div style={{
                    width:76, height:76, borderRadius:"50%", overflow:"hidden",
                    border:`3px solid ${user.color}80`,
                    boxShadow:`0 0 0 4px ${user.color}18, 0 0 32px ${user.color}50`,
                  }}>
                    {av ? av.svg(76) : (
                      <div style={{
                        width:76, height:76, borderRadius:"50%",
                        background:`linear-gradient(135deg, ${user.color}, ${user.color}70)`,
                        display:"flex", alignItems:"center", justifyContent:"center",
                        fontSize:26, fontWeight:900, color:"#000",
                        fontFamily:"'Bebas Neue',cursive",
                      }}>{user.initials}</div>
                    )}
                  </div>
                  {/* Edit button */}
                  <button
                    onClick={() => setShowAvatarPicker(p => !p)}
                    style={{
                      position:"absolute", bottom:-2, right:-2,
                      width:24, height:24, borderRadius:"50%",
                      background:user.color, border:`2px solid rgba(0,0,0,0.8)`,
                      display:"flex", alignItems:"center", justifyContent:"center",
                      cursor:"pointer", fontSize:11, color:"#000", fontWeight:900,
                      boxShadow:`0 0 10px ${user.color}60`,
                      transition:"transform 0.2s",
                    }}
                    onMouseEnter={e => e.currentTarget.style.transform="scale(1.2)"}
                    onMouseLeave={e => e.currentTarget.style.transform="scale(1)"}
                    title="Change avatar"
                  >✎</button>
                </div>
              );
            })()}

            <div>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:4 }}>
                <span style={{ fontSize:24, fontWeight:900, fontFamily:"'Bebas Neue',cursive", color:C.text, letterSpacing:"0.04em" }}>{user.fullName}</span>
                <Icon name={user.tierIcon||"Crown"} size={16} color={user.color}/>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <span style={{ fontSize:10, fontWeight:800, color:user.color, letterSpacing:"0.15em", background:`${user.color}18`, padding:"3px 10px", borderRadius:6 }}>{user.tier.toUpperCase()}</span>
                <span style={{ fontSize:10, color:C.muted }}>{user.country}</span>
                <span style={{ fontSize:10, color:C.dim }}>· Joined {user.joinedAt}</span>
              </div>
            </div>
          </div>

          {/* Balance + XP */}
          <div style={{ display:"flex", gap:20, alignItems:"center" }}>
            <div style={{ textAlign:"right" }}>
              <div style={{ fontSize:9, color:C.dim, letterSpacing:"0.12em", marginBottom:2 }}>ACCOUNT BALANCE</div>
              <div style={{ fontSize:32, fontWeight:900, color:user.color, fontFamily:"'Bebas Neue',cursive", lineHeight:1 }}>
                ${userWithStats.balance.toLocaleString()}
              </div>
            </div>
            <button onClick={()=>{ setSelRun(user.tierId||"skill"); setTab("play"); }} style={{
              padding:"12px 22px", borderRadius:12,
              background:`linear-gradient(135deg, ${C.accent}, ${C.accentD})`,
              border:"none", color:"white", fontSize:12, fontWeight:900,
              cursor:"pointer", letterSpacing:"0.1em",
              boxShadow:`0 4px 20px ${user.color}40`, whiteSpace:"nowrap",
              transition:"all 0.2s",
            }}>▶ START A RUN</button>
          </div>
        </div>

        {/* Avatar picker dropdown */}
        {showAvatarPicker && (
          <div style={{
            marginTop:16,
            borderTop:`1px solid ${user.color}15`,
            paddingTop:16,
            animation:"fade-up 0.3s cubic-bezier(0.16,1,0.3,1) both",
          }}>
            <div style={{ fontSize:9, letterSpacing:"0.2em", color:"rgba(255,255,255,0.35)",
              fontWeight:700, marginBottom:12 }}>CHANGE AVATAR</div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:8 }}>
              {PLAYER_AVATARS.map(a => (
                <div key={a.id} onClick={() => { setLocalAvatar(a.id); user.avatar = a.id; setShowAvatarPicker(false); }}
                  style={{
                    display:"flex", flexDirection:"column", alignItems:"center", gap:5,
                    padding:"10px 6px", borderRadius:12, cursor:"pointer",
                    background: localAvatar===a.id ? `${a.colors[0]}18` : "rgba(255,255,255,0.03)",
                    border:`1.5px solid ${localAvatar===a.id ? a.colors[0]+"60" : "rgba(255,255,255,0.06)"}`,
                    transition:"all 0.2s",
                    transform: localAvatar===a.id ? "scale(1.05)" : "scale(1)",
                    boxShadow: localAvatar===a.id ? `0 0 16px ${a.colors[0]}25` : "none",
                  }}>
                  <div style={{ width:40, height:40, borderRadius:"50%", overflow:"hidden",
                    border:`2px solid ${localAvatar===a.id ? a.colors[0] : "rgba(255,255,255,0.08)"}` }}>
                    {a.svg(40)}
                  </div>
                  <span style={{ fontSize:8.5, color:localAvatar===a.id ? a.colors[0] : "rgba(255,255,255,0.3)",
                    fontWeight:localAvatar===a.id?700:400 }}>{a.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* XP bar */}
        <div style={{ marginTop:24, paddingTop:20, borderTop:`1px solid ${user.color}20` }}>
          <XPBar xp={userWithStats.xp} level={userWithStats.level}/>
        </div>
      </div>

      {/* ── Section nav ─────────────────────────────────────────────────────── */}
      <div style={{ display:"flex", gap:4, marginBottom:28, borderBottom:`1px solid ${C.border}`, paddingBottom:0 }}>
        {sections.map(sec=>(
          <button key={sec.id} onClick={()=>setActiveSection(sec.id)} style={{
            padding:"10px 18px", background:"transparent", border:"none",
            color: activeSection===sec.id ? C.text : C.muted,
            fontSize:12, fontWeight:800, cursor:"pointer", letterSpacing:"0.08em",
            borderBottom:`2px solid ${activeSection===sec.id ? C.accent : "transparent"}`,
            transition:"all 0.2s", marginBottom:-1,
            display:"flex", alignItems:"center", gap:6,
          }}><Icon name={sec.icon} size={13} color={activeSection===sec.id?C.accent:C.muted}/>{sec.label}</button>
        ))}
      </div>

      {/* ══ OVERVIEW ══ */}
      {activeSection==="overview" && (
        <div>
          {/* Stats grid */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:12, marginBottom:28 }}>
            <StatCard label="TOTAL PROFIT"   value={`+$${totalProfit.toLocaleString()}`} sub="across all runs"           color={C.accent} delay={0}   icon="$"/>
            <StatCard label="WIN RATE"        value={`${userWithStats.winRate}%`}          sub={`${wins}/${SAMPLE_RUNS.length} runs`} color={C.accent}   delay={80}  icon="★"/>
            <StatCard label="BEST MULTIPLIER" value={userWithStats.bestMult}               sub="High-Roller Run"           color={C.hrr}    delay={160} icon="▲"/>
            <StatCard label="TOTAL RUNS"      value={userWithStats.totalRuns}               sub="lifetime entries"          color={C.skill}  delay={240} icon="◈"/>
          </div>

          {/* Charts row */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:28 }}>
            {/* Performance breakdown donuts */}
            <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:16, padding:22 }}>
              <div style={{ fontSize:10, fontWeight:800, color:C.muted, letterSpacing:"0.18em", marginBottom:20 }}>PERFORMANCE BREAKDOWN</div>
              <div style={{ display:"flex", justifyContent:"space-around", alignItems:"flex-start" }}>
                <MiniDonut pct={winRate}            color={C.accent} size={80} stroke={9} label="Win Rate"/>
                <MiniDonut pct={Math.round(wins/SAMPLE_RUNS.length*5/5*100)} color={C.accentL} size={80} stroke={9} label="Cash-Out"/>
                <MiniDonut pct={42}                color={C.hrr}    size={80} stroke={9} label="Step 3+"/>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8, marginTop:18 }}>
                {[["Wins",wins,C.green],[`Cash-Outs`,1,user.color],["Losses",1,C.red]].map(([l,v,col])=>(
                  <div key={l} style={{ textAlign:"center", background:C.bg, borderRadius:8, padding:"8px 6px", border:`1px solid ${C.border}` }}>
                    <div style={{ fontSize:20, fontWeight:900, color:col, fontFamily:"'Bebas Neue',cursive" }}>{v}</div>
                    <div style={{ fontSize:9, color:C.dim }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Multiplier history mini chart */}
            <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:16, padding:22 }}>
              <div style={{ fontSize:10, fontWeight:800, color:C.muted, letterSpacing:"0.18em", marginBottom:16 }}>MULTIPLIER HISTORY</div>
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                {SAMPLE_RUNS.slice(0,4).map((r,i)=>{
                  const pct = r.result==="loss" ? 0 : Math.min(parseFloat(r.mult)/8*100, 100);
                  const col = r.result==="win"?C.accent:r.result==="cashout"?C.accentL:C.red;
                  return (
                    <div key={i}>
                      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                        <span style={{ fontSize:10, color:C.muted, maxWidth:160, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{r.match}</span>
                        <span style={{ fontSize:10, fontWeight:800, color:col }}>{r.result==="loss"?"LOSS":r.mult}</span>
                      </div>
                      <div style={{ height:5, background:C.border, borderRadius:3, overflow:"hidden" }}>
                        <div style={{ height:"100%", width:`${pct}%`, background:col, borderRadius:3, transition:"width 1s cubic-bezier(.4,0,.2,1)" }}/>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div style={{ marginTop:16, padding:"12px 14px", background:C.bg, borderRadius:10, border:`1px solid ${C.border}` }}>
                <div style={{ fontSize:9, color:C.dim, marginBottom:3 }}>BEST RUN PROFIT</div>
                <div style={{ fontSize:22, fontWeight:900, color:C.accent, fontFamily:"'Bebas Neue',cursive" }}>+$7,000</div>
                <div style={{ fontSize:10, color:C.muted }}>Liverpool vs Chelsea · 8x</div>
              </div>
            </div>
          </div>

          {/* Activity heatmap */}
          <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:16, padding:22, marginBottom:28 }}>
            <ActivityHeatmap/>
          </div>

          {/* Recent runs quick view */}
          <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:16, padding:22 }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
              <div style={{ fontSize:10, fontWeight:800, color:C.muted, letterSpacing:"0.18em" }}>RECENT RUNS</div>
              <button onClick={()=>setActiveSection("history")} style={{ fontSize:11, color:user.color, background:"none", border:"none", cursor:"pointer", fontWeight:700 }}>View all →</button>
            </div>
            {SAMPLE_RUNS.slice(0,3).map((r,i)=>(
              <RunHistoryRow key={i} r={r} userColor={user.color}/>
            ))}
          </div>
        </div>
      )}

      {/* ══ HISTORY ══ */}
      {activeSection==="history" && (
        <div>
          <div style={{ display:"flex", gap:8, marginBottom:20, flexWrap:"wrap" }}>
            {["all","HRR","Skill","Quick"].map(f=>(
              <button key={f} onClick={()=>setFilterTier(f)} style={{
                padding:"7px 16px", borderRadius:8,
                background: filterTier===f ? user.color : C.surface,
                border:`1px solid ${filterTier===f?user.color:C.border}`,
                color: filterTier===f ? "#000" : C.muted,
                fontSize:11, fontWeight:800, cursor:"pointer", letterSpacing:"0.08em",
                transition:"all 0.18s",
              }}>{f==="all"?"ALL TIERS":f}</button>
            ))}
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {filteredRuns.map((r,i)=>(
              <RunHistoryRow key={i} r={r} userColor={user.color} expanded/>
            ))}
          </div>
        </div>
      )}

      {/* ══ WALLET ══ */}
      {activeSection==="wallet" && (
        <WalletSection balance={balance} setBalance={setBalance} userColor={user.color}/>
      )}

      {/* ══ BADGES ══ */}
      {activeSection==="badges" && (
        <div>
          <div style={{ fontSize:13, color:C.muted, marginBottom:24, lineHeight:1.7 }}>
            Earn badges by hitting milestones. Locked badges show what's next to unlock.
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:14 }}>
            {BADGES.map((b,i)=>(
              <div key={i} style={{
                background: b.unlocked ? `${b.color}10` : C.surface,
                border:`1.5px solid ${b.unlocked?b.color+"50":C.border}`,
                borderRadius:18, padding:24, textAlign:"center",
                opacity: b.unlocked ? 1 : 0.5,
                transition:"all 0.25s",
                position:"relative", overflow:"hidden",
              }}>
                {b.unlocked && <div style={{ position:"absolute", top:-8, right:-8, opacity:0.08 }}><Icon name={b.icon} size={60} color={b.color}/></div>}
                <div style={{ width:64, height:64, borderRadius:16, background:b.unlocked?`${b.color}18`:C.surf2, border:`1.5px solid ${b.unlocked?b.color+"50":C.border}`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 14px", filter:b.unlocked?"none":"grayscale(0.8)" }}><Icon name={b.icon} size={28} color={b.unlocked?b.color:C.dim}/></div>
                <div style={{ fontSize:14, fontWeight:900, color: b.unlocked?b.color:C.dim, fontFamily:"'Bebas Neue',cursive", letterSpacing:"0.05em", marginBottom:5 }}>{b.label}</div>
                <div style={{ fontSize:11, color:C.muted, lineHeight:1.5 }}>{b.sub}</div>
                {!b.unlocked && (
                  <div style={{ marginTop:12, fontSize:10, color:C.dim, background:C.bg, borderRadius:6, padding:"5px 10px", display:"inline-block" }} style={{ display:"flex", alignItems:"center", gap:4 }}><Icon name="Settings" size={10} color={C.dim}/> LOCKED</div>
                )}
                {b.unlocked && (
                  <div style={{ marginTop:12, fontSize:10, color:b.color, fontWeight:800 }}>✓ UNLOCKED</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ══ SETTINGS ══ */}
      {activeSection==="settings" && (
        <div style={{ maxWidth:560, display:"flex", flexDirection:"column", gap:24 }}>

          {/* ── AVATAR SECTION ── */}
          <div style={{ borderRadius:18, background:"rgba(255,255,255,0.02)",
            border:"1px solid rgba(255,255,255,0.07)", padding:"20px 22px" }}>
            <div style={{ fontSize:9.5, fontWeight:700, color:"rgba(255,255,255,0.35)",
              letterSpacing:"0.25em", marginBottom:16 }}>YOUR AVATAR</div>

            {/* Current avatar preview */}
            <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:18 }}>
              {(() => {
                const av = PLAYER_AVATARS.find(a => a.id === localAvatar) || PLAYER_AVATARS[0];
                return (
                  <div style={{ width:64, height:64, borderRadius:"50%", overflow:"hidden",
                    border:`2.5px solid ${av.colors[0]}`,
                    boxShadow:`0 0 20px ${av.colors[0]}50`, flexShrink:0 }}>
                    {av.svg(64)}
                  </div>
                );
              })()}
              <div>
                <div style={{ fontSize:16, fontWeight:800, color:"white",
                  fontFamily:"'Bebas Neue',cursive", letterSpacing:"0.05em", marginBottom:3 }}>
                  {(PLAYER_AVATARS.find(a => a.id === localAvatar) || PLAYER_AVATARS[0]).label}
                </div>
                <div style={{ fontSize:11, color:"rgba(255,255,255,0.35)" }}>
                  Tap any avatar below to change
                </div>
              </div>
            </div>

            {/* Avatar grid */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:10 }}>
              {PLAYER_AVATARS.map(a => (
                <div key={a.id}
                  onClick={() => { setLocalAvatar(a.id); user.avatar = a.id; }}
                  style={{
                    display:"flex", flexDirection:"column", alignItems:"center",
                    gap:6, padding:"10px 6px", borderRadius:14, cursor:"pointer",
                    background: localAvatar===a.id
                      ? `linear-gradient(145deg, ${a.colors[0]}22, ${a.colors[0]}08)`
                      : "rgba(255,255,255,0.02)",
                    border:`1.5px solid ${localAvatar===a.id ? a.colors[0]+"70" : "rgba(255,255,255,0.06)"}`,
                    transition:"all 0.22s cubic-bezier(0.16,1,0.3,1)",
                    transform: localAvatar===a.id ? "scale(1.06)" : "scale(1)",
                    boxShadow: localAvatar===a.id ? `0 0 20px ${a.colors[0]}30` : "none",
                  }}>
                  <div style={{ width:44, height:44, borderRadius:"50%", overflow:"hidden",
                    border:`2px solid ${localAvatar===a.id ? a.colors[0] : "rgba(255,255,255,0.08)"}`,
                    boxShadow: localAvatar===a.id ? `0 0 12px ${a.colors[0]}50` : "none",
                    transition:"all 0.22s" }}>
                    {a.svg(44)}
                  </div>
                  <span style={{ fontSize:9, fontWeight:localAvatar===a.id?800:400,
                    color:localAvatar===a.id?a.colors[0]:"rgba(255,255,255,0.3)",
                    letterSpacing:"0.04em" }}>{a.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── PROFILE FIELDS ── */}
          <div style={{ borderRadius:18, background:"rgba(255,255,255,0.02)",
            border:"1px solid rgba(255,255,255,0.07)", padding:"20px 22px" }}>
            <div style={{ fontSize:9.5, fontWeight:700, color:"rgba(255,255,255,0.35)",
              letterSpacing:"0.25em", marginBottom:16 }}>PROFILE DETAILS</div>
            <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
              {[
                { label:"Full Name",     value:user.fullName, type:"text"  },
                { label:"Email Address", value:user.email,    type:"email" },
                { label:"Country",       value:user.country,  type:"text"  },
              ].map(f => (
                <div key={f.label}>
                  <div style={{ fontSize:9.5, fontWeight:700, color:"rgba(255,255,255,0.4)",
                    letterSpacing:"0.15em", marginBottom:7 }}>{f.label.toUpperCase()}</div>
                  <input type={f.type} defaultValue={f.value} style={{
                    width:"100%", padding:"12px 16px", borderRadius:12,
                    background:"rgba(255,255,255,0.04)",
                    border:"1px solid rgba(255,255,255,0.1)",
                    color:"white", fontSize:14, outline:"none", fontFamily:"inherit",
                    transition:"border-color 0.2s",
                  }}
                  onFocus={e=>e.target.style.borderColor=user.color}
                  onBlur={e=>e.target.style.borderColor="rgba(255,255,255,0.1)"}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* ── NOTIFICATIONS ── */}
          <div style={{ borderRadius:18, background:"rgba(255,255,255,0.02)",
            border:"1px solid rgba(255,255,255,0.07)", padding:"20px 22px" }}>
            <div style={{ fontSize:9.5, fontWeight:700, color:"rgba(255,255,255,0.35)",
              letterSpacing:"0.25em", marginBottom:16 }}>NOTIFICATIONS</div>
            {[["Run results",true],["New market alerts",true],["Leaderboard changes",false]].map(([l,on])=>(
              <div key={l} style={{ display:"flex", justifyContent:"space-between",
                alignItems:"center", padding:"12px 0",
                borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
                <span style={{ fontSize:13, color:"rgba(255,255,255,0.7)" }}>{l}</span>
                <div style={{ width:40, height:22, borderRadius:11,
                  background:on?user.color:"rgba(255,255,255,0.1)",
                  position:"relative", cursor:"pointer", transition:"background 0.2s",
                  boxShadow:on?`0 0 10px ${user.color}40`:"none" }}>
                  <div style={{ position:"absolute", top:3, left:on?20:3, width:16, height:16,
                    borderRadius:"50%", background:"#fff", transition:"left 0.2s" }}/>
                </div>
              </div>
            ))}
          </div>

          {/* Save button */}
          <button style={{
            padding:"15px", borderRadius:100,
            background:`linear-gradient(135deg, ${user.color}, ${user.color}CC)`,
            border:"none", color:"#000", fontSize:13, fontWeight:900,
            cursor:"pointer", letterSpacing:"0.1em",
            boxShadow:`0 4px 20px ${user.color}40`,
            fontFamily:"'Plus Jakarta Sans',sans-serif",
            transition:"all 0.2s",
          }}
          onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow=`0 8px 32px ${user.color}60`;}}
          onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow=`0 4px 20px ${user.color}40`;}}
          >SAVE CHANGES</button>
        </div>
      )}
    </div>
  );
}

function RunHistoryRow({ r, userColor, expanded=false }) {
  const resultColor = r.result==="win" ? C.accent : r.result==="cashout" ? C.accentL : C.red;
  const resultLabel = r.result==="win" ? "WIN" : r.result==="cashout" ? "CASH OUT" : "LOSS";
  const tierColors = { HRR:C.hrr, Skill:C.skill, Quick:C.quick };
  const tierCol = tierColors[r.tier] || C.muted;

  return (
    <div style={{
      display:"flex", alignItems:"center", gap:16, padding:"16px 20px",
      background:C.bg, border:`1px solid ${C.border}`, borderRadius:12,
      transition:"border-color 0.2s, transform 0.15s",
    }}
    onMouseEnter={e=>{e.currentTarget.style.borderColor=resultColor+"50";e.currentTarget.style.transform="translateX(2px)"}}
    onMouseLeave={e=>{e.currentTarget.style.borderColor=C.border;e.currentTarget.style.transform="none"}}
    >
      {/* Creator photo + result badge */}
      <div style={{ position:"relative", width:48, height:48, flexShrink:0 }}>
        <div style={{ width:48, height:48, borderRadius:14, overflow:"hidden",
          border:`2px solid ${resultColor}40`,
          boxShadow:`0 0 12px ${resultColor}20` }}>
          <CreatorAvatar handle={r.creator||"@mrbeast"} size={48}/>
        </div>
        <div style={{ position:"absolute", bottom:-3, right:-3, width:18, height:18, borderRadius:"50%",
          background: r.result==="win" ? C.accent : r.result==="cashout" ? C.accentL : C.red,
          border:"2px solid rgba(0,0,0,0.9)",
          display:"flex", alignItems:"center", justifyContent:"center",
          fontSize:8, fontWeight:900, color:"white",
        }}>{r.result==="win"?"✓":r.result==="cashout"?"$":"✗"}</div>
      </div>

      {/* Match info */}
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontSize:13, fontWeight:700, color:C.text, marginBottom:3, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{r.match}</div>
        <div style={{ display:"flex", gap:8, alignItems:"center", flexWrap:"wrap" }}>
          <span style={{ fontSize:9, fontWeight:800, color:tierCol, background:`${tierCol}15`, padding:"2px 7px", borderRadius:4 }}>{r.tier}</span>
          <span style={{ fontSize:10, color:C.muted }}>{r.steps} step{r.steps!==1?"s":""}</span>
          {expanded && <span style={{ fontSize:10, color:C.dim }}>{r.date}</span>}
        </div>
      </div>

      {/* Multiplier */}
      <div style={{ textAlign:"right", flexShrink:0 }}>
        <div style={{ fontSize:20, fontWeight:900, color:resultColor, fontFamily:"'Bebas Neue',cursive", lineHeight:1 }}>{r.result==="loss"?"0x":r.mult}</div>
        <div style={{ fontSize:10, color:resultColor, fontWeight:700 }}>
          {r.profit >= 0 ? `+$${r.profit.toLocaleString()}` : `-$${Math.abs(r.profit).toLocaleString()}`}
        </div>
      </div>
    </div>
  );
}

// ─── Hero Headline — cursor parallax + spotlight reveal ──────────────────────
function HeroHeadline({ isMobile }) {
  const containerRef = useRef(null);
  const [mx, setMx] = useState(0.5); // 0-1 across viewport
  const [my, setMy] = useState(0.5);
  const [inside, setInside] = useState(false);
  const [spotX, setSpotX] = useState(50); // % inside element
  const [spotY, setSpotY] = useState(50);
  const smoothX = useRef(0.5);
  const smoothY = useRef(0.5);
  const rafRef = useRef(null);
  const targetX = useRef(0.5);
  const targetY = useRef(0.5);
  const [dx1, setDx1] = useState(0); const [dy1, setDy1] = useState(0);
  const [dx2, setDx2] = useState(0); const [dy2, setDy2] = useState(0);
  const [dx3, setDx3] = useState(0); const [dy3, setDy3] = useState(0);

  useEffect(() => {
    const onMove = (e) => {
      targetX.current = e.clientX / window.innerWidth;
      targetY.current = e.clientY / window.innerHeight;
      if (containerRef.current) {
        const r = containerRef.current.getBoundingClientRect();
        const inEl = e.clientX >= r.left && e.clientX <= r.right &&
                     e.clientY >= r.top  && e.clientY <= r.bottom;
        setInside(inEl);
        if (inEl) {
          setSpotX((e.clientX - r.left) / r.width * 100);
          setSpotY((e.clientY - r.top)  / r.height * 100);
        }
      }
    };
    const onLeave = () => setInside(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);

    const animate = () => {
      smoothX.current += (targetX.current - smoothX.current) * 0.06;
      smoothY.current += (targetY.current - smoothY.current) * 0.06;
      const max = isMobile ? 0 : 14;
      const ox = (smoothX.current - 0.5) * max * 2;
      const oy = (smoothY.current - 0.5) * max * 1.2;
      setDx1(+(ox * 1.0).toFixed(2)); setDy1(+(oy * 1.0).toFixed(2));
      setDx2(+(ox * 0.55).toFixed(2)); setDy2(+(oy * 0.55).toFixed(2));
      setDx3(+(ox * 0.25).toFixed(2)); setDy3(+(oy * 0.25).toFixed(2));
      rafRef.current = requestAnimationFrame(animate);
    };
    animate();
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafRef.current);
    };
  }, [isMobile]);

  const fs = isMobile ? "clamp(40px,11vw,58px)" : "clamp(48px,8.5vw,100px)";
  const wrapStyle = (dx, dy) => ({
    display: "block",
    transform: `translate(${dx}px,${dy}px)`,
    transition: "transform 0.05s linear",
    willChange: "transform",
    lineHeight: 0.95,
  });

  return (
    <div ref={containerRef} style={{
      fontSize: fs,
      fontWeight: 900,
      letterSpacing: "-0.01em",
      marginBottom: 32,
      animation: "heroReveal 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s both",
      position: "relative",
      userSelect: "none",
    }}>
      {/* Spotlight overlay */}
      {inside && !isMobile && (
        <div style={{
          position:"absolute", inset:"-20px", pointerEvents:"none", zIndex:1,
          background:`radial-gradient(circle 200px at ${spotX}% ${spotY}%, rgba(0,232,123,0.13) 0%, rgba(0,232,123,0.04) 45%, transparent 70%)`,
          mixBlendMode:"screen", borderRadius:8,
        }}/>
      )}

      {/* Line 1: Predict the Feed. — white, Instrument Sans */}
      <div style={wrapStyle(dx1, dy1)}>
        <span style={{
          fontFamily:"'Instrument Sans','Plus Jakarta Sans',sans-serif",
          color: "white",
          textShadow: inside ? "0 0 80px rgba(0,232,123,0.3)" : "0 0 40px rgba(0,232,123,0.08)",
          transition: "text-shadow 0.3s ease",
        }}>Predict the Feed.</span>
      </div>

      {/* Lines 2+3: Cash Out. Win Big. — same line, same Instrument Serif italic */}
      <div style={{...wrapStyle(dx2, dy2),
        filter: inside
          ? "drop-shadow(0 0 24px rgba(0,255,136,0.9)) drop-shadow(0 0 60px rgba(0,232,123,0.55)) drop-shadow(0 0 100px rgba(0,200,100,0.3))"
          : "drop-shadow(0 0 12px rgba(0,232,123,0.5)) drop-shadow(0 0 40px rgba(0,232,123,0.25))",
        transition: "filter 0.3s ease",
      }}>
        {/* "Cash Out." — green gradient */}
        <span style={{
          fontFamily:"'Instrument Serif','Georgia',serif",
          fontStyle: "italic",
          fontWeight: 400,
          background: "linear-gradient(90deg, #33FF99 0%, #00E87B 50%, #33FF99 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}>Cash Out. </span>
        {/* "Win Big." — same green gradient + glow */}
        <span style={{
          fontFamily:"'Instrument Serif','Georgia',serif",
          fontStyle: "italic",
          fontWeight: 400,
          background: "linear-gradient(90deg, #33FF99 0%, #00E87B 50%, #33FF99 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}>Win Big.</span>
      </div>
    </div>
  );
}

// ─── SwipePredict — Tinder-style prediction swipe ────────────────────────────
const SWIPE_CARDS = [
  { id:1,  creator:"@mrbeast",       platform:"YouTube",   col:"#FF3333", event:"50M views in 24h",         current:"38.2M", target:"50M", pct:76, timeLeft:"6h 14m",  odds:{ yes:"1.72×", no:"2.41×" } },
  { id:2,  creator:"@charlidamelio", platform:"TikTok",    col:"#69C9D0", event:"2M likes on next post",     current:"1.44M", target:"2M",  pct:72, timeLeft:"11h 32m", odds:{ yes:"1.58×", no:"2.90×" } },
  { id:3,  creator:"@ksi",           platform:"YouTube",   col:"#FF3333", event:"500K new subscribers",      current:"312K",  target:"500K",pct:62, timeLeft:"2d 3h",   odds:{ yes:"2.14×", no:"1.88×" } },
  { id:4,  creator:"@addisonre",     platform:"Instagram", col:"#E1306C", event:"30M views milestone",       current:"21.9M", target:"30M", pct:73, timeLeft:"8h 55m",  odds:{ yes:"1.64×", no:"2.60×" } },
  { id:5,  creator:"@pokimane",      platform:"Twitch",    col:"#9147FF", event:"100K concurrent viewers",   current:"67K",   target:"100K",pct:67, timeLeft:"3h 20m",  odds:{ yes:"1.95×", no:"2.10×" } },
  { id:6,  creator:"@ninja",         platform:"Twitch",    col:"#9147FF", event:"5M clips in 48h",           current:"3.2M",  target:"5M",  pct:64, timeLeft:"12h",     odds:{ yes:"2.20×", no:"1.80×" } },
];

function SwipePredict({ setTab }) {
  const [deck,     setDeck    ] = useState(SWIPE_CARDS.map((c,i) => ({ ...c, stackIdx: i })));
  const [dragging, setDragging] = useState(false);
  const [dragX,    setDragX   ] = useState(0);
  const [dragY,    setDragY   ] = useState(0);
  const [choice,   setChoice  ] = useState(null); // "yes" | "no" | null
  const [gone,     setGone    ] = useState([]);
  const [history,  setHistory ] = useState([]);
  const [showResult, setShowResult] = useState(null);
  const startX  = useRef(0);
  const startY  = useRef(0);
  const isDrag  = useRef(false);
  const cardRef = useRef(null);

  const top  = deck[0];
  const next = deck[1];

  const THRESHOLD = 90;

  // Mouse drag
  const onPointerDown = (e) => {
    isDrag.current = true;
    startX.current = e.clientX || e.touches?.[0]?.clientX;
    startY.current = e.clientY || e.touches?.[0]?.clientY;
    setDragging(true);
  };

  const onPointerMove = (e) => {
    if (!isDrag.current) return;
    const cx = e.clientX || e.touches?.[0]?.clientX;
    const cy = e.clientY || e.touches?.[0]?.clientY;
    const dx = cx - startX.current;
    const dy = cy - startY.current;
    setDragX(dx);
    setDragY(dy);
    setChoice(dx > 40 ? "yes" : dx < -40 ? "no" : null);
  };

  const onPointerUp = () => {
    isDrag.current = false;
    setDragging(false);
    if (Math.abs(dragX) > THRESHOLD) {
      swipe(dragX > 0 ? "yes" : "no");
    } else {
      setDragX(0); setDragY(0); setChoice(null);
    }
  };

  const swipe = (dir) => {
    if (!top) return;
    const result = { ...top, dir };
    setHistory(h => [result, ...h]);
    setGone(g => [...g, top.id]);
    setShowResult({ dir, card: top });
    setTimeout(() => setShowResult(null), 1200);
    setDeck(d => d.slice(1));
    setDragX(0); setDragY(0); setChoice(null);
  };

  const reset = () => {
    setDeck(SWIPE_CARDS.map((c,i) => ({ ...c, stackIdx: i })));
    setGone([]); setHistory([]);
  };

  const rot   = dragging ? dragX * 0.08 : 0;
  const yesO  = Math.min(1, Math.max(0, dragX / THRESHOLD));
  const noO   = Math.min(1, Math.max(0, -dragX / THRESHOLD));

  return (
    <div style={{ marginBottom:64 }}>
      {/* Section header */}
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:28 }}>
        <div>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
            <div style={{ width:28, height:1.5, background:C.accent, borderRadius:1 }}/>
            <span style={{ fontSize:10, fontWeight:700, color:C.accent,
              letterSpacing:"0.28em", fontFamily:"'Instrument Sans',sans-serif" }}>QUICK PREDICT</span>
            <div style={{ width:28, height:1.5, background:C.accent, borderRadius:1 }}/>
          </div>
          <div style={{ fontSize:28, fontWeight:800, color:"white",
            fontFamily:"'Instrument Sans',sans-serif", letterSpacing:"-0.02em", lineHeight:1.1 }}>
            Swipe to predict.
          </div>
          <div style={{ fontSize:13, color:"rgba(255,255,255,0.4)", marginTop:6,
            fontFamily:"'Instrument Sans',sans-serif" }}>
            ← swipe left for NO · swipe right for YES →
          </div>
        </div>
        {/* Score */}
        <div style={{ display:"flex", gap:10, flexShrink:0 }}>
          {[
            { label:"YES", count: history.filter(h=>h.dir==="yes").length, col:C.accent },
            { label:"NO",  count: history.filter(h=>h.dir==="no").length,  col:"#FF3333" },
          ].map(s => (
            <div key={s.label} style={{ padding:"8px 16px", borderRadius:14, textAlign:"center",
              background:`${s.col}12`, border:`1.5px solid ${s.col}30` }}>
              <div style={{ fontSize:22, fontWeight:900, color:s.col,
                fontFamily:"'Bebas Neue',cursive", lineHeight:1 }}>{s.count}</div>
              <div style={{ fontSize:8.5, color:`${s.col}90`, fontWeight:700,
                fontFamily:"'Instrument Sans',sans-serif", letterSpacing:"0.12em" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:32, alignItems:"start" }}>

        {/* LEFT — card stack */}
        <div style={{ position:"relative" }}>

          {/* Stack depth cards */}
          {deck.slice(1,3).map((c,i) => (
            <div key={c.id} style={{
              position:"absolute", top:0, left:0, right:0,
              transform:`scale(${0.95 - i*0.04}) translateY(${(i+1)*14}px)`,
              borderRadius:24, overflow:"hidden",
              background:"rgba(20,20,20,0.9)",
              border:"1px solid rgba(255,255,255,0.07)",
              height:420,
              zIndex: 2-i,
              transition:"transform 0.4s cubic-bezier(0.16,1,0.3,1)",
            }}/>
          ))}

          {/* Empty state */}
          {!top && (
            <div style={{ height:420, borderRadius:24,
              background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.07)",
              display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:16 }}>
              <div style={{ fontSize:40 }}>🎯</div>
              <div style={{ fontSize:16, fontWeight:700, color:"white",
                fontFamily:"'Instrument Sans',sans-serif" }}>All caught up!</div>
              <div style={{ fontSize:12, color:"rgba(255,255,255,0.4)",
                fontFamily:"'Instrument Sans',sans-serif" }}>{history.length} predictions made</div>
              <button onClick={reset} style={{ marginTop:8, padding:"10px 24px", borderRadius:100,
                background:C.accent, border:"none", color:"#000", fontWeight:800,
                fontSize:12, cursor:"pointer", fontFamily:"'Instrument Sans',sans-serif",
                letterSpacing:"0.08em" }}>DEAL AGAIN</button>
            </div>
          )}

          {/* Active top card */}
          {top && (
            <div
              ref={cardRef}
              onMouseDown={onPointerDown}
              onMouseMove={onPointerMove}
              onMouseUp={onPointerUp}
              onMouseLeave={onPointerUp}
              onTouchStart={onPointerDown}
              onTouchMove={onPointerMove}
              onTouchEnd={onPointerUp}
              style={{
                position:"relative", zIndex:10,
                borderRadius:24, overflow:"hidden",
                cursor: dragging ? "grabbing" : "grab",
                transform:`translateX(${dragX}px) translateY(${dragY*0.3}px) rotate(${rot}deg)`,
                transition: dragging ? "none" : "transform 0.5s cubic-bezier(0.16,1,0.3,1)",
                userSelect:"none",
                height:420,
                background:`linear-gradient(160deg, ${top.col}20 0%, rgba(8,8,8,0.98) 50%)`,
                border:`2px solid ${dragX>40?C.accent:dragX<-40?"#FF3333":top.col+"35"}`,
                boxShadow: dragX>40
                  ? `0 0 60px ${C.accent}50, 0 20px 60px rgba(0,0,0,0.6)`
                  : dragX<-40
                    ? `0 0 60px rgba(255,51,51,0.5), 0 20px 60px rgba(0,0,0,0.6)`
                    : `0 20px 60px rgba(0,0,0,0.5)`,
                transition: dragging ? "none" : "transform 0.5s cubic-bezier(0.16,1,0.3,1), border-color 0.15s, box-shadow 0.15s",
              }}>

              {/* YES overlay */}
              <div style={{ position:"absolute", inset:0, borderRadius:22, zIndex:1,
                background:`linear-gradient(135deg, ${C.accent}30, transparent 60%)`,
                opacity: yesO, pointerEvents:"none",
                display:"flex", alignItems:"flex-start", justifyContent:"flex-start",
                padding:"28px 24px" }}>
                <div style={{ padding:"8px 20px", borderRadius:12,
                  background:C.accent, border:`2px solid ${C.accentL}`,
                  transform:`rotate(-18deg)`,
                  boxShadow:`0 0 30px ${C.accent}80` }}>
                  <span style={{ fontSize:28, fontWeight:900, color:"#000",
                    fontFamily:"'Bebas Neue',cursive", letterSpacing:"0.12em" }}>YES</span>
                </div>
              </div>

              {/* NO overlay */}
              <div style={{ position:"absolute", inset:0, borderRadius:22, zIndex:1,
                background:"linear-gradient(225deg, rgba(255,30,30,0.3), transparent 60%)",
                opacity: noO, pointerEvents:"none",
                display:"flex", alignItems:"flex-start", justifyContent:"flex-end",
                padding:"28px 24px" }}>
                <div style={{ padding:"8px 20px", borderRadius:12,
                  background:"#FF3333", border:"2px solid #FF6666",
                  transform:`rotate(18deg)`,
                  boxShadow:"0 0 30px rgba(255,30,30,0.8)" }}>
                  <span style={{ fontSize:28, fontWeight:900, color:"white",
                    fontFamily:"'Bebas Neue',cursive", letterSpacing:"0.12em" }}>NO</span>
                </div>
              </div>

              {/* Top stripe */}
              <div style={{ height:4,
                background:`linear-gradient(90deg, transparent, ${top.col}, transparent)`,
                position:"relative", zIndex:2 }}/>

              {/* Card content */}
              <div style={{ padding:"20px 24px 24px", position:"relative", zIndex:2, height:"100%",
                boxSizing:"border-box", display:"flex", flexDirection:"column" }}>

                {/* Platform + time row */}
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:18 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:9 }}>
                    <div style={{ width:30, height:30, borderRadius:"50%", overflow:"hidden",
                      border:`2px solid ${top.col}60`,
                      boxShadow:`0 0 14px ${top.col}60` }}>
                      <PlatformBadge platform={top.platform} size={30}/>
                    </div>
                    <span style={{ fontSize:10, color:top.col, fontWeight:800,
                      letterSpacing:"0.14em", fontFamily:"'Instrument Sans',sans-serif" }}>
                      {top.platform.toUpperCase()}
                    </span>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:6, padding:"5px 12px",
                    borderRadius:100,
                    background:"linear-gradient(135deg,rgba(255,30,30,0.2),rgba(255,30,30,0.08))",
                    border:"1.5px solid rgba(255,51,51,0.4)" }}>
                    <div style={{ width:6, height:6, borderRadius:"50%", background:"#FF3333",
                      animation:"ping 1.2s ease-out infinite" }}/>
                    <span style={{ fontSize:10, color:"#FF5555", fontWeight:800,
                      fontFamily:"'Instrument Sans',sans-serif" }}>{top.timeLeft}</span>
                  </div>
                </div>

                {/* Creator */}
                <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:16 }}>
                  <div style={{ width:64, height:64, borderRadius:"50%", overflow:"hidden", flexShrink:0,
                    border:`3px solid ${top.col}`,
                    boxShadow:`0 0 0 4px ${top.col}20, 0 0 32px ${top.col}60` }}>
                    <CreatorAvatar handle={top.creator} size={64}/>
                  </div>
                  <div>
                    <div style={{ fontSize:22, fontWeight:800, color:"white",
                      fontFamily:"'Instrument Sans',sans-serif", letterSpacing:"-0.01em",
                      textShadow:`0 0 24px ${top.col}50` }}>{top.creator}</div>
                    <div style={{ fontSize:11, color:"rgba(255,255,255,0.5)", marginTop:3,
                      fontFamily:"'Instrument Sans',sans-serif" }}>{top.event}</div>
                  </div>
                </div>

                {/* Big progress ring + stat */}
                <div style={{ display:"flex", alignItems:"center", gap:20, marginBottom:18,
                  padding:"14px 16px", borderRadius:16,
                  background:`linear-gradient(135deg,${top.col}14,${top.col}05)`,
                  border:`1.5px solid ${top.col}35` }}>
                  {/* Mini arc */}
                  <svg width={60} height={60} viewBox="0 0 60 60" style={{ flexShrink:0 }}>
                    <circle cx="30" cy="30" r="24" fill="none"
                      stroke="rgba(255,255,255,0.06)" strokeWidth="5"/>
                    <circle cx="30" cy="30" r="24" fill="none"
                      stroke={top.col} strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray={`${top.pct*1.508} 150.8`}
                      strokeDashoffset="37.7"
                      style={{ filter:`drop-shadow(0 0 6px ${top.col}90)` }}/>
                    <text x="30" y="35" textAnchor="middle"
                      fill={top.col} fontSize="13" fontWeight="900"
                      fontFamily="'Bebas Neue',cursive">{top.pct}%</text>
                  </svg>
                  <div>
                    <div style={{ fontSize:28, fontWeight:900, color:top.col,
                      fontFamily:"'Bebas Neue',cursive", lineHeight:1,
                      textShadow:`0 0 24px ${top.col}90` }}>{top.current}</div>
                    <div style={{ fontSize:10, color:"rgba(255,255,255,0.35)", marginTop:3,
                      fontFamily:"'Instrument Sans',sans-serif" }}>of {top.target} target</div>
                  </div>
                </div>

                {/* Odds */}
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginTop:"auto" }}>
                  {[
                    { label:"YES", odds:top.odds.yes, col:C.accent },
                    { label:"NO",  odds:top.odds.no,  col:"#FF3333" },
                  ].map(o => (
                    <div key={o.label} style={{ padding:"10px 8px", borderRadius:12, textAlign:"center",
                      background:`linear-gradient(145deg,${o.col}20,${o.col}08)`,
                      border:`1.5px solid ${o.col}45` }}>
                      <div style={{ fontSize:8.5, color:`${o.col}AA`, fontWeight:700,
                        fontFamily:"'Instrument Sans',sans-serif", letterSpacing:"0.1em",
                        marginBottom:3 }}>{o.label}</div>
                      <div style={{ fontSize:24, fontWeight:900, color:o.col,
                        fontFamily:"'Bebas Neue',cursive", lineHeight:1,
                        textShadow:`0 0 20px ${o.col}90` }}>{o.odds}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Swipe action buttons */}
          {top && (
            <div style={{ display:"flex", justifyContent:"center", gap:20, marginTop:20 }}>
              <button onClick={() => swipe("no")} style={{
                width:56, height:56, borderRadius:"50%", border:"2px solid rgba(255,51,51,0.5)",
                background:"linear-gradient(135deg,rgba(255,30,30,0.2),rgba(255,30,30,0.08))",
                color:"#FF5555", fontSize:22, cursor:"pointer",
                display:"flex", alignItems:"center", justifyContent:"center",
                boxShadow:"0 4px 20px rgba(255,30,30,0.25)",
                transition:"all 0.2s",
              }}
              onMouseEnter={e=>{e.currentTarget.style.transform="scale(1.12)";e.currentTarget.style.boxShadow="0 6px 28px rgba(255,30,30,0.5)";}}
              onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="0 4px 20px rgba(255,30,30,0.25)";}}>
                ✕
              </button>
              <button onClick={() => swipe("yes")} style={{
                width:56, height:56, borderRadius:"50%", border:`2px solid ${C.accent}60`,
                background:`linear-gradient(135deg,${C.accent}25,${C.accent}0A)`,
                color:C.accent, fontSize:22, cursor:"pointer",
                display:"flex", alignItems:"center", justifyContent:"center",
                boxShadow:`0 4px 20px ${C.accent}30`,
                transition:"all 0.2s",
              }}
              onMouseEnter={e=>{e.currentTarget.style.transform="scale(1.12)";e.currentTarget.style.boxShadow=`0 6px 28px ${C.accent}60`;}}
              onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow=`0 4px 20px ${C.accent}30`;}}>
                ✓
              </button>
            </div>
          )}

          {/* Swipe result flash */}
          {showResult && (
            <div style={{ position:"absolute", top:"40%", left:"50%",
              transform:"translate(-50%,-50%)",
              zIndex:20, pointerEvents:"none",
              animation:"fade-up 0.3s ease both",
            }}>
              <div style={{ padding:"14px 32px", borderRadius:16,
                background: showResult.dir==="yes" ? C.accent : "#FF3333",
                boxShadow: `0 0 60px ${showResult.dir==="yes" ? C.accent : "#FF3333"}90`,
                fontSize:36, fontWeight:900, color:"#000",
                fontFamily:"'Bebas Neue',cursive", letterSpacing:"0.12em",
                transform:"rotate(-8deg)",
              }}>
                {showResult.dir==="yes" ? "YES! ✓" : "NO ✕"}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT — prediction log + guide */}
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>

          {/* How to play */}
          <div style={{ padding:"20px", borderRadius:18,
            background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.07)" }}>
            <div style={{ fontSize:10, fontWeight:700, color:"rgba(255,255,255,0.35)",
              letterSpacing:"0.22em", marginBottom:14,
              fontFamily:"'Instrument Sans',sans-serif" }}>HOW IT WORKS</div>
            {[
              { icon:"→", col:C.accent,   text:"Swipe right or tap ✓ to predict YES" },
              { icon:"←", col:"#FF3333",  text:"Swipe left or tap ✕ to predict NO" },
              { icon:"⚡", col:"#F59E0B", text:"Your picks are queued — confirm on Play tab" },
            ].map((h,i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:12, marginBottom: i<2 ? 10 : 0 }}>
                <div style={{ width:30, height:30, borderRadius:9,
                  background:`${h.col}15`, border:`1px solid ${h.col}30`,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontSize:13, flexShrink:0, color:h.col }}>{h.icon}</div>
                <span style={{ fontSize:12, color:"rgba(255,255,255,0.5)",
                  fontFamily:"'Instrument Sans',sans-serif" }}>{h.text}</span>
              </div>
            ))}
          </div>

          {/* Prediction history */}
          <div style={{ padding:"18px", borderRadius:18,
            background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.07)",
            flex:1 }}>
            <div style={{ fontSize:10, fontWeight:700, color:"rgba(255,255,255,0.35)",
              letterSpacing:"0.22em", marginBottom:14,
              fontFamily:"'Instrument Sans',sans-serif" }}>YOUR PICKS</div>
            {history.length === 0 ? (
              <div style={{ textAlign:"center", padding:"30px 0",
                color:"rgba(255,255,255,0.2)", fontSize:13,
                fontFamily:"'Instrument Sans',sans-serif" }}>
                Start swiping to build your queue
              </div>
            ) : (
              <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                {history.slice(0,5).map((h,i) => (
                  <div key={h.id} style={{ display:"flex", alignItems:"center", gap:12,
                    padding:"10px 12px", borderRadius:12,
                    background: h.dir==="yes" ? `${C.accent}0A` : "rgba(255,30,30,0.06)",
                    border:`1px solid ${h.dir==="yes" ? C.accent+"25" : "rgba(255,51,51,0.2)"}`,
                    animation:"fade-up 0.3s ease both",
                  }}>
                    <div style={{ width:32, height:32, borderRadius:"50%", overflow:"hidden", flexShrink:0,
                      border:`1.5px solid ${h.col}60` }}>
                      <CreatorAvatar handle={h.creator} size={32}/>
                    </div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ fontSize:12, fontWeight:700, color:"white",
                        fontFamily:"'Instrument Sans',sans-serif",
                        overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{h.creator}</div>
                      <div style={{ fontSize:10, color:"rgba(255,255,255,0.35)",
                        fontFamily:"'Instrument Sans',sans-serif" }}>{h.event.split(" ").slice(0,4).join(" ")}…</div>
                    </div>
                    <div style={{ flexShrink:0, padding:"3px 10px", borderRadius:8,
                      background: h.dir==="yes" ? `${C.accent}20` : "rgba(255,30,30,0.15)",
                      border:`1px solid ${h.dir==="yes" ? C.accent+"40" : "rgba(255,51,51,0.4)"}`,
                      fontSize:10, fontWeight:800,
                      color: h.dir==="yes" ? C.accent : "#FF5555",
                      fontFamily:"'Instrument Sans',sans-serif" }}>
                      {h.dir==="yes" ? "YES ✓" : "NO ✕"}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {history.length > 0 && (
              <button onClick={() => setTab("play")} style={{
                width:"100%", marginTop:14, padding:"12px",
                background:`linear-gradient(135deg, ${C.accent}, ${C.accentD})`,
                border:"none", borderRadius:12, color:"#000",
                fontSize:12, fontWeight:800, cursor:"pointer",
                fontFamily:"'Instrument Sans',sans-serif", letterSpacing:"0.08em",
                boxShadow:`0 4px 20px ${C.accent}40`,
                transition:"all 0.2s",
              }}>
                CONFIRM {history.length} PREDICTION{history.length>1?"S":""} →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN APP ──────────────────────────────────────────────────────────────────
export default function TheRunPlatform() {
  const winW    = useWindowWidth();
  const isMobile = winW < 768;
  const isTablet = winW < 1024;
  const [tab, setTab] = useState("lobby");
  const [selRun, setSelRun] = useState("hrr");
  const [mounted, setMounted] = useState(false);
  useEffect(()=>{ setTimeout(()=>setMounted(true),80); },[]);

  const [user, setUser] = useState(null);
  const [showSignUp, setShowSignUp] = useState(false);

  const run = RUNS.find(r=>r.id===selRun);
  const TABS = [
    { id:"lobby",       label:"LOBBY",       icon:"Home" },
    { id:"about",       label:"ABOUT",       icon:"Info" },
    { id:"play",        label:"PLAY",        icon:"Play" },
    { id:"markets",     label:"MARKETS",     icon:"BarChart" },
    { id:"leaderboard", label:"LEADERBOARD", icon:"Trophy" },
    { id:"referral",     label:"REFERRAL",     icon:"Star"   },
    ...(user ? [{ id:"dashboard", label:"DASHBOARD", icon:"User" }] : []),
  ];

  return (
    <div style={{
      minHeight:"100vh", background:C.bg,
      fontFamily:"'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif", color:C.text,
      opacity: mounted?1:0, transition:"opacity 0.5s ease",
      position:"relative",
    }}>
      <AnimatedBackground/>
      {!isMobile && <CursorDot/>}
      <FontLoader/>
      <style>{`
        @keyframes ping    { 0%{transform:scale(1);opacity:0.8} 100%{transform:scale(2.5);opacity:0} }
        @keyframes shimmer { 0%{transform:translateX(-100%)} 100%{transform:translateX(100%)} }
        @keyframes float   { 0%,100%{transform:translateY(0px)} 50%{transform:translateY(-10px)} }
        @keyframes spin    { to{transform:rotate(360deg)} }
        @keyframes fade-up { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fade-in { from{opacity:0} to{opacity:1} }
        @keyframes scLeft  { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        @keyframes pulse   { 0%,100%{opacity:0.5;transform:scale(1)} 50%{opacity:1;transform:scale(1.05)} }
        @keyframes glow3d  { 0%,100%{box-shadow:0 0 20px rgba(0,232,123,0.15)} 50%{box-shadow:0 0 40px rgba(0,232,123,0.35)} }
        @keyframes slideIn { from{opacity:0;transform:translateX(-16px)} to{opacity:1;transform:translateX(0)} }
        @keyframes countUp    { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        @keyframes heroReveal  { from{opacity:0;transform:translateY(40px) scale(0.96)} to{opacity:1;transform:none} }
        @keyframes borderFlow  { 0%{background-position:0% 50%} 100%{background-position:200% 50%} }
        @keyframes orbDrift    { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(30px,-20px) scale(1.08)} 66%{transform:translate(-20px,15px) scale(0.94)} }
        .reveal { opacity:0; transform:translateY(28px); transition:opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1); }
        .reveal.visible { opacity:1; transform:none; }
        * { box-sizing:border-box; }
        ::selection { background:#00E87B50; color:#fff; }
        ::-webkit-scrollbar { width:3px; height:3px; }
        ::-webkit-scrollbar-track { background:transparent; }
        ::-webkit-scrollbar-thumb { background:#00E87B; border-radius:2px; }
        button { font-family:inherit; transition:all 0.18s ease; }
        button:active { transform:scale(0.97) !important; }
        @media (pointer: fine) {
          * { cursor:none !important; }
        }
        @media (max-width: 768px) {
          * { cursor:auto !important; }
          ::-webkit-scrollbar { display:none !important; }
          body { overflow-x:hidden; }
        }
        input:focus { outline:none; }
        .card-3d { transform-style:preserve-3d; }
        .tab-active { animation:pulse 2s ease-in-out infinite; }
      `}</style>

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div style={{
        borderBottom:"1px solid rgba(255,255,255,0.06)",
        padding: isMobile ? "0 16px" : "0 24px",
        position:"sticky", top:0, zIndex:100,
        background:"rgba(0,0,0,0.9)", backdropFilter:"blur(24px)",
        WebkitBackdropFilter:"blur(24px)",
      }}>
        <div style={{ maxWidth:1000, margin:"0 auto", display:"flex", alignItems:"center", justifyContent:"space-between", height: isMobile ? 56 : 64 }}>
          {/* Logo */}
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            {isMobile
              ? <TheRunLogoIcon size={28} glow={true}/>
              : <TheRunWordmark size={28} textColor="white"/>
            }
            <div style={{ fontSize:7.5, padding:"2px 7px", borderRadius:3, background:`${C.accent}18`, color:C.accent, border:`1px solid ${C.accent}35`, letterSpacing:"0.12em", fontWeight:800 }}>BETA</div>
          </div>

          {/* Nav — desktop: text+icon, mobile: icon-only bottom bar (rendered below) */}
          {!isMobile && (
            <div style={{ display:"flex", gap:2 }}>
              {TABS.map(t=>(
                <button key={t.id} onClick={()=>setTab(t.id)} style={{
                  padding:"6px 14px", borderRadius:10,
                  background: tab===t.id ? `linear-gradient(135deg, ${C.accent}22, rgba(19,19,19,0.8))` : "transparent",
                  border:`1px solid ${tab===t.id ? C.accent+"50" : "transparent"}`,
                  color: tab===t.id ? C.text : C.muted,
                  fontSize:10, fontWeight:800, cursor:"pointer", letterSpacing:"0.06em",
                  display:"flex", alignItems:"center", gap:5,
                  transition:"all 0.2s",
                }}>
                  <Icon name={t.icon} size={12} color={tab===t.id ? C.accent : C.muted}/> {t.label}
                </button>
              ))}
            </div>
          )}

          {/* Right actions */}
          <div style={{ display:"flex", alignItems:"center", gap:isMobile?8:12 }}>
            {!isMobile && (
              <div style={{ textAlign:"right" }}>
                <div style={{ fontSize:8.5, color:"rgba(255,255,255,0.35)", letterSpacing:"0.08em" }}>Pool Today</div>
                <div style={{ fontSize:14, fontWeight:700, color:C.accent }}>$<Counter value={1847240} dur={2200}/></div>
              </div>
            )}
            {user ? (
              <button onClick={()=>setTab("dashboard")} style={{ display:"flex", alignItems:"center", gap:6, background:"rgba(255,255,255,0.06)", border:`1px solid ${user.color}30`, borderRadius:20, padding:"4px 12px 4px 4px", cursor:"pointer", transition:"all 0.2s" }}
                onMouseEnter={e=>{e.currentTarget.style.background=`${user.color}14`;e.currentTarget.style.borderColor=`${user.color}60`;}}
                onMouseLeave={e=>{e.currentTarget.style.background="rgba(255,255,255,0.06)";e.currentTarget.style.borderColor=`${user.color}30`;}}
              >
                {/* Avatar SVG in nav */}
                <div style={{ width:28, height:28, borderRadius:"50%", overflow:"hidden", flexShrink:0,
                  border:`1.5px solid ${user.color}60`,
                  boxShadow:`0 0 10px ${user.color}40` }}>
                  {(() => {
                    const av = PLAYER_AVATARS.find(a => a.id === user.avatar);
                    return av ? av.svg(28) : (
                      <div style={{ width:28, height:28, borderRadius:"50%", background:`linear-gradient(135deg, ${user.color}, ${user.color}80)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, fontWeight:900, color:"#000" }}>{user.initials}</div>
                    );
                  })()}
                </div>
                {!isMobile && <span style={{ fontSize:11, fontWeight:700, color:C.text }}>{user.name}</span>}
              </button>
            ) : (
              <button onClick={()=>setShowSignUp(true)} style={{
                padding: isMobile ? "8px 16px" : "8px 20px",
                borderRadius:100,
                background:`linear-gradient(135deg, ${C.accent}, ${C.accentD})`,
                border:"none", color:"white", fontSize: isMobile ? 11 : 12, fontWeight:700,
                cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif",
                boxShadow:`0 0 20px ${C.accent}40`,
              }}>{isMobile ? "Join" : "Get Started"}</button>
            )}
          </div>
        </div>
      </div>

      {/* ── Mobile bottom nav ─────────────────────────────────────────────────── */}
      {isMobile && (
        <div style={{ position:"fixed", bottom:0, left:0, right:0, zIndex:200, background:"rgba(0,0,0,0.92)", backdropFilter:"blur(24px)", WebkitBackdropFilter:"blur(24px)", borderTop:"1px solid rgba(255,255,255,0.08)", padding:"8px 0 calc(8px + env(safe-area-inset-bottom))" }}>
          <div style={{ display:"flex", justifyContent:"space-around", alignItems:"center" }}>
            {TABS.filter(t => t.id !== 'dashboard' || user).map(t=>(
              <button key={t.id} onClick={()=>setTab(t.id)} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:4, padding:"6px 12px", background:"none", border:"none", cursor:"pointer", flex:1, transition:"all 0.2s" }}>
                <div style={{ width:36, height:36, borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center", background: tab===t.id ? `${C.accent}20` : "transparent", border: tab===t.id ? `1px solid ${C.accent}40` : "1px solid transparent", transition:"all 0.2s" }}>
                  <Icon name={t.icon} size={18} color={tab===t.id ? C.accent : "rgba(255,255,255,0.35)"}/>
                </div>
                <span style={{ fontSize:8.5, fontWeight:700, color: tab===t.id ? C.accent : "rgba(255,255,255,0.3)", letterSpacing:"0.05em", lineHeight:1 }}>{t.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div style={{ maxWidth:1000, margin:"0 auto", padding: isMobile ? "16px 14px 80px" : "28px 24px 56px", position:"relative", zIndex:1 }}>

        {/* ══ LOBBY ══════════════════════════════════════════════════════════ */}
        {tab==="lobby" && (
          <div style={{ animation:"fade-up 0.45s cubic-bezier(0.16,1,0.3,1) forwards" }}>

            {/* Hero */}
            <div style={{
              padding: isMobile ? "40px 0 48px" : "90px 0 70px",
              borderBottom:`1px solid rgba(255,255,255,0.05)`, marginBottom:56,
              position:"relative", overflow:"visible",
            }}>


              {/* Big gradient mesh blobs — like reference */}
              <div style={{ position:"absolute", top:"-30%", left:"50%", transform:"translateX(-50%)",
                width:900, height:500, pointerEvents:"none", zIndex:0,
                background:"radial-gradient(ellipse 60% 50% at 30% 50%, rgba(0,184,94,0.22) 0%, transparent 70%)",
                animation:"orbDrift 14s ease-in-out infinite",
              }}/>
              <div style={{ position:"absolute", top:"10%", right:"-5%",
                width:400, height:400, borderRadius:"50%", pointerEvents:"none", zIndex:0,
                background:"radial-gradient(circle, rgba(51,255,153,0.10) 0%, transparent 65%)",
                animation:"orbDrift 18s ease-in-out infinite 3s",
              }}/>
              <div style={{ position:"absolute", bottom:"-10%", left:"5%",
                width:320, height:320, borderRadius:"50%", pointerEvents:"none", zIndex:0,
                background:"radial-gradient(circle, rgba(0,232,123,0.08) 0%, transparent 65%)",
                animation:"orbDrift 22s ease-in-out infinite 6s",
              }}/>

              <div style={{ position:"relative", zIndex:1, textAlign:"center" }}>

                {/* Floating logo mark — bottom right of hero, very subtle */}
                <div style={{ position:"absolute", bottom:0, right:0,
                  opacity:0.06, pointerEvents:"none", zIndex:0 }}>
                  <TheRunLogoIcon size={isMobile ? 80 : 140} glow={false}/>
                </div>

              {/* Eyebrow pill */}
                <div style={{
                  display:"inline-flex", alignItems:"center", gap:8, marginBottom:32,
                  padding:"6px 18px", borderRadius:100,
                  background:"rgba(0,232,123,0.08)",
                  border:"1px solid rgba(0,232,123,0.22)",
                  backdropFilter:"blur(10px)",
                  animation:"heroReveal 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
                }}>
                  <div style={{ width:6, height:6, borderRadius:"50%", background:C.accent,
                    boxShadow:`0 0 8px ${C.accent}` }}/>
                  <span style={{ fontSize:10.5, letterSpacing:"0.22em", color:"rgba(255,255,255,0.6)",
                    fontWeight:600, fontFamily:"'Instrument Sans','Plus Jakarta Sans',sans-serif" }}>
                    SOCIAL MEDIA · CREATOR PREDICTIONS · WIN ON EVERY PLATFORM
                  </span>
                </div>

                {/* Headline — magnetic cursor parallax + spotlight */}
                <HeroHeadline isMobile={isMobile}/>

                {/* Wavy underline — like reference yellow line */}
                <svg width={isMobile ? "140" : "200"} height="12" viewBox="0 0 200 12" style={{ display:"block", margin: isMobile ? "0 auto 20px" : "0 auto 28px" }}>
                  <path d="M0,6 C25,0 50,12 75,6 C100,0 125,12 150,6 C175,0 200,12 200,6"
                    fill="none" stroke="#00E87B" strokeWidth="2.5" strokeLinecap="round"
                    style={{ filter:"drop-shadow(0 0 6px #00E87B)" }}>
                    <animate attributeName="d"
                      values="M0,6 C25,0 50,12 75,6 C100,0 125,12 150,6 C175,0 200,12 200,6;
                              M0,6 C25,12 50,0 75,6 C100,12 125,0 150,6 C175,12 200,0 200,6;
                              M0,6 C25,0 50,12 75,6 C100,0 125,12 150,6 C175,0 200,12 200,6"
                      dur="3s" repeatCount="indefinite"/>
                  </path>
                </svg>

                {/* Subline */}
                <div style={{
                  fontSize: isMobile ? 14 : 16, color:"rgba(255,255,255,0.5)",
                  maxWidth:460, margin:"0 auto 48px", lineHeight:1.75,
                  fontFamily:"'Instrument Sans','Plus Jakarta Sans',sans-serif",
                  fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:400,
                  animation:"heroReveal 0.8s cubic-bezier(0.16,1,0.3,1) 0.2s both",
                }}>
                  Predict influencer metrics on every platform —<br/>
                  views, followers, engagement. Cash out any step.
                </div>

                {/* CTA buttons row */}
                <div style={{
                  display:"flex", gap:10, justifyContent:"center", alignItems:"center", flexWrap:"wrap",
                  marginBottom: isMobile ? 40 : 60,
                  animation:"heroReveal 0.8s cubic-bezier(0.16,1,0.3,1) 0.3s both",
                }}>
                  {/* Primary CTA */}
                  <button onClick={()=>setTab("play")} style={{
                    padding:"14px 32px", borderRadius:100,
                    background:`linear-gradient(135deg, ${C.accent}, ${C.accentD})`,
                    border:"none", color:"white", fontSize:13, fontWeight:700,
                    fontFamily:"'Plus Jakarta Sans',sans-serif", letterSpacing:"0.06em",
                    cursor:"pointer",
                    boxShadow:`0 0 0 1px ${C.accent}60, 0 4px 24px ${C.accent}50, 0 0 60px ${C.accent}20`,
                    display:"flex", alignItems:"center", gap:8,
                    transition:"all 0.2s",
                  }}>
                    Start Predicting
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8h10M8 3l5 5-5 5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>

                  {/* Secondary */}
                  <button onClick={()=>setTab("about")} style={{
                    padding:"13px 28px", borderRadius:100,
                    background:"rgba(255,255,255,0.05)",
                    border:"1px solid rgba(255,255,255,0.15)",
                    backdropFilter:"blur(10px)",
                    color:"rgba(255,255,255,0.7)", fontSize:13, fontWeight:600,
                    fontFamily:"'Plus Jakarta Sans',sans-serif", letterSpacing:"0.04em",
                    cursor:"pointer", transition:"all 0.2s",
                  }}>
                    How it works
                  </button>
                </div>

                {/* Stats row — horizontal, minimal, like reference */}
                <div style={{
                  display:"flex", justifyContent:"center", gap:0, flexWrap: isMobile ? "wrap" : "nowrap",
                  animation:"heroReveal 0.8s cubic-bezier(0.16,1,0.3,1) 0.4s both",
                }}>
                  {[
                    { v:"1,240+", l:"Live Predictions" },
                    { v:"64",     l:"Platforms Live"   },
                    { v:"$4.1M",  l:"Verified Volume"  },
                  ].map(({ v, l }, i) => (
                    <div key={l} style={{
                      padding: isMobile ? "12px 16px" : "0 36px",
                      borderLeft: i > 0 && !isMobile ? "1px solid rgba(255,255,255,0.08)" : "none",
                      textAlign:"center",
                    }}>
                      <div style={{
                        fontSize:28, fontWeight:800, color:"white",
                        fontFamily:"'Plus Jakarta Sans',sans-serif", letterSpacing:"-0.02em",
                        lineHeight:1,
                        background: i===1 ? `linear-gradient(135deg, ${C.accent}, ${C.accentL})` : "none",
                        WebkitBackgroundClip: i===1 ? "text" : "unset",
                        WebkitTextFillColor: i===1 ? "transparent" : "white",
                      }}>{v}</div>
                      <div style={{
                        fontSize:11, color:"rgba(255,255,255,0.4)", marginTop:4,
                        fontWeight:500, letterSpacing:"0.06em",
                        fontFamily:"'Plus Jakarta Sans',sans-serif",
                      }}>{l}</div>
                    </div>
                  ))}
                </div>

              </div>
            </div>

            {/* ── PROMOTIONAL BANNERS ──────────────────────────────────────── */}
            <RevealBox delay={0}>
              <PromoBanners setTab={setTab}/>
            </RevealBox>

            {/* Social Platform Banners */}
            <RevealBox delay={60}>
              <SocialBanners setTab={setTab}/>
            </RevealBox>

            {/* ══ TRENDING NOW — editorial card row ══════════════════════ */}
            <RevealBox delay={0} dir="up">
            <div style={{ marginBottom:56 }}>

              {/* Section header */}
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:20 }}>
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <div style={{ width:7, height:7, borderRadius:"50%", background:"#FF3333",
                    boxShadow:"0 0 12px #FF333380", animation:"ping 1.2s ease-out infinite" }}/>
                  <span style={{ fontSize:10, letterSpacing:"0.28em", color:"rgba(255,255,255,0.6)",
                    fontWeight:700, fontFamily:"'Instrument Sans',sans-serif" }}>TRENDING NOW</span>
                </div>
                <div style={{ fontSize:9, color:"rgba(255,255,255,0.25)",
                  fontFamily:"'Instrument Sans',sans-serif" }}>
                  Live data · <span style={{ color:C.accent }}>3 active</span>
                </div>
              </div>

              {/* Cards */}
              <div style={{ display:"grid", gridTemplateColumns: isMobile?"1fr":"repeat(3,1fr)", gap:14 }}>
                {LIVE_EVENTS.map((ev,i)=>(
                  <RevealBox key={ev.id} delay={i*80} dir="up">
                  <TiltCard intensity={6} style={{ borderRadius:20, height:"100%" }}>
                  <div style={{
                    borderRadius:20, overflow:"hidden", position:"relative",
                    background:`linear-gradient(160deg, ${ev.platform_color}18 0%, rgba(8,8,8,0.97) 55%)`,
                    border:`1.5px solid ${ev.platform_color}${ev.live?"45":"22"}`,
                    boxShadow:`0 0 0 0.5px ${ev.platform_color}10, 0 20px 50px rgba(0,0,0,0.5)`,
                    height:"100%", display:"flex", flexDirection:"column",
                    transition:"all 0.3s",
                  }}>
                    {/* Top glow stripe */}
                    <div style={{ height:3,
                      background:`linear-gradient(90deg, transparent, ${ev.platform_color}CC, transparent)`,
                      opacity: ev.live ? 0.9 : 0.4 }}/>

                    <div style={{ padding:"18px 18px 16px", flex:1, display:"flex", flexDirection:"column" }}>
                      {/* Platform + timer row */}
                      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14 }}>
                        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                          <div style={{ width:26, height:26, borderRadius:"50%", overflow:"hidden",
                            border:`1.5px solid ${ev.platform_color}60`,
                            boxShadow:`0 0 12px ${ev.platform_color}50` }}>
                            <PlatformBadge platform={ev.platform} size={26}/>
                          </div>
                          <span style={{ fontSize:9.5, color:ev.platform_color, fontWeight:800,
                            letterSpacing:"0.14em", fontFamily:"'Instrument Sans',sans-serif" }}>
                            {ev.platform.toUpperCase()}
                          </span>
                        </div>
                        {ev.live ? (
                          <div style={{ display:"flex", alignItems:"center", gap:5, padding:"4px 10px",
                            borderRadius:100,
                            background:"linear-gradient(135deg,rgba(255,30,30,0.22),rgba(255,30,30,0.08))",
                            border:"1.5px solid rgba(255,51,51,0.45)",
                            boxShadow:"0 0 12px rgba(255,30,30,0.25)" }}>
                            <div style={{ width:5, height:5, borderRadius:"50%", background:"#FF3333",
                              animation:"ping 1.2s ease-out infinite" }}/>
                            <span style={{ fontSize:9, color:"#FF5555", fontWeight:800,
                              fontFamily:"'Instrument Sans',sans-serif",
                              letterSpacing:"0.1em" }}>{ev.timeLeft}</span>
                          </div>
                        ) : (
                          <div style={{ padding:"4px 10px", borderRadius:100,
                            background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)" }}>
                            <span style={{ fontSize:9, color:"rgba(255,255,255,0.4)",
                              fontFamily:"'Instrument Sans',sans-serif" }}>{ev.kickoff}</span>
                          </div>
                        )}
                      </div>

                      {/* Creator row */}
                      <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
                        <div style={{ position:"relative", flexShrink:0 }}>
                          <div style={{ width:50, height:50, borderRadius:"50%", overflow:"hidden",
                            border:`2.5px solid ${ev.platform_color}`,
                            boxShadow:`0 0 0 3px ${ev.platform_color}20, 0 0 24px ${ev.platform_color}50` }}>
                            <CreatorAvatar handle={ev.creator} size={50}/>
                          </div>
                          <div style={{ position:"absolute", bottom:-1, right:-1, width:18, height:18,
                            borderRadius:"50%", overflow:"hidden", border:"2px solid rgba(0,0,0,0.9)" }}>
                            <PlatformBadge platform={ev.platform} size={18}/>
                          </div>
                        </div>
                        <div>
                          <div style={{ fontSize:15, fontWeight:800, color:"white",
                            fontFamily:"'Instrument Sans',sans-serif",
                            letterSpacing:"-0.01em",
                            textShadow:`0 0 20px ${ev.platform_color}40` }}>{ev.creator}</div>
                          <div style={{ fontSize:10, color:"rgba(255,255,255,0.45)", marginTop:2,
                            fontFamily:"'Instrument Sans',sans-serif" }}>{ev.event}</div>
                        </div>
                      </div>

                      {/* Progress bar */}
                      <div style={{ height:5, background:"rgba(255,255,255,0.06)", borderRadius:3,
                        overflow:"hidden", marginBottom:10 }}>
                        <div style={{ height:"100%", borderRadius:3,
                          background:`linear-gradient(90deg, ${ev.platform_color}, ${ev.platform_color}80)`,
                          width:`${ev.pct}%`,
                          boxShadow:`0 0 10px ${ev.platform_color}80`,
                          position:"relative" }}>
                          {ev.live && <div style={{ position:"absolute", top:0, right:0, bottom:0,
                            width:16, background:"linear-gradient(90deg,transparent,rgba(255,255,255,0.5))",
                            animation:"shimmer 1.8s ease-in-out infinite" }}/>}
                        </div>
                      </div>

                      {/* Numbers + odds row */}
                      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginTop:"auto" }}>
                        <div>
                          <span style={{ fontSize:22, fontWeight:900, color:ev.platform_color,
                            fontFamily:"'Bebas Neue',cursive",
                            textShadow:`0 0 20px ${ev.platform_color}80` }}>{ev.current}</span>
                          <span style={{ fontSize:10, color:"rgba(255,255,255,0.25)",
                            marginLeft:5, fontFamily:"'Instrument Sans',sans-serif" }}>/ {ev.target}</span>
                        </div>
                        <div style={{ display:"flex", gap:6 }}>
                          {/* Quick YES/NO buttons */}
                          {["YES","NO"].map((label,j) => (
                            <div key={label} style={{ padding:"4px 10px", borderRadius:8, cursor:"pointer",
                              background: j===0 ? `${ev.platform_color}18` : "rgba(255,51,51,0.1)",
                              border:`1px solid ${j===0 ? ev.platform_color+"40" : "rgba(255,51,51,0.3)"}`,
                              fontSize:9, fontWeight:800,
                              color: j===0 ? ev.platform_color : "#FF5555",
                              fontFamily:"'Instrument Sans',sans-serif",
                              letterSpacing:"0.08em",
                              transition:"all 0.15s",
                            }}
                            onMouseEnter={e=>{e.currentTarget.style.transform="scale(1.05)";}}
                            onMouseLeave={e=>{e.currentTarget.style.transform="none";}}
                            >{label}</div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  </TiltCard>
                  </RevealBox>
                ))}
              </div>
            </div>
            </RevealBox>

            {/* ══ SWIPE PREDICT ════════════════════════════════════════════ */}
            <RevealBox delay={0} dir="up">
              <SwipePredict setTab={setTab}/>
            </RevealBox>

            {/* ══ CHOOSE YOUR CALL TYPE — redesigned ════════════════════════ */}
            <RevealBox delay={0} dir="up">
            <div style={{ marginBottom:56 }}>
              {/* Header */}
              <div style={{ marginBottom:32 }}>
                <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
                  <div style={{ width:28, height:1.5, background:C.accent, borderRadius:1 }}/>
                  <span style={{ fontSize:10, fontWeight:700, color:C.accent,
                    letterSpacing:"0.28em", fontFamily:"'Instrument Sans',sans-serif" }}>CALL TYPES</span>
                  <div style={{ width:28, height:1.5, background:C.accent, borderRadius:1 }}/>
                </div>
                <div style={{ fontSize: isMobile?22:34, fontWeight:800, color:"white",
                  letterSpacing:"-0.02em", lineHeight:1.05,
                  fontFamily:"'Instrument Sans','Plus Jakarta Sans',sans-serif" }}>
                  Choose your<br/>
                  <span style={{ background:`linear-gradient(90deg, ${C.accent}, ${C.accentL})`,
                    WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
                    backgroundClip:"text" }}>prediction tier.</span>
                </div>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20, alignItems:"stretch" }}>
                {RUNS.map((r, idx) => {
                  const BG_STOPS = [
                    ["#001810","#003020","#006040"],
                    ["#001010","#002020","#004835"],
                    ["#000d0a","#001520","#003330"],
                  ];
                  const stops = BG_STOPS[idx] || BG_STOPS[0];
                  return (
                    <RevealBox key={r.id} delay={idx*100} dir="up" distance={24}>
                      <LaneCard r={r} idx={idx} stops={stops}
                        onClick={()=>{setSelRun(r.id);setTab("play");}}/>
                    </RevealBox>
                  );
                })}
              </div>
            </div>
            </RevealBox>

            {/* ══ PHILOSOPHY — redesigned as stat strip ═════════════════════ */}
            <RevealBox delay={0} dir="up" distance={20}>
            <div style={{ borderRadius:20,
              background:"linear-gradient(135deg, rgba(0,232,123,0.06) 0%, rgba(0,0,0,0) 60%)",
              border:"1px solid rgba(0,232,123,0.12)", padding:28, position:"relative", overflow:"hidden",
              marginBottom:0 }}>
              <div style={{ position:"absolute", bottom:-40, right:-40, pointerEvents:"none",
                opacity:0.04 }}>
                <TheRunLogoIcon size={180} glow={false}/>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
                <TheRunLogoIcon size={16} glow={false}/>
                <span style={{ fontSize:9, color:C.accent, letterSpacing:"0.3em", fontWeight:700,
                  fontFamily:"'Instrument Sans',sans-serif" }}>BUILT DIFFERENT</span>
              </div>
              <div style={{ fontSize: isMobile?18:24, fontWeight:800, color:"white",
                marginBottom:24, letterSpacing:"-0.01em",
                fontFamily:"'Instrument Sans','Plus Jakarta Sans',sans-serif" }}>Built for every player.</div>
              <div style={{ display:"grid", gridTemplateColumns:`repeat(${isMobile?1:3},1fr)`, gap:16 }}>
                {[
                  { group:"Casual fans",  chase:"Viral moments",  icon:"Bolt",   col:"#33FF99", product:"Quick calls on trending creators" },
                  { group:"Analysts",     chase:"Data edge",       icon:"Target", col:C.accent,  product:"Deep metrics, smarter calls" },
                  { group:"Whales",       chase:"Max precision",   icon:"Crown",  col:"#F59E0B", product:"Multi-platform oracles, VIP access" },
                ].map(item=>(
                  <div key={item.group} style={{ display:"flex", gap:12, alignItems:"flex-start",
                    padding:"14px 16px", borderRadius:14,
                    background:`${item.col}08`, border:`1px solid ${item.col}20`,
                    transition:"all 0.22s" }}
                    onMouseEnter={e=>{e.currentTarget.style.background=`${item.col}14`;e.currentTarget.style.borderColor=`${item.col}35`;}}
                    onMouseLeave={e=>{e.currentTarget.style.background=`${item.col}08`;e.currentTarget.style.borderColor=`${item.col}20`;}}>
                    <div style={{ width:38, height:38, borderRadius:11,
                      background:`${item.col}18`, border:`1px solid ${item.col}30`,
                      display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0,
                      boxShadow:`0 0 16px ${item.col}25` }}>
                      <Icon name={item.icon} size={18} color={item.col}/>
                    </div>
                    <div>
                      <div style={{ fontSize:8.5, color:"rgba(255,255,255,0.3)", letterSpacing:"0.18em",
                        marginBottom:5, fontFamily:"'Instrument Sans',sans-serif",
                        fontWeight:700 }}>{item.group.toUpperCase()}</div>
                      <div style={{ fontSize:13, color:"rgba(255,255,255,0.7)", marginBottom:3,
                        fontFamily:"'Instrument Sans',sans-serif" }}>
                        chase{" "}<span style={{ color:item.col, fontWeight:800 }}>{item.chase}</span>
                      </div>
                      <div style={{ fontSize:11, color:"rgba(255,255,255,0.35)",
                        fontFamily:"'Instrument Sans',sans-serif", fontStyle:"italic" }}>{item.product}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            </RevealBox>
          </div>
        )}

        {/* ══ ABOUT ════════════════════════════════════════════════════ */}
        {tab==="about" && (
          <div style={{ animation:"fade-up 0.45s cubic-bezier(0.16,1,0.3,1) forwards" }}>
            <AboutTab setTab={setTab} setSelRun={setSelRun}/>
          </div>
        )}

        {/* ══ PLAY ═══════════════════════════════════════════════════════════ */}
        {tab==="play" && (
          <div style={{ animation:"fade-up 0.45s cubic-bezier(0.16,1,0.3,1) forwards", fontFamily:"'Plus Jakarta Sans','Inter',sans-serif" }}>

            {/* Page header */}
            <div style={{ marginBottom:40 }}>
              <div style={{ fontSize:10, letterSpacing:"0.3em", color:C.accent, fontWeight:700, marginBottom:12, display:"flex", alignItems:"center", gap:10 }}>
                <span style={{ width:20, height:1, background:C.accent, display:"inline-block" }}/>PLACE YOUR CALL
              </div>
              <div style={{ fontSize: isMobile ? 24 : 32, fontWeight:800, color:"white", letterSpacing:"-0.02em", marginBottom:8 }}>
                Choose your <span style={{ background:`linear-gradient(90deg,${C.accent},${C.accentL})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>prediction type.</span>
              </div>
              <div style={{ fontSize:14, color:"rgba(255,255,255,0.4)", fontWeight:400 }}>Pick a tier, simulate, then enter live.</div>
            </div>
            {/* Tier cards — same LaneCard as home, 3 equal cols */}
            <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr" : isTablet ? "repeat(2,1fr)" : "repeat(3,1fr)", gap: isMobile ? 12 : 20, marginBottom:32 }}>
              {RUNS.map((r, idx) => {
                const BG_STOPS = [
                  ["#001810","#003020","#006040"],
                  ["#001010","#002020","#004835"],
                  ["#000d0a","#001520","#003330"],
                ];
                return <LaneCard key={r.id} r={r} idx={idx} stops={BG_STOPS[idx]||BG_STOPS[0]} onClick={()=>setSelRun(r.id)}/>;
              })}
            </div>

            {/* Selected tier indicator */}
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:20, flexWrap:"wrap" }}>
              <div style={{ fontSize:9, color:"rgba(255,255,255,0.35)", letterSpacing:"0.2em" }}>SELECTED</div>
              <div style={{ display:"flex", alignItems:"center", gap:8, padding:"5px 14px", borderRadius:100, background:`${run.color}15`, border:`1px solid ${run.color}35` }}>
                <Icon name={run.icon} size={12} color={run.color}/>
                <span style={{ fontSize:11, fontWeight:700, color:run.color, letterSpacing:"0.06em" }}>{run.label}</span>
              </div>
              <div style={{ fontSize:9, color:"rgba(255,255,255,0.2)", letterSpacing:"0.1em" }}>{run.mult} range · {run.steps} steps · {run.dur}</div>
            </div>

            {/* Info cards row — hidden on mobile */}
            {!isMobile && (
              <div style={{ display:"flex", gap:14, marginBottom:28 }}>
                {[
                  { label:"Step Chain", sub:"Multiplies on each step", icon:"TrendUp", illu:<IlluStepLadder color={run.color} steps={run.steps} activeStep={1} size={130}/> },
                  { label:"Shared Pool", sub:"All tiers contribute",   icon:"Globe",   illu:<IlluPool color={run.color} size={80}/> },
                  { label:"Max Payout",  sub:run.mult+" multiplier",   icon:"Crown",   illu:<IlluMultiplier color={run.color} value={run.mult.split("–")[1]||run.mult.split("x")[1]+"x"} size={100}/> },
                ].map((c, i) => (
                  <TiltCard key={c.label} intensity={7} style={{ flex:1, borderRadius:18 }}>
                    <div style={{ background:`linear-gradient(145deg, ${run.color}10, rgba(10,10,10,0.95))`, backdropFilter:"blur(16px)", border:`1px solid ${run.color}22`, borderRadius:18, padding:"20px 16px", display:"flex", flexDirection:"column", alignItems:"center", gap:8, position:"relative", overflow:"hidden" }}>
                      <div style={{ position:"absolute", top:0, left:0, right:0, height:1, background:`linear-gradient(90deg, transparent, ${run.color}50, transparent)` }}/>
                      <div style={{ fontSize:8.5, color:`${run.color}CC`, letterSpacing:"0.2em", fontWeight:700 }}>{c.label.toUpperCase()}</div>
                      <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center" }}>{c.illu}</div>
                      <div style={{ fontSize:10, color:"rgba(255,255,255,0.35)", textAlign:"center" }}>{c.sub}</div>
                    </div>
                  </TiltCard>
                ))}
              </div>
            )}
            <RevealBox delay={60} dir="up">
            {/* Simulator */}
            <TiltCard intensity={3} glare style={{ borderRadius:22 }}>
              <div style={{
                background:`linear-gradient(145deg, ${run.color}12, rgba(8,8,8,0.98))`,
                backdropFilter:"blur(24px)",
                border:`1px solid ${run.color}35`,
                borderRadius:22, padding: isMobile ? 18 : 28,
                boxShadow:`0 0 60px ${run.color}12, 0 40px 80px rgba(0,0,0,0.6), inset 0 1px 0 ${run.color}25`,
                position:"relative", overflow:"hidden",
              }}>
                <div style={{ position:"absolute", top:-24, right:-24, opacity:0.04 }}><Icon name={run.icon} size={120} color={run.color}/></div>

                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
                  <div>
                    <div style={{ fontSize:9, color:`${run.color}CC`, letterSpacing:"0.2em", fontWeight:700, marginBottom:4 }}>{run.tag} · INTERACTIVE DEMO</div>
                    <div style={{ fontSize:22, fontFamily:"'Bebas Neue',cursive", letterSpacing:"0.05em", display:"flex", alignItems:"center", gap:8, color:"white" }}>
                      <Icon name={run.icon} size={20} color={run.color}/>{run.label}
                    </div>
                  </div>
                  <div style={{ padding:"6px 14px", borderRadius:100, background:`${run.color}15`, border:`1px solid ${run.color}35`, fontSize:9, color:run.color, fontWeight:700, letterSpacing:"0.12em", display:"flex", alignItems:"center", gap:6 }}>
                    <span style={{ width:5, height:5, borderRadius:"50%", background:run.color, display:"inline-block", animation:"ping 1.5s ease-out infinite" }}/>
                    SIMULATED
                  </div>
                </div>
                <Simulator key={selRun} run={run}/>
              </div>
            </TiltCard>
            </RevealBox>
          </div>
        )}


        {/* ══ MARKETS ════════════════════════════════════════════════════════ */}
        {tab==="markets" && (
          <div style={{ animation:"fade-up 0.45s cubic-bezier(0.16,1,0.3,1) forwards", fontFamily:"'Plus Jakarta Sans','Inter',sans-serif" }}>
            {/* Header */}
            <div style={{ marginBottom:48 }}>
              <div style={{ fontSize:10, letterSpacing:"0.3em", color:C.accent, fontWeight:700, marginBottom:12, display:"flex", alignItems:"center", gap:10 }}>
                <span style={{ width:20, height:1, background:C.accent, display:"inline-block" }}/>PREDICTION MARKETS
              </div>
              <div style={{ fontSize: isMobile ? 24 : 32, fontWeight:800, color:"white", letterSpacing:"-0.02em", marginBottom:8 }}>
                Four market types.<br/>
                <span style={{ background:`linear-gradient(90deg,${C.accent},${C.accentL})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Emotionally efficient.</span>
              </div>
              <div style={{ fontSize:14, color:"rgba(255,255,255,0.4)", fontWeight:400, maxWidth:480, lineHeight:1.7 }}>
                Built around creator metric patterns that resolve cleanly. No ambiguity, no manual intervention.
              </div>
            </div>
            {/* Market type cards — vivid colors */}
            <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(2,1fr)", gap: isMobile ? 12 : 16, marginBottom: isMobile ? 32 : 48 }}>
              {MARKETS.map((m, i) => (
                <RevealBox key={m.id} delay={i*90} dir="scale">
                <TiltCard intensity={8} style={{ borderRadius:22 }}>
                  <div style={{
                    borderRadius:22, padding: isMobile ? "22px 18px" : "30px 26px",
                    background:`linear-gradient(145deg, ${m.g1}28 0%, ${m.g2}18 40%, rgba(8,8,8,0.97) 100%)`,
                    backdropFilter:"blur(20px)",
                    border:`1px solid ${m.color}40`,
                    boxShadow:`0 0 0 0.5px ${m.color}20, 0 20px 50px rgba(0,0,0,0.5), 0 0 40px ${m.color}10, inset 0 1px 0 ${m.color}30`,
                    position:"relative", overflow:"hidden",
                    animation:`fade-up 0.55s cubic-bezier(0.16,1,0.3,1) ${i*90}ms both`,
                  }}>
                    {/* Bold top stripe */}
                    <div style={{ position:"absolute", top:0, left:0, right:0, height:3, borderRadius:"22px 22px 0 0", background:`linear-gradient(90deg, ${m.g1}, ${m.g2}80, transparent)` }}/>

                    {/* Large ghost icon */}
                    <div style={{ position:"absolute", bottom:-24, right:-20, opacity:0.08 }}>
                      <Icon name={m.icon} size={100} color={m.color}/>
                    </div>

                    {/* Radial glow */}
                    <div style={{ position:"absolute", top:-40, left:-40, width:180, height:180, borderRadius:"50%", background:`radial-gradient(circle, ${m.color}14, transparent 70%)`, pointerEvents:"none" }}/>

                    {/* Header row */}
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:24 }}>
                      {/* Icon box — bright solid color */}
                      <div style={{
                        width:48, height:48, borderRadius:14,
                        background:`linear-gradient(135deg, ${m.g1}, ${m.g2})`,
                        boxShadow:`0 4px 20px ${m.color}50`,
                        display:"flex", alignItems:"center", justifyContent:"center",
                      }}>
                        <Icon name={m.icon} size={24} color="white"/>
                      </div>
                      {/* Type badge */}
                      <div style={{
                        padding:"5px 14px", borderRadius:100,
                        background:`${m.color}15`,
                        border:`1px solid ${m.color}35`,
                        fontSize:9.5, color:m.color, fontWeight:800, letterSpacing:"0.1em",
                      }}>TYPE {m.id}</div>
                    </div>

                    {/* Title */}
                    <div style={{ fontSize:22, fontWeight:800, color:"white", marginBottom:8, letterSpacing:"-0.02em", fontFamily:"'Plus Jakarta Sans',sans-serif" }}>{m.label}</div>

                    {/* Desc */}
                    <div style={{ fontSize:12.5, color:"rgba(255,255,255,0.38)", marginBottom:24, fontStyle:"italic", lineHeight:1.65 }}>"{m.desc}"</div>

                    {/* Activity bar */}
                    <div style={{ marginBottom:14 }}>
                      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                        <span style={{ fontSize:9, color:"rgba(255,255,255,0.25)", letterSpacing:"0.15em", fontWeight:600 }}>ACTIVITY</span>
                        <span style={{ fontSize:13, fontWeight:800, color:m.color, fontFamily:"'Bebas Neue',cursive" }}>{m.pct}%</span>
                      </div>
                      <div style={{ height:5, background:"rgba(255,255,255,0.06)", borderRadius:3, overflow:"hidden" }}>
                        <div style={{
                          height:"100%", borderRadius:3,
                          background:`linear-gradient(90deg, ${m.g1}, ${m.g2})`,
                          width:`${m.pct}%`,
                          boxShadow:`0 0 12px ${m.color}80`,
                        }}/>
                      </div>
                    </div>

                    {/* Feel tag */}
                    <div style={{ display:"flex", alignItems:"center", gap:7, padding:"7px 12px", borderRadius:100, background:`${m.color}10`, border:`1px solid ${m.color}22`, width:"fit-content" }}>
                      <Icon name="TrendUp" size={11} color={m.color}/>
                      <span style={{ fontSize:11, color:m.color, fontWeight:700 }}>{m.feel}</span>
                    </div>
                  </div>
                </TiltCard>
                </RevealBox>
              ))}
            </div>
            {/* Tier × Market matrix — vibrant */}
            <RevealBox delay={0} dir="up">
            <div style={{ marginBottom:40 }}>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:20 }}>
                <span style={{ fontSize:9.5, letterSpacing:"0.25em",
                  color:"rgba(255,255,255,0.4)", fontWeight:700 }}>CALL TYPE → MARKET MAPPING</span>
              </div>

              <div style={{ borderRadius:20, overflow:"hidden",
                border:"1px solid rgba(255,255,255,0.10)",
                background:"rgba(8,8,8,0.95)",
                overflowX: isMobile ? "auto" : "visible",
                boxShadow:"0 20px 60px rgba(0,0,0,0.5)" }}>

                {/* Header row */}
                <div style={{ display:"flex", alignItems:"center",
                  padding:"18px 24px", gap:0,
                  background:"rgba(255,255,255,0.03)",
                  borderBottom:"1px solid rgba(255,255,255,0.07)" }}>
                  <div style={{ flex:1, fontSize:9, color:"rgba(255,255,255,0.3)",
                    letterSpacing:"0.2em", fontWeight:700 }}>CALL TYPE</div>
                  <div style={{ display:"flex", gap:10 }}>
                    {MARKETS.map(m => (
                      <div key={m.id} style={{ width:80, textAlign:"center" }}>
                        {/* Colored icon box */}
                        <div style={{ width:40, height:40, borderRadius:12, margin:"0 auto 6px",
                          background:`linear-gradient(145deg, ${m.color}30, ${m.color}12)`,
                          border:`1.5px solid ${m.color}50`,
                          display:"flex", alignItems:"center", justifyContent:"center",
                          boxShadow:`0 4px 16px ${m.color}20` }}>
                          <Icon name={m.icon} size={18} color={m.color}/>
                        </div>
                        <div style={{ fontSize:8.5, color:m.color, letterSpacing:"0.06em",
                          fontWeight:700 }}>{m.label.split(" ")[0]}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Run rows */}
                {RUNS.map((r, i) => (
                  <div key={r.id} style={{
                    display:"flex", alignItems:"center",
                    padding:"20px 24px", gap:0,
                    borderBottom: i<2 ? "1px solid rgba(255,255,255,0.05)" : "none",
                    background: `linear-gradient(90deg, ${r.color}06 0%, transparent 40%)`,
                    transition:"background 0.2s",
                    position:"relative",
                  }}
                  onMouseEnter={e=>e.currentTarget.style.background=`linear-gradient(90deg, ${r.color}14 0%, transparent 60%)`}
                  onMouseLeave={e=>e.currentTarget.style.background=`linear-gradient(90deg, ${r.color}06 0%, transparent 40%)`}>

                    {/* Left accent bar */}
                    <div style={{ position:"absolute", left:0, top:0, bottom:0, width:3,
                      background:`linear-gradient(180deg, ${r.color}, ${r.color}40)`,
                      borderRadius:"4px 0 0 4px" }}/>

                    {/* Run label */}
                    <div style={{ flex:1, display:"flex", alignItems:"center", gap:12 }}>
                      <div style={{ width:40, height:40, borderRadius:12,
                        background:`linear-gradient(145deg, ${r.color}30, ${r.color}12)`,
                        border:`1.5px solid ${r.color}50`,
                        display:"flex", alignItems:"center", justifyContent:"center",
                        boxShadow:`0 4px 16px ${r.color}20` }}>
                        <Icon name={r.icon} size={18} color={r.color}/>
                      </div>
                      <div>
                        <div style={{ fontSize:15, fontWeight:800, color:"white",
                          fontFamily:"'Bebas Neue',cursive", letterSpacing:"0.05em" }}>{r.label}</div>
                        <div style={{ fontSize:10, color:r.color, fontWeight:700,
                          marginTop:2 }}>{r.mult}</div>
                      </div>
                    </div>

                    {/* Market cells */}
                    <div style={{ display:"flex", gap:10 }}>
                      {MARKETS.map(m => {
                        const has = r.markets.includes(m.label);
                        return (
                          <div key={m.id} style={{
                            width:80, height:46, borderRadius:12,
                            background: has
                              ? `linear-gradient(145deg, ${m.color}30, ${m.color}14)`
                              : "rgba(255,255,255,0.025)",
                            border:`1.5px solid ${has ? m.color+"60" : "rgba(255,255,255,0.07)"}`,
                            display:"flex", flexDirection:"column",
                            alignItems:"center", justifyContent:"center", gap:3,
                            transition:"all 0.2s",
                            boxShadow: has ? `0 4px 16px ${m.color}20` : "none",
                          }}>
                            {has ? (
                              <>
                                <Icon name={m.icon} size={15} color={m.color}/>
                                <div style={{ fontSize:7.5, color:m.color,
                                  fontWeight:700, letterSpacing:"0.06em" }}>✓</div>
                              </>
                            ) : (
                              <span style={{ color:"rgba(255,255,255,0.1)", fontSize:14,
                                lineHeight:1 }}>—</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            </RevealBox>
            <RevealBox delay={60} dir="up">
            {/* What we avoid — clean */}
            <div style={{ borderRadius:18, padding:"24px 26px", background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.06)" }}>
              <div style={{ fontSize:9.5, letterSpacing:"0.25em", color:"rgba(255,255,255,0.35)", fontWeight:600, marginBottom:16 }}>WHAT WE DON'T DO</div>
              <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
                {["Lifetime totals","Static bio clicks","Old reposts","Algorithm bets"].map(item => (
                  <div key={item} style={{ padding:"7px 14px", borderRadius:100, background:"rgba(255,51,51,0.06)", border:"1px solid rgba(255,51,51,0.15)", fontSize:11, color:"rgba(255,255,255,0.4)", display:"flex", alignItems:"center", gap:7 }}>
                    <span style={{ color:"#FF3333", fontSize:9 }}>✕</span>{item}
                  </div>
                ))}
              </div>
            </div>
            </RevealBox>
          </div>
        )}


        {/* ══ REFERRAL ══════════════════════════════════════════════════════ */}
        {tab==="referral" && (
          <ReferralPage user={user} setTab={setTab} setShowSignUp={setShowSignUp}/>
        )}

        {/* ══ LEADERBOARD ════════════════════════════════════════════════════ */}
        {tab==="leaderboard" && (
          <div style={{ animation:"fade-up 0.4s ease forwards", fontFamily:"'Plus Jakarta Sans',sans-serif" }}>

            {/* Header */}
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:32 }}>
              <div>
                <div style={{ fontSize:10, letterSpacing:"0.3em", color:C.accent, fontWeight:700, marginBottom:8,
                  display:"flex", alignItems:"center", gap:8 }}>
                  <div style={{ width:6, height:6, borderRadius:"50%", background:C.accent, animation:"ping 1.5s ease-out infinite" }}/>
                  LIVE RANKINGS
                </div>
                <div style={{ fontSize: isMobile ? 26 : 36, fontWeight:900, color:"white", letterSpacing:"-0.02em",
                  fontFamily:"'Bebas Neue',cursive" }}>ORACLE LEADERBOARD</div>
                <div style={{ fontSize:12, color:"rgba(255,255,255,0.35)", marginTop:4 }}>
                  Ranked by 30-day verified volume · Updates every hour
                </div>
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:8, alignItems:"flex-end" }}>
                <div style={{ padding:"6px 16px", borderRadius:100,
                  background:`${C.accent}12`, border:`1px solid ${C.accent}30`,
                  fontSize:10, color:C.accent, fontWeight:700, letterSpacing:"0.15em",
                  display:"flex", alignItems:"center", gap:6 }}>
                  <div style={{ width:5, height:5, borderRadius:"50%", background:C.accent,
                    animation:"ping 1.5s ease-out infinite" }}/>
                  SEASON 3
                </div>
                {!isMobile && <div style={{ fontSize:10, color:"rgba(255,255,255,0.25)", textAlign:"right" }}>
                  Prize pool: <span style={{ color:C.accent, fontWeight:700 }}>$50,000</span>
                </div>}
              </div>
            </div>

            {/* Gamified podium */}
            <RevealBox delay={0} dir="up">
            <div style={{
              borderRadius:24, padding: isMobile ? "20px 16px 0" : "32px 32px 0",
              background:`linear-gradient(180deg, rgba(0,232,123,0.06) 0%, rgba(0,0,0,0) 100%)`,
              border:"1px solid rgba(0,232,123,0.12)", marginBottom:24,
              position:"relative", overflow:"hidden",
            }}>
              {/* Background glow */}
              <div style={{ position:"absolute", bottom:0, left:"50%", transform:"translateX(-50%)",
                width:500, height:200, pointerEvents:"none",
                background:"radial-gradient(ellipse, rgba(0,232,123,0.08) 0%, transparent 70%)" }}/>

              <div style={{ display:"flex", justifyContent:"center", alignItems:"flex-end",
                gap: isMobile ? 8 : 20, paddingBottom:0, position:"relative", zIndex:1 }}>
                {[1, 0, 2].map((bi, xi) => {
                  const p    = BOARD[bi];
                  const av   = PLAYER_AVATARS.find(a => a.id === p.avatar) || PLAYER_AVATARS[0];
                  const ht   = [110, 140, 85][xi];
                  const lbl  = ["🥈","🥇","🥉"][xi];
                  const col  = p.accent;
                  const W    = isMobile ? 90 : 120;
                  return (
                    <div key={bi} style={{ display:"flex", flexDirection:"column",
                      alignItems:"center", width:W }}>
                      {/* Crown for #1 */}
                      {xi===1 && (
                        <div style={{ fontSize:22, marginBottom:6, filter:`drop-shadow(0 0 8px ${col})` }}>👑</div>
                      )}
                      {/* Avatar bubble */}
                      <div style={{ position:"relative", marginBottom:8 }}>
                        <div style={{
                          width: isMobile ? 56 : 72, height: isMobile ? 56 : 72,
                          borderRadius:"50%", overflow:"hidden",
                          border:`2.5px solid ${col}`,
                          boxShadow:`0 0 0 4px ${col}20, 0 0 24px ${col}50`,
                        }}>
                          {av.svg(isMobile ? 56 : 72)}
                        </div>
                        {/* Rank badge */}
                        <div style={{
                          position:"absolute", bottom:-4, left:"50%", transform:"translateX(-50%)",
                          padding:"2px 10px", borderRadius:100, whiteSpace:"nowrap",
                          background:col, fontSize:9, fontWeight:800, color:"#000",
                          letterSpacing:"0.1em",
                        }}>#{p.rank}</div>
                      </div>
                      {/* Name */}
                      <div style={{ fontSize: isMobile ? 10 : 12, fontWeight:800, color:"white",
                        marginBottom:2, textAlign:"center" }}>{p.name}</div>
                      <div style={{ fontSize: isMobile ? 9 : 10, color:col, fontWeight:700,
                        fontFamily:"'Bebas Neue',cursive", marginBottom:8 }}>{p.vol}</div>
                      {/* Podium block */}
                      <div style={{
                        width:"100%", height:ht, borderRadius:"10px 10px 0 0",
                        background:`linear-gradient(180deg, ${col}35 0%, ${col}12 100%)`,
                        border:`1px solid ${col}50`, borderBottom:"none",
                        display:"flex", flexDirection:"column",
                        alignItems:"center", justifyContent:"flex-start", paddingTop:10,
                        position:"relative", overflow:"hidden",
                      }}>
                        {/* Podium number */}
                        <div style={{ fontSize:32, fontWeight:900, color:`${col}60`,
                          fontFamily:"'Bebas Neue',cursive", lineHeight:1 }}>{lbl}</div>
                        {/* Shimmer line */}
                        <div style={{ position:"absolute", top:0, left:0, right:0, height:1,
                          background:`linear-gradient(90deg, transparent, ${col}, transparent)` }}/>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            </RevealBox>

            {/* Live stats bar */}
            <RevealBox delay={60} dir="up">
            <div style={{ display:"grid", gridTemplateColumns: isMobile ? "repeat(2,1fr)" : "repeat(4,1fr)",
              gap:10, marginBottom:20 }}>
              {[
                { label:"Active Oracles", value:"1,247", icon:"Trophy",   col:C.accent },
                { label:"Total Volume",   value:"$4.1M",  icon:"TrendUp", col:"#F59E0B" },
                { label:"Avg Win Rate",   value:"74%",    icon:"Target",  col:"#A855F7" },
                { label:"Top Streak",     value:"14",     icon:"Bolt",    col:"#FF6B35" },
              ].map(s => (
                <div key={s.label} style={{ padding:"14px 16px", borderRadius:14,
                  background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.06)",
                  display:"flex", alignItems:"center", gap:10 }}>
                  <div style={{ width:32, height:32, borderRadius:10,
                    background:`${s.col}15`, border:`1px solid ${s.col}25`,
                    display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    <Icon name={s.icon} size={15} color={s.col}/>
                  </div>
                  <div>
                    <div style={{ fontSize:16, fontWeight:900, color:"white",
                      fontFamily:"'Bebas Neue',cursive", lineHeight:1 }}>{s.value}</div>
                    <div style={{ fontSize:9, color:"rgba(255,255,255,0.35)",
                      marginTop:2, fontWeight:500 }}>{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
            </RevealBox>

            {/* Rows header */}
            <div style={{ display:"flex", alignItems:"center", padding:"8px 20px",
              marginBottom:8, borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
              <div style={{ width:40, fontSize:8, color:"rgba(255,255,255,0.2)",
                letterSpacing:"0.2em", fontWeight:700 }}>RANK</div>
              <div style={{ width:62, fontSize:8, color:"rgba(255,255,255,0.2)",
                letterSpacing:"0.2em", fontWeight:700, marginLeft:14 }}>PLAYER</div>
              <div style={{ flex:1 }}/>
              <div style={{ fontSize:8, color:"rgba(255,255,255,0.2)",
                letterSpacing:"0.2em", fontWeight:700 }}>VOLUME</div>
            </div>

            {/* Ranked rows */}
            <div style={{ display:"flex", flexDirection:"column", gap:6, marginBottom:28 }}>
              {BOARD.map((p,i) => (
                <RevealBox key={p.rank} delay={i*55} dir="left" distance={20}>
                  <LeaderRow p={p} i={i} delay={0}/>
                </RevealBox>
              ))}
            </div>

            {/* Footer features */}
            <RevealBox delay={80} dir="up">
            <div style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.06)",
              borderRadius:18, padding:24 }}>
              <div style={{ fontSize:9, letterSpacing:"0.25em", color:"rgba(255,255,255,0.3)",
                fontWeight:700, marginBottom:16 }}>WHY TOP PLAYERS CHOOSE THE RUN</div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(170px,1fr))", gap:8 }}>
                {[
                  { t:"No creator cap", d:"All platforms, all creators" },
                  { t:"Algo-resolved", d:"Zero manual intervention" },
                  { t:"Step cash-out", d:"Exit any step, keep winnings" },
                  { t:"Oracle status", d:"Earn recognition + rewards" },
                  { t:"24h–30d windows", d:"Trade your time preference" },
                  { t:"Shared pool", d:"No house edge, ever" },
                ].map((f,i) => (
                  <div key={i} style={{ padding:"12px 14px", borderRadius:12,
                    background:C.bg, border:`1px solid rgba(255,255,255,0.06)`,
                    transition:"all 0.2s", cursor:"default" }}
                    onMouseEnter={e=>{e.currentTarget.style.borderColor=`${C.accent}40`;e.currentTarget.style.background=`${C.accent}06`;}}
                    onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.06)";e.currentTarget.style.background=C.bg;}}
                  >
                    <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4 }}>
                      <div style={{ width:5, height:5, borderRadius:"50%", background:C.accent, flexShrink:0,
                        boxShadow:`0 0 6px ${C.accent}` }}/>
                      <span style={{ fontSize:12, color:"white", fontWeight:700 }}>{f.t}</span>
                    </div>
                    <div style={{ fontSize:10, color:"rgba(255,255,255,0.35)", paddingLeft:13 }}>{f.d}</div>
                  </div>
                ))}
              </div>
            </div>
            </RevealBox>
          </div>
        )}

        {/* ══ DASHBOARD ══════════════════════════════════════════════════════ */}
        {tab==="dashboard" && user && (
          <PlayerDashboard user={user} setTab={setTab} setSelRun={setSelRun}/>
        )}

      </div>

      {/* Sign-up modal */}
      {showSignUp && (
        <SignUpModal onClose={()=>setShowSignUp(false)} onSignUp={(u)=>{ setUser(u); setShowSignUp(false); setTab("dashboard"); }}/>
      )}
    </div>
  );
}// ─── Simulator ─────────────────────────────────────────────────────────────────
function Simulator({ run }) {
  const [step,       setStep      ] = useState(0);
  // phase: pick | countdown | resolving | result | cashout | complete | gameover
  const [phase,      setPhase     ] = useState("pick");
  const [picked,     setPicked    ] = useState(null);   // "yes" | "no"
  const [timer,      setTimer     ] = useState(0);
  const [resolving,  setResolving ] = useState(false);
  const [outcome,    setOutcome   ] = useState(null);   // "win" | "loss"
  const [mult,       setMult      ] = useState(1);
  const [history,    setHistory   ] = useState([]);
  const [odds,       setOdds      ] = useState({ yes:1.72, no:2.14 });  // init from QUESTIONS[0]
  const [flash,      setFlash     ] = useState(null);
  const [scanLine,   setScanLine  ] = useState(0);
  const [tick,       setTick      ] = useState(0);
  const [shake,      setShake     ] = useState(false);
  const [hovPick,    setHovPick   ] = useState(null);

  const mults    = [1.8, 2.4, 3.5, 5.0, 8.0];
  const stakes   = run.id==="hrr" ? 1000 : run.id==="skill" ? 50 : 10;
  const maxTimer = run.id==="hrr" ? 15 : run.id==="skill" ? 12 : 10;
  const payout   = stakes * mult;
  const potential= stakes * mults[step];

  const QUESTIONS = [
    { q:"Will @mrbeast hit 50M views in the next 24h?",               yesOdds:1.72, noOdds:2.14, yesWinChance:0.65 },
    { q:"Will @charlidamelio gain 500K TikTok followers by Sunday?",   yesOdds:1.55, noOdds:2.40, yesWinChance:0.58 },
    { q:"Will this reel exceed 10% engagement rate?",                  yesOdds:2.10, noOdds:1.85, yesWinChance:0.42 },
    { q:"Will the post go cross-platform viral (2+ networks)?",        yesOdds:2.80, noOdds:1.45, yesWinChance:0.32 },
    { q:"Will this creator hit their milestone before month end?",     yesOdds:1.90, noOdds:2.00, yesWinChance:0.50 },
  ];
  const MARKETS = ["VIEW COUNT","FOLLOWER GROWTH","ENGAGEMENT RATE","CROSS-PLATFORM","MILESTONE"];
  const q = QUESTIONS[step % QUESTIONS.length];

  // Use refs to avoid stale closure in timer callbacks
  const pickedRef = useRef(null);
  const qRef      = useRef(q);
  const stepRef   = useRef(step);
  const multsRef  = useRef(mults);

  useEffect(() => { pickedRef.current = picked; },  [picked]);
  useEffect(() => { qRef.current      = q;      },  [step]);
  useEffect(() => { stepRef.current   = step;   },  [step]);

  // Global tick for animations
  useEffect(() => {
    const iv = setInterval(() => setTick(t => t+1), 50);
    return () => clearInterval(iv);
  }, []);

  // Scan line animation during countdown
  useEffect(() => {
    if (phase !== "countdown") return;
    const iv = setInterval(() => setScanLine(s => (s + 2) % 100), 30);
    return () => clearInterval(iv);
  }, [phase]);

  // Odds drift during countdown
  useEffect(() => {
    if (phase !== "countdown") return;
    const iv = setInterval(() => {
      setOdds(o => ({
        yes: Math.max(1.1, Math.min(4.9, o.yes + (Math.random()-.5)*.1)),
        no:  Math.max(1.1, Math.min(4.9, o.no  + (Math.random()-.5)*.1)),
      }));
    }, 800);
    return () => clearInterval(iv);
  }, [phase]);

  // Countdown timer — uses refs to avoid stale closures
  useEffect(() => {
    if (phase !== "countdown") return;
    setTimer(maxTimer);
    const iv = setInterval(() => {
      setTimer(t => {
        if (t <= 1) {
          clearInterval(iv);
          // Read fresh values from refs
          const curPicked = pickedRef.current;
          const curQ      = qRef.current;
          const curStep   = stepRef.current;
          const curMults  = multsRef.current;
          // Resolve inline to avoid stale closure
          setPhase("resolving");
          setTimeout(() => {
            const won = curPicked === "yes"
              ? Math.random() < curQ.yesWinChance
              : Math.random() > curQ.yesWinChance;
            setOutcome(won ? "win" : "loss");
            setFlash(won ? "win" : "loss");
            setShake(!won);
            if (won) setMult(curMults[curStep]);
            setHistory(h => [...h, { step:curStep+1, won, mult:curMults[curStep] }]);
            setPhase("result");
            setTimeout(() => { setFlash(null); setShake(false); }, 800);
          }, 2500);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(iv);
  }, [phase]);

  const handlePick = (choice) => {
    setPicked(choice);
    pickedRef.current = choice;   // sync ref immediately
    setOdds({ yes: q.yesOdds, no: q.noOdds });
    setTimeout(() => setPhase("countdown"), 300);
  };

  const startResolve = () => {
    const curPicked = pickedRef.current;
    const curQ      = qRef.current;
    const curStep   = stepRef.current;
    setPhase("resolving");
    setTimeout(() => {
      const won = curPicked === "yes"
        ? Math.random() < curQ.yesWinChance
        : Math.random() > curQ.yesWinChance;
      setOutcome(won ? "win" : "loss");
      setFlash(won ? "win" : "loss");
      setShake(!won);
      if (won) setMult(mults[curStep]);
      setHistory(h => [...h, { step:curStep+1, won, mult:mults[curStep] }]);
      setPhase("result");
      setTimeout(() => { setFlash(null); setShake(false); }, 800);
    }, 2500);
  };

  const doCashOut = () => {
    setFlash("win");
    setHistory(h => [...h, { step:step+1, won:true, mult, cashout:true }]);
    setPhase("gameover");
    setOutcome("cashout");
    setTimeout(() => setFlash(null), 800);
  };

  const doNext = () => {
    if (step + 1 >= run.steps) { setPhase("gameover"); setOutcome("complete"); return; }
    const nextQ = QUESTIONS[(step+1) % QUESTIONS.length];
    setStep(s => s+1);
    setPicked(null);
    setPhase("pick");
    setOdds({ yes: nextQ.yesOdds, no: nextQ.noOdds });
  };

  const reset = () => {
    setStep(0); setMult(1); setPhase("pick"); setPicked(null);
    setOutcome(null); setHistory([]); setFlash(null); setShake(false);
    setOdds({ yes: QUESTIONS[0].yesOdds, no: QUESTIONS[0].noOdds });
  };

  const timerPct = timer / maxTimer * 100;

  // ── GAME OVER SCREEN ──────────────────────────────────────────────────────
  if (phase === "gameover") {
    const isWin   = outcome !== "loss";
    const fp      = isWin ? stakes * mult : 0;
    const profit  = fp - stakes;

    return (
      <div style={{ textAlign:"center", padding:"36px 20px 28px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, background: isWin
          ? `radial-gradient(ellipse at 50% 25%, ${run.color}20, transparent 65%)`
          : `radial-gradient(ellipse at 50% 25%, ${C.red}15, transparent 65%)`,
          pointerEvents:"none" }}/>
        {isWin && <ParticleField color={run.color} count={35} opacity={0.7}/>}

        <div style={{ fontSize:60, marginBottom:12, lineHeight:1,
          filter:`drop-shadow(0 0 28px ${isWin ? run.color : C.red}80)`,
          animation:"fade-up 0.5s cubic-bezier(0.16,1,0.3,1) both" }}>
          {outcome==="cashout" ? "💰" : outcome==="complete" ? "🏆" : "💀"}
        </div>

        <div style={{ fontSize:10, letterSpacing:"0.3em",
          color: isWin ? run.color : C.red, fontWeight:700, marginBottom:10,
          animation:"fade-up 0.5s cubic-bezier(0.16,1,0.3,1) 0.06s both" }}>
          {outcome==="cashout" ? "CASHED OUT" : outcome==="complete" ? "RUN COMPLETE" : "RUN OVER"}
        </div>

        <div style={{ fontSize:"clamp(40px,8vw,68px)", fontWeight:900,
          fontFamily:"'Bebas Neue',cursive", color: isWin ? "white" : C.red,
          textShadow: isWin ? `0 0 40px ${run.color}80` : `0 0 20px ${C.red}60`,
          lineHeight:1, marginBottom:4,
          animation:"fade-up 0.5s cubic-bezier(0.16,1,0.3,1) 0.1s both" }}>
          {profit >= 0 ? "+" : ""}{profit >= 0 ? `$${profit.toLocaleString()}` : `-$${Math.abs(profit)}`}
        </div>
        <div style={{ fontSize:12, color:"rgba(255,255,255,0.35)", marginBottom:24,
          animation:"fade-up 0.5s cubic-bezier(0.16,1,0.3,1) 0.14s both" }}>
          {isWin ? `${mult}× on $${stakes} stake` : "Better luck next run"}
        </div>

        {/* Step bubbles */}
        <div style={{ display:"flex", gap:8, justifyContent:"center", marginBottom:24,
          animation:"fade-up 0.5s cubic-bezier(0.16,1,0.3,1) 0.18s both" }}>
          {history.map((h,i) => (
            <div key={i} style={{ width:38, height:38, borderRadius:"50%",
              background: h.won ? `${run.color}18` : `${C.red}18`,
              border:`2px solid ${h.won ? run.color : C.red}`,
              display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
              boxShadow: h.won ? `0 0 10px ${run.color}40` : `0 0 8px ${C.red}30` }}>
              <span style={{ fontSize:11 }}>{h.won ? "✓" : "✗"}</span>
              <span style={{ fontSize:7, color:h.won?run.color:C.red, fontWeight:700 }}>{h.mult}×</span>
            </div>
          ))}
        </div>

        <button onClick={reset} style={{
          padding:"13px 40px", borderRadius:100,
          background:`linear-gradient(135deg, ${run.color}, ${run.color}BB)`,
          border:"none", color:"#000", fontWeight:800, fontSize:13,
          cursor:"pointer", letterSpacing:"0.08em",
          boxShadow:`0 4px 24px ${run.color}50`,
          fontFamily:"'Plus Jakarta Sans',sans-serif",
          animation:"fade-up 0.5s cubic-bezier(0.16,1,0.3,1) 0.22s both",
        }}>↩ PLAY AGAIN</button>
      </div>
    );
  }

  // ── MAIN GAME SCREEN ──────────────────────────────────────────────────────
  return (
    <div style={{ position:"relative",
      animation: shake ? "none" : "none",
      transform: shake ? `translateX(${Math.sin(tick*0.8)*4}px)` : "none",
      transition: shake ? "none" : "transform 0.2s",
    }}>

      {/* Flash overlay */}
      {flash && (
        <div style={{ position:"absolute", inset:-28, borderRadius:24, zIndex:10,
          pointerEvents:"none",
          background: flash==="win"
            ? `radial-gradient(ellipse at 50% 50%, ${run.color}35, transparent 65%)`
            : `radial-gradient(ellipse at 50% 50%, ${C.red}30, transparent 65%)`,
          animation:"fade-in 0.05s ease forwards",
        }}/>
      )}

      {/* ── Step chain ── */}
      <div style={{ display:"flex", justifyContent:"space-between",
        alignItems:"center", marginBottom:24 }}>
        <div style={{ display:"flex", alignItems:"center" }}>
          {Array.from({ length:run.steps }).map((_,i) => (
            <div key={i} style={{ display:"flex", alignItems:"center" }}>
              <div style={{
                width: i===step ? 40 : 30, height: i===step ? 40 : 30,
                borderRadius:"50%", flexShrink:0, zIndex:2, position:"relative",
                display:"flex", alignItems:"center", justifyContent:"center",
                background: i < step ? `linear-gradient(135deg,${run.color},${run.color}CC)` : i===step ? "rgba(0,0,0,0.7)" : "rgba(255,255,255,0.04)",
                border: i < step ? `2px solid ${run.color}` : i===step ? `2px solid ${run.color}` : "2px solid rgba(255,255,255,0.1)",
                boxShadow: i===step ? `0 0 0 5px ${run.color}18, 0 0 18px ${run.color}50` : i < step ? `0 0 10px ${run.color}30` : "none",
                transition:"all 0.35s cubic-bezier(0.16,1,0.3,1)",
              }}>
                {i < step
                  ? <svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M2 7l3.5 3.5L12 4" stroke="black" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  : <span style={{ fontSize:i===step?14:11, fontWeight:900,
                      color:i===step?run.color:"rgba(255,255,255,0.2)",
                      fontFamily:"'Bebas Neue',cursive" }}>{i+1}</span>
                }
                {i===step && phase==="countdown" && (
                  <div style={{ position:"absolute", inset:-5, borderRadius:"50%",
                    border:`1.5px solid ${run.color}60`, animation:"ping 1.2s ease-out infinite", pointerEvents:"none" }}/>
                )}
              </div>
              {i < run.steps-1 && (
                <div style={{ width:24, height:2, background:"rgba(255,255,255,0.07)", position:"relative" }}>
                  <div style={{ position:"absolute", inset:0, background:run.color,
                    transform:`scaleX(${i<step?1:0})`, transformOrigin:"left",
                    transition:"transform 0.6s cubic-bezier(0.16,1,0.3,1)",
                    boxShadow:`0 0 5px ${run.color}60` }}/>
                </div>
              )}
            </div>
          ))}
        </div>
        <div style={{ textAlign:"right" }}>
          <div style={{ fontSize:8, color:"rgba(255,255,255,0.28)", letterSpacing:"0.2em", marginBottom:3 }}>POTENTIAL</div>
          <div style={{ fontSize:22, fontWeight:900, color:run.color,
            fontFamily:"'Bebas Neue',cursive",
            textShadow:`0 0 18px ${run.color}60` }}>${potential.toLocaleString()}</div>
        </div>
      </div>

      {/* ── Main card ── */}
      <div style={{
        borderRadius:16, overflow:"hidden", marginBottom:14,
        border:`1px solid ${run.color}${phase==="countdown"?"50":"25"}`,
        background:`linear-gradient(145deg, ${run.color}08, rgba(6,6,6,0.99))`,
        boxShadow: phase==="countdown" ? `0 0 40px ${run.color}15, inset 0 0 30px ${run.color}05` : "none",
        transition:"border-color 0.4s, box-shadow 0.4s",
        position:"relative",
      }}>

        {/* Scan line effect during countdown */}
        {phase==="countdown" && (
          <div style={{ position:"absolute", left:0, right:0, height:2,
            top:`${scanLine}%`, pointerEvents:"none", zIndex:5,
            background:`linear-gradient(90deg, transparent, ${run.color}30, transparent)`,
            transition:"top 0.03s linear" }}/>
        )}

        {/* Top corner accents */}
        <div style={{ position:"absolute", top:0, left:0, right:0, height:2,
          background:`linear-gradient(90deg, ${run.color}, ${run.color}60, transparent)`,
          opacity: phase==="countdown" ? 1 : 0.5, transition:"opacity 0.4s" }}/>

        <div style={{ padding:"20px 20px 18px" }}>
          {/* Label */}
          <div style={{ fontSize:8.5, color:`${run.color}99`, letterSpacing:"0.22em",
            fontWeight:700, marginBottom:10,
            display:"flex", alignItems:"center", gap:8 }}>
            <span style={{ width:14, height:1.5, background:run.color, opacity:0.5, display:"inline-block" }}/>
            STEP {step+1} · {MARKETS[step % 5]} MARKET
          </div>

          {/* Question */}
          <div style={{ fontSize:18, fontWeight:700, color:"white",
            lineHeight:1.4, letterSpacing:"-0.01em",
            marginBottom: phase==="pick" ? 24 : 18 }}>
            {q.q}
          </div>

          {/* ═══ PHASE: PICK ═══════════════════════════════════════════════ */}
          {phase === "pick" && (
            <div>
              <div style={{ fontSize:9, color:"rgba(255,255,255,0.3)", letterSpacing:"0.2em",
                marginBottom:14, fontWeight:600 }}>MAKE YOUR PREDICTION</div>

              <div style={{ display:"flex", gap:12, marginBottom:0 }}>
                {[
                  { label:"YES", odds:q.yesOdds, col:run.color, key:"yes",
                    desc:"I think it WILL happen" },
                  { label:"NO",  odds:q.noOdds,  col:C.red,     key:"no",
                    desc:"I think it WON'T happen" },
                ].map(opt => (
                  <div key={opt.key}
                    onClick={() => handlePick(opt.key)}
                    onMouseEnter={() => setHovPick(opt.key)}
                    onMouseLeave={() => setHovPick(null)}
                    style={{
                      flex:1, padding:"20px 16px", borderRadius:14,
                      cursor:"pointer", textAlign:"center",
                      background: hovPick===opt.key
                        ? `linear-gradient(145deg, ${opt.col}28, ${opt.col}12)`
                        : `linear-gradient(145deg, ${opt.col}12, ${opt.col}05)`,
                      border:`2px solid ${hovPick===opt.key ? opt.col : opt.col+"30"}`,
                      boxShadow: hovPick===opt.key ? `0 0 30px ${opt.col}30, inset 0 1px 0 ${opt.col}20` : "none",
                      transition:"all 0.2s cubic-bezier(0.16,1,0.3,1)",
                      transform: hovPick===opt.key ? "translateY(-2px) scale(1.02)" : "none",
                      position:"relative", overflow:"hidden",
                    }}>
                    {/* Bottom glow bar */}
                    <div style={{ position:"absolute", bottom:0, left:0, right:0, height:3,
                      background:opt.col,
                      opacity: hovPick===opt.key ? 0.8 : 0.25,
                      transition:"opacity 0.2s" }}/>

                    <div style={{ fontSize:9, color:`${opt.col}AA`, letterSpacing:"0.2em",
                      fontWeight:700, marginBottom:8 }}>{opt.label}</div>
                    <div style={{ fontSize:36, fontWeight:900, color:opt.col,
                      fontFamily:"'Bebas Neue',cursive", lineHeight:1, marginBottom:6,
                      textShadow: hovPick===opt.key ? `0 0 20px ${opt.col}80` : "none",
                      transition:"text-shadow 0.2s" }}>
                      {opt.odds.toFixed(2)}X
                    </div>
                    <div style={{ fontSize:10, color:"rgba(255,255,255,0.35)",
                      fontStyle:"italic" }}>{opt.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ═══ PHASE: COUNTDOWN ══════════════════════════════════════════ */}
          {phase === "countdown" && (
            <div>
              {/* Picked indicator */}
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16,
                padding:"10px 14px", borderRadius:10,
                background:`rgba(255,255,255,0.04)`, border:"1px solid rgba(255,255,255,0.08)" }}>
                <div style={{ width:8, height:8, borderRadius:"50%",
                  background: picked==="yes" ? run.color : C.red,
                  boxShadow:`0 0 8px ${picked==="yes" ? run.color : C.red}`,
                  animation:"ping 1.2s ease-out infinite" }}/>
                <span style={{ fontSize:11, fontWeight:700, color:"rgba(255,255,255,0.6)" }}>
                  You predicted <span style={{ color: picked==="yes" ? run.color : C.red,
                    fontWeight:900 }}>{picked?.toUpperCase()}</span>
                  {" "}at <span style={{ color:"white",
                    fontWeight:900 }}>{(picked==="yes" ? odds.yes : odds.no).toFixed(2)}×</span>
                </span>
                <span style={{ marginLeft:"auto", fontSize:9,
                  color:"rgba(255,255,255,0.3)" }}>LOCKED IN</span>
              </div>

              {/* Live odds (still drifting) */}
              <div style={{ display:"flex", gap:8, marginBottom:16 }}>
                {[{l:"YES",v:odds.yes,col:run.color,k:"yes"},{l:"NO",v:odds.no,col:C.red,k:"no"}].map(o=>(
                  <div key={o.l} style={{ flex:1, padding:"12px", borderRadius:12,
                    textAlign:"center",
                    background: picked===o.k
                      ? `linear-gradient(145deg, ${o.col}22, ${o.col}0A)`
                      : "rgba(255,255,255,0.03)",
                    border:`1.5px solid ${picked===o.k ? o.col+"60" : o.col+"18"}`,
                    position:"relative", overflow:"hidden" }}>
                    <div style={{ position:"absolute", bottom:0, left:0, right:0, height:2,
                      background:o.col, opacity: picked===o.k ? 0.7 : 0.15 }}/>
                    <div style={{ fontSize:8, color:`${o.col}88`, letterSpacing:"0.18em",
                      marginBottom:4, fontWeight:700 }}>{o.l}</div>
                    <div style={{ fontSize:22, fontWeight:900, color:o.col,
                      fontFamily:"'Bebas Neue',cursive",
                      transition:"all 0.3s" }}>{o.v.toFixed(2)}X</div>
                    {picked===o.k && (
                      <div style={{ fontSize:8, color:o.col, fontWeight:700,
                        marginTop:3, letterSpacing:"0.1em" }}>← YOUR PICK</div>
                    )}
                  </div>
                ))}
              </div>

              {/* Countdown timer */}
              <div style={{ marginBottom:16 }}>
                <div style={{ display:"flex", justifyContent:"space-between",
                  alignItems:"center", marginBottom:7 }}>
                  <span style={{ fontSize:8.5, color:"rgba(255,255,255,0.3)",
                    letterSpacing:"0.18em" }}>MARKET CLOSES IN</span>
                  <span style={{ fontSize:18, fontWeight:900,
                    fontFamily:"'Bebas Neue',cursive",
                    color: timerPct<30 ? C.red : timerPct<60 ? C.gold : "white",
                    textShadow: timerPct<30 ? `0 0 12px ${C.red}` : "none",
                    animation: timerPct<20 ? "ping 0.5s ease-out infinite" : "none",
                  }}>
                    {timer}s
                  </span>
                </div>
                <div style={{ height:8, background:"rgba(255,255,255,0.06)",
                  borderRadius:4, overflow:"hidden" }}>
                  <div style={{ height:"100%", borderRadius:4,
                    width:`${timerPct}%`,
                    background: timerPct<30
                      ? `linear-gradient(90deg,${C.red},#FF6666)`
                      : timerPct<60
                        ? `linear-gradient(90deg,${C.gold},${C.goldL})`
                        : `linear-gradient(90deg,${run.color},${run.color}CC)`,
                    boxShadow:`0 0 12px ${timerPct<30?C.red:run.color}80`,
                    transition:"width 1s linear, background 0.5s",
                    position:"relative",
                  }}>
                    <div style={{ position:"absolute", top:0, right:0, bottom:0, width:16,
                      background:"linear-gradient(90deg,transparent,rgba(255,255,255,0.35),transparent)" }}/>
                  </div>
                </div>
              </div>

              {/* Cash out button */}
              {mult > 1 && (
                <button onClick={doCashOut} style={{
                  width:"100%", padding:"12px", borderRadius:12,
                  background:`linear-gradient(135deg, ${C.accent}22, ${C.accent}0A)`,
                  border:`1.5px solid ${C.accent}50`, color:C.accent,
                  fontWeight:800, fontSize:12, cursor:"pointer",
                  letterSpacing:"0.1em",
                  display:"flex", alignItems:"center", justifyContent:"center", gap:8,
                  transition:"all 0.2s",
                }}
                onMouseEnter={e=>{e.currentTarget.style.background=`linear-gradient(135deg,${C.accent}35,${C.accent}15)`;e.currentTarget.style.boxShadow=`0 0 20px ${C.accent}40`;}}
                onMouseLeave={e=>{e.currentTarget.style.background=`linear-gradient(135deg,${C.accent}22,${C.accent}0A)`;e.currentTarget.style.boxShadow="none";}}
                >
                  💰 CASH OUT NOW — ${payout.toLocaleString()}
                </button>
              )}
            </div>
          )}

          {/* ═══ PHASE: RESOLVING ══════════════════════════════════════════ */}
          {phase === "resolving" && (
            <div style={{ textAlign:"center", padding:"24px 0" }}>
              {/* Spinning oracle ring */}
              <div style={{ position:"relative", width:80, height:80,
                margin:"0 auto 16px" }}>
                <svg width="80" height="80" viewBox="0 0 80 80"
                  style={{ animation:"spin 1s linear infinite" }}>
                  <circle cx="40" cy="40" r="32" fill="none"
                    stroke="rgba(255,255,255,0.07)" strokeWidth="4"/>
                  <circle cx="40" cy="40" r="32" fill="none"
                    stroke={run.color} strokeWidth="4"
                    strokeDasharray="60 141" strokeLinecap="round"
                    style={{ filter:`drop-shadow(0 0 8px ${run.color})` }}/>
                </svg>
                <div style={{ position:"absolute", inset:0, display:"flex",
                  alignItems:"center", justifyContent:"center",
                  fontSize:20, animation:"pulse 0.6s ease-in-out infinite" }}>⚡</div>
              </div>

              <div style={{ fontSize:12, fontWeight:700,
                color:"rgba(255,255,255,0.5)", letterSpacing:"0.2em",
                marginBottom:6 }}>RESOLVING MARKET</div>
              <div style={{ fontSize:11, color:"rgba(255,255,255,0.25)" }}>
                Checking real-time data…
              </div>
            </div>
          )}

          {/* ═══ PHASE: RESULT ═════════════════════════════════════════════ */}
          {phase === "result" && (
            <div style={{ textAlign:"center", padding:"8px 0 4px" }}>
              {/* Big result */}
              <div style={{ fontSize:14, letterSpacing:"0.25em",
                color: outcome==="win" ? run.color : C.red,
                fontWeight:700, marginBottom:8,
                display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
                {outcome==="win"
                  ? <><svg width="16" height="16" viewBox="0 0 14 14" fill="none"><path d="M1 7l4 4L13 3" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg> CORRECT CALL</>
                  : <><svg width="14" height="14" viewBox="0 0 12 12" fill="none"><path d="M2 2l8 8M10 2L2 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg> WRONG CALL</>
                }
              </div>

              <div style={{ fontSize:36, fontWeight:900,
                fontFamily:"'Bebas Neue',cursive", lineHeight:1, marginBottom:4,
                color: outcome==="win" ? "white" : C.red,
                textShadow: outcome==="win" ? `0 0 30px ${run.color}80` : `0 0 18px ${C.red}60` }}>
                {outcome==="win" ? `${mults[step]}× — $${(stakes*mults[step]).toLocaleString()}` : "ELIMINATED"}
              </div>

              {outcome==="win" && (
                <div style={{ fontSize:11, color:"rgba(255,255,255,0.35)", marginBottom:20 }}>
                  Running total · stake ${stakes}
                </div>
              )}

              <div style={{ display:"flex", gap:10, justifyContent:"center" }}>
                {outcome==="win" && step+1 < run.steps && (
                  <button onClick={doCashOut} style={{
                    padding:"11px 22px", borderRadius:100,
                    background:`${C.accent}15`, border:`1.5px solid ${C.accent}40`,
                    color:C.accent, fontWeight:700, fontSize:12,
                    cursor:"pointer", letterSpacing:"0.06em",
                    fontFamily:"'Plus Jakarta Sans',sans-serif",
                  }}>💰 Cash Out ${(stakes*mults[step]).toLocaleString()}</button>
                )}
                <button
                  onClick={outcome==="win" ? doNext : reset}
                  style={{
                    padding:"13px 28px", borderRadius:100,
                    background: outcome==="win"
                      ? `linear-gradient(135deg,${run.color},${run.color}CC)`
                      : `linear-gradient(135deg,${C.red}40,${C.red}20)`,
                    border: outcome==="win" ? "none" : `1.5px solid ${C.red}60`,
                    color: outcome==="win" ? "#000" : C.red,
                    fontWeight:800, fontSize:13,
                    cursor:"pointer", letterSpacing:"0.08em",
                    boxShadow: outcome==="win" ? `0 4px 20px ${run.color}50` : "none",
                    fontFamily:"'Plus Jakarta Sans',sans-serif",
                  }}>
                  {outcome==="win"
                    ? step+1 < run.steps ? `Push to Step ${step+2} →` : "🏆 Collect"
                    : "↩ Try Again"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Stats row ── */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10 }}>
        {[
          { k:"STAKE",     v:`$${stakes}`,             col:"rgba(255,255,255,0.45)" },
          { k:"CURRENT",   v:`$${payout.toLocaleString()}`, col:"white"             },
          { k:"NEXT STEP", v:`$${potential.toLocaleString()}`, col:run.color         },
        ].map(({ k,v,col }) => (
          <div key={k} style={{ padding:"12px 14px", borderRadius:12,
            background:"rgba(255,255,255,0.025)",
            border:`1px solid ${col===run.color ? run.color+"30" : "rgba(255,255,255,0.07)"}`,
            boxShadow: col===run.color ? `0 0 14px ${run.color}08` : "none" }}>
            <div style={{ fontSize:8, color:"rgba(255,255,255,0.22)",
              letterSpacing:"0.2em", marginBottom:4, fontWeight:700 }}>{k}</div>
            <div style={{ fontSize:20, fontWeight:900, color:col,
              fontFamily:"'Bebas Neue',cursive",
              textShadow: col===run.color ? `0 0 10px ${run.color}50` : "none" }}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

