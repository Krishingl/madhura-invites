import navbarLightLogo from './brand/navbar-logo-for-light-bg.png';
import navbarDarkLogo from './brand/navbar-logo-for-dark-bg.png';
import crestIcon from './brand/Crest_Icon_Only_Transparent.png';
import heritageSeal from './brand/Heritage_Emblem_Seal_Transparent.png';
import waxSeal from './brand/Wax_Seal_Transparent.png';
import primaryLogoDark from './brand/Primary_Logo_Gold_For_DarkBG_Transparent.png';

import royalWeddingImg from './invitations/royal-wedding.jpg';
import modernEngagementImg from './invitations/modern-engagement.jpg';
import mehendiEmeraldImg from './invitations/mehendi-emerald.jpg';
import receptionNightImg from './invitations/reception-night.jpg';
import housewarmingKalashImg from './invitations/housewarming-kalash.jpg';
import babyShowerImg from './invitations/baby-shower.jpg';
import birthdayGoldImg from './invitations/birthday-gold.jpg';

export const brandLogos = {
  navbarLight: navbarLightLogo,
  navbarDark: navbarDarkLogo,
  crestIcon,
  heritageSeal,
  waxSeal,
  primaryDark: primaryLogoDark,
} as const;

export const invitationArtImages = {
  'royal-wedding': royalWeddingImg,
  'modern-engagement': modernEngagementImg,
  'mehendi-emerald': mehendiEmeraldImg,
  'reception-night': receptionNightImg,
  'housewarming-kalash': housewarmingKalashImg,
  'baby-shower': babyShowerImg,
  'birthday-gold': birthdayGoldImg,
} as const;
