// Western Astrology Calculator — simplified ephemeris
// Uses mean orbital calculations accurate enough for natal chart sun/moon/rising signs

export type ZodiacSign =
  | 'Aries' | 'Taurus' | 'Gemini' | 'Cancer'
  | 'Leo' | 'Virgo' | 'Libra' | 'Scorpio'
  | 'Sagittarius' | 'Capricorn' | 'Aquarius' | 'Pisces';

export interface PlanetPosition {
  sign: ZodiacSign;
  house: number;
  degrees: number;
}

export interface Transit {
  planet: string;
  aspect: string;
  natalPlanet: string;
  theme: string;
  exactDate: string;
}

export interface WesternChart {
  sunSign: ZodiacSign;
  moonSign: ZodiacSign;
  risingSign: ZodiacSign;
  saturn: { sign: ZodiacSign; house: number; returnAge: number };
  jupiter: { sign: ZodiacSign; house: number; returnYear: number };
  northNode: { sign: ZodiacSign; theme: string };
  currentTransits: Transit[];
}

const SIGNS: ZodiacSign[] = [
  'Aries', 'Taurus', 'Gemini', 'Cancer',
  'Leo', 'Virgo', 'Libra', 'Scorpio',
  'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces',
];

const NORTH_NODE_THEMES: Record<ZodiacSign, string> = {
  Aries: 'Courageous self-assertion and pioneering independent identity',
  Taurus: 'Earthly abundance, sensory mastery, and self-worth through values',
  Gemini: 'Curiosity, communication, and embracing duality of mind',
  Cancer: 'Emotional attunement, nurturing, and creating sacred home',
  Leo: 'Creative self-expression, authentic leadership, and heart-centered joy',
  Virgo: 'Sacred service, refinement of craft, and mindful discernment',
  Libra: 'Partnership, fairness, and diplomatic co-creation',
  Scorpio: 'Depth transformation, intimacy, and mastery of hidden realms',
  Sagittarius: 'Philosophical expansion, truth-seeking, and expansive vision',
  Capricorn: 'Disciplined mastery, worldly achievement, and legacy building',
  Aquarius: 'Collective vision, innovation, and humanitarian contribution',
  Pisces: 'Spiritual surrender, compassion, and transcendent union',
};

const SATURN_TRANSIT_THEMES: Record<ZodiacSign, string> = {
  Aries: 'Testing identity and courage — forge yourself in fire',
  Taurus: 'Restructuring resources — build on bedrock, not sand',
  Gemini: 'Disciplining the mind — depth over scattered breadth',
  Cancer: 'Foundations of home and family tested — emotional maturity',
  Leo: 'Ego refinement — authentic leadership or collapse of performance',
  Virgo: 'Mastery through service — perfect the craft, release perfectionism',
  Libra: 'Relationship karma crystallizing — authentic bonds survive',
  Scorpio: 'Shadow reckoning — face the depths or be consumed',
  Sagittarius: 'Testing beliefs — wisdom earned through experience, not dogma',
  Capricorn: 'Saturn in its home — greatest worldly ambition and karmic harvest',
  Aquarius: 'Social restructuring — revolutionize or be left behind',
  Pisces: 'Spiritual discipline — anchor the mystical in practical form',
};

// Julian Day calculation
function toJulianDay(year: number, month: number, day: number, hour = 12.0): number {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  const jdn = day + Math.floor((153 * m + 2) / 5) + 365 * y +
    Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
  return jdn + (hour - 12) / 24;
}

// Solar longitude (degrees) — mean calculation
function sunLongitude(jd: number): number {
  const T = (jd - 2451545.0) / 36525;
  const L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
  const M = (357.52911 + 35999.05029 * T - 0.0001537 * T * T) * (Math.PI / 180);
  const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M)
    + (0.019993 - 0.000101 * T) * Math.sin(2 * M)
    + 0.000289 * Math.sin(3 * M);
  const sunLon = L0 + C;
  return ((sunLon % 360) + 360) % 360;
}

// Moon longitude — simplified
function moonLongitude(jd: number): number {
  const T = (jd - 2451545.0) / 36525;
  const L = 218.3164477 + 481267.88123421 * T - 0.0015786 * T * T;
  const M = (357.5291092 + 35999.0502909 * T) * (Math.PI / 180);
  const Mprime = (134.9633964 + 477198.8675055 * T) * (Math.PI / 180);
  const F = (93.272095 + 483202.0175233 * T) * (Math.PI / 180);
  const D = (297.8501921 + 445267.1114034 * T) * (Math.PI / 180);

  const lon = L
    + 6.288774 * Math.sin(Mprime)
    + 1.274027 * Math.sin(2 * D - Mprime)
    + 0.658314 * Math.sin(2 * D)
    + 0.213618 * Math.sin(2 * Mprime)
    - 0.185116 * Math.sin(M)
    - 0.114332 * Math.sin(2 * F)
    + 0.058793 * Math.sin(2 * D - 2 * Mprime)
    + 0.057066 * Math.sin(2 * D - M - Mprime)
    + 0.053322 * Math.sin(2 * D + Mprime)
    + 0.045758 * Math.sin(2 * D - M);

  return ((lon % 360) + 360) % 360;
}

// Saturn longitude — mean motion
function saturnLongitude(jd: number): number {
  const T = (jd - 2451545.0) / 36525;
  const L = 50.077444 + 1222.1138488 * T * (360 / 36525);
  const M = (316.9685 + 12.3440585 * T) * (Math.PI / 180);
  const lon = L + 6.3897 * Math.sin(M) + 0.4023 * Math.sin(2 * M);
  return ((lon % 360) + 360) % 360;
}

// Jupiter longitude — mean motion
function jupiterLongitude(jd: number): number {
  const T = (jd - 2451545.0) / 36525;
  const L = 34.351519 + 3034.9056606 * T * (360 / 36525);
  const M = (20.9 + 30.0 * T) * (Math.PI / 180);
  const lon = L + 5.5549 * Math.sin(M) + 0.1683 * Math.sin(2 * M);
  return ((lon % 360) + 360) % 360;
}

// North Node — moves retrograde ~18.6 year cycle
function northNodeLongitude(jd: number): number {
  const T = (jd - 2451545.0) / 36525;
  const lon = 125.0445479 - 1934.1362608 * T + 0.0020754 * T * T;
  return ((lon % 360) + 360) % 360;
}

function lonToSign(lon: number): ZodiacSign {
  return SIGNS[Math.floor(lon / 30)];
}

// Approximate LMST-based rising sign (simplified, assumes 0° lat/lon adjustments)
function risingSign(birthJd: number, birthHour: number, cityOffset: number): ZodiacSign {
  const sunLon = sunLongitude(birthJd);
  // Ascendant moves ~1° per 4 minutes (360° per day)
  const hourAngle = (birthHour + cityOffset) * 15; // degrees
  const ascendant = ((sunLon - 90 + hourAngle) % 360 + 360) % 360;
  return lonToSign(ascendant);
}

// City to approximate UTC offset map
function cityToOffset(city: string): number {
  const lower = city.toLowerCase();
  if (lower.includes('new york') || lower.includes('toronto') || lower.includes('miami')) return -5;
  if (lower.includes('chicago') || lower.includes('houston') || lower.includes('dallas')) return -6;
  if (lower.includes('denver') || lower.includes('phoenix') || lower.includes('salt lake')) return -7;
  if (lower.includes('los angeles') || lower.includes('san francisco') || lower.includes('seattle') || lower.includes('vancouver')) return -8;
  if (lower.includes('london') || lower.includes('dublin') || lower.includes('lisbon')) return 0;
  if (lower.includes('paris') || lower.includes('berlin') || lower.includes('rome') || lower.includes('madrid') || lower.includes('amsterdam')) return 1;
  if (lower.includes('istanbul') || lower.includes('cairo') || lower.includes('johannesburg')) return 2;
  if (lower.includes('moscow') || lower.includes('riyadh') || lower.includes('nairobi')) return 3;
  if (lower.includes('dubai') || lower.includes('abu dhabi')) return 4;
  if (lower.includes('karachi') || lower.includes('islamabad')) return 5;
  if (lower.includes('mumbai') || lower.includes('delhi') || lower.includes('kolkata') || lower.includes('bangalore')) return 5.5;
  if (lower.includes('dhaka') || lower.includes('almaty')) return 6;
  if (lower.includes('bangkok') || lower.includes('jakarta') || lower.includes('ho chi minh')) return 7;
  if (lower.includes('beijing') || lower.includes('shanghai') || lower.includes('hong kong') || lower.includes('taipei') || lower.includes('singapore') || lower.includes('kuala lumpur') || lower.includes('perth')) return 8;
  if (lower.includes('tokyo') || lower.includes('seoul') || lower.includes('osaka')) return 9;
  if (lower.includes('sydney') || lower.includes('melbourne') || lower.includes('brisbane')) return 10;
  if (lower.includes('auckland') || lower.includes('wellington')) return 12;
  if (lower.includes('sao paulo') || lower.includes('rio') || lower.includes('buenos aires')) return -3;
  if (lower.includes('mexico city') || lower.includes('bogota') || lower.includes('lima')) return -5;
  return 0; // default UTC
}

function houseFromSign(natalSign: ZodiacSign, planetSign: ZodiacSign): number {
  const natalIdx = SIGNS.indexOf(natalSign);
  const planetIdx = SIGNS.indexOf(planetSign);
  return ((planetIdx - natalIdx + 12) % 12) + 1;
}

function saturnReturnAge(natalSaturnLon: number, birthYear: number): number {
  // Saturn takes ~29.5 years per orbit
  // Find next return after age 20
  for (let age = 27; age <= 32; age++) {
    const checkJd = toJulianDay(birthYear + age, 6, 1);
    const satLon = saturnLongitude(checkJd);
    if (Math.abs(satLon - natalSaturnLon) < 5 || Math.abs(satLon - natalSaturnLon - 360) < 5) {
      return age;
    }
  }
  return 29; // default
}

function jupiterReturnYear(natalJupLon: number, birthYear: number): number {
  // Jupiter takes ~11.86 years per orbit
  const currentYear = new Date().getFullYear();
  for (let yr = currentYear; yr <= currentYear + 12; yr++) {
    const checkJd = toJulianDay(yr, 6, 1);
    const jupLon = jupiterLongitude(checkJd);
    if (Math.abs(jupLon - natalJupLon) < 5 || Math.abs(jupLon - natalJupLon - 360) < 5) {
      return yr;
    }
  }
  return currentYear + 12;
}

function getCurrentTransits(natalSunSign: ZodiacSign, natalMoonSign: ZodiacSign): Transit[] {
  const now = new Date();
  const jd = toJulianDay(now.getFullYear(), now.getMonth() + 1, now.getDate());
  const transits: Transit[] = [];

  const satSign = lonToSign(saturnLongitude(jd));
  const jupSign = lonToSign(jupiterLongitude(jd));
  const nodeSign = lonToSign(northNodeLongitude(jd));
  const currentSunSign = lonToSign(sunLongitude(jd));

  transits.push({
    planet: 'Saturn',
    aspect: satSign === natalSunSign ? 'conjunct' : 'transiting',
    natalPlanet: 'Sun',
    theme: SATURN_TRANSIT_THEMES[satSign],
    exactDate: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`,
  });

  transits.push({
    planet: 'Jupiter',
    aspect: jupSign === natalSunSign ? 'conjunct' : 'transiting',
    natalPlanet: 'Natal Sun',
    theme: `Jupiter in ${jupSign} expands ${jupSign === natalSunSign ? 'your solar identity' : `the realm of ${jupSign}`}`,
    exactDate: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-15`,
  });

  transits.push({
    planet: 'North Node',
    aspect: 'transiting',
    natalPlanet: 'Collective Destiny',
    theme: `Collective soul evolution through ${nodeSign} — ${NORTH_NODE_THEMES[nodeSign].split(',')[0].toLowerCase()}`,
    exactDate: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`,
  });

  transits.push({
    planet: 'Sun',
    aspect: 'transiting',
    natalPlanet: `${currentSunSign} season`,
    theme: `Solar activation of ${currentSunSign} themes — amplifying ${currentSunSign === natalMoonSign ? 'your Moon\'s emotional realm' : 'collective ' + currentSunSign + ' energy'}`,
    exactDate: now.toISOString().split('T')[0],
  });

  return transits;
}

export function calculateWesternChart(
  birthDate: string,
  birthTime: string,
  birthCity: string,
): WesternChart {
  const [yearStr, monthStr, dayStr] = birthDate.split('-');
  const [hourStr, minStr] = birthTime.split(':');
  const year = parseInt(yearStr);
  const month = parseInt(monthStr);
  const day = parseInt(dayStr);
  const hour = parseInt(hourStr) + parseInt(minStr) / 60;

  const cityOffset = cityToOffset(birthCity);
  const utcHour = hour - cityOffset;
  const birthJd = toJulianDay(year, month, day, utcHour);

  const sunLon = sunLongitude(birthJd);
  const moonLon = moonLongitude(birthJd);
  const saturnLon = saturnLongitude(birthJd);
  const jupiterLon = jupiterLongitude(birthJd);
  const nodeLon = northNodeLongitude(birthJd);

  const sunSign = lonToSign(sunLon);
  const moonSign = lonToSign(moonLon);
  const rising = risingSign(birthJd, utcHour, 0);
  const saturnSign = lonToSign(saturnLon);
  const jupiterSign = lonToSign(jupiterLon);
  const nodeSign = lonToSign(nodeLon);

  return {
    sunSign,
    moonSign,
    risingSign: rising,
    saturn: {
      sign: saturnSign,
      house: houseFromSign(rising, saturnSign),
      returnAge: saturnReturnAge(saturnLon, year),
    },
    jupiter: {
      sign: jupiterSign,
      house: houseFromSign(rising, jupiterSign),
      returnYear: jupiterReturnYear(jupiterLon, year),
    },
    northNode: {
      sign: nodeSign,
      theme: NORTH_NODE_THEMES[nodeSign],
    },
    currentTransits: getCurrentTransits(sunSign, moonSign),
  };
}
