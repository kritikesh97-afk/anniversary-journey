// ─────────────────────────────────────────────────────────────
// EDIT ME FIRST: swap these two names and the anniversary date.
// Everything below pulls from these so you only change it once.
// ─────────────────────────────────────────────────────────────
export const NAMES = {
  partner: 'Meri Princess💗',
  me: 'Kritikesh',
  anniversaryLabel: 'Our 2nd Anniversary',
};

export const audioTrack = {
  // Drop an mp3 into /public and point this at it, e.g. '/love-theme.mp3'
  src: '/project song.mp3',
  title: 'Our Song',
};

export const loaderMessages = [
  'Preloading memories...',
  'Spreading pixie dust...',
  'Counting the days we\u2019ve loved...',
  'Warming up the stars...',
  'Almost there...',
  'Ready!',
];

export const welcomeContent = {
  eyebrow: NAMES.anniversaryLabel,
  title: `For ${NAMES.partner}`,
  subtitle:
    'Do saal, unforgatbble memories, aur ek kahani jo abhi shuru hui hai. Chalo, wapas chalte hain purane moments me.',
  cta: 'Begin the Journey \u2728',
};

// Chapter 2 — Portrait Board: the qualities you treasure
export const portraitTraits = [
  {
    id: 'trait-1',
    emoji: '\ud83d\udc95',
    title: 'Your Smile',
    body: 'Woh smile jo sabse hard time bhi theek kar deti hai🧿💞 \u2014 ek baar dekho toh sara stress gayab ho jata hai.',
  },
  {
    id: 'trait-2',
    emoji: '\ud83c\udf3f',
    title: 'Your Patience',
    body: 'Mere ajeeb odd-hour messages, mere busy schedule, meri sab baatein \u2014 tumne hamesha samjha hai, bss kbhi kbhi htora gussa hojati ho but itna to hqq hai aapka😅.',
  },
  {
    id: 'trait-3',
    emoji: '\u2728',
    title: 'Your Belief In Me',
    body: 'Jab mujhe khud pe doubt hota hai, you are the one jo keh deti ho \u2014 \u201cho jaayega, tum kar sakte ho💞🧿🫂\u201d',
  },
  {
    id: 'trait-4',
    emoji: '\ud83c\udfa8',
    title: 'Your Warmth',
    body: 'Tumhare paas hone ka matlab hai ghar jaisa mehsoos hona, chahe hum kahin bhi ho.',
  },
  {
    id: 'trait-5',
    emoji: '\ud83d\udcab',
    title: 'Your Honesty',
    body: 'Tum jo sochti ho wahi kehti ho, aur yehi cheez humare relationship ko itna sacha banati hai.',
  },
];

// Chapter 3 — Carousel: 10 memory cards
export const carouselSlides = [
  { id: 1, emoji: '\ud83c\udf1f', title: 'First meet in auto', text: 'Wo 1st din, jab humne pehli baar auto me baat ki thi \u2014 tum party se aayi thi sunder sunder lg rahi thi haayeeee🥹❤️🧿mujhe abhi bhi wo lamha yaad hai.' },
  { id: 2, emoji: '\ud83d\udcac', title: 'Raat Bhar Ki Baatein', text: 'those nights jab hum ghanton baat karte hi, aur time ka pata hi nahi chalta hai.' },
  { id: 3, title: 'wo first song', text: 'jab pehli baar maine tumhe ek song sunaya tha. upar music icon pe click karo aur batao hit kiya yaa nhi🤭' },
  { id: 4, emoji: '\ud83c\udf27\ufe0f', title: 'Long drives', text: 'Baarish mein bheegne ka wish karna, coaching se aate time long routes lena, aur tumhare peeche hug karne ke baithna sccoty pe yaad hai naa.' },
  { id: 5, emoji: '\ud83c\udf82', title: 'Tumhara Birthday', text: 'Tumhari smile dekhne ke liye maine surprise plan kiya tha \u2014 kaash tumhe pata chale kitna miss karta hu🥺.' },
  { id: 6, title: 'sadness', text: 'Jab hum log ka baat nhi ho pata hai, tab bhi humara connection kabhi kam nahi hua.' },
  { id: 7, emoji: '\ud83e\udd1d', title: 'Pehli Ladai, Pehla manana', text: 'Humne seekha ki galat samajhna asaan hai, par ek doosre ko chunna usse zyada zaroori hai.' },
  { id: 8, emoji: '\ud83c\udfae', title: 'Chhoti Chhoti Khushiyan', text: 'Random jokes, memes, comedy aur wo times jab hum bewajah hasne lagte hai.' },
  { id: 9, emoji: '\ud83c\udf19', title: 'Chaand Ke Neeche', text: 'my wish is Ek shaam, sirf hum dono, aur asmaan bhar taare \u2014 time jaise ruk jaaye bss.' },
  { id: 10, emoji: '\u2764\ufe0f', title: 'Aaj Ka Din', text: 'Aur aaj, 2 saal baad, main sirf itna keh sakta hoon \u2014 shukriya, mere saath rehne ke liye❤️🧿🫂♾️🙏' },
];

// Chapter 4 — Romance Ledger: relationship metrics (can exceed 100 for a "limit break" feel)
export const ledgerMetrics = [
  { id: 'trust', label: 'Trust', value: 118, color: 'from-pink-400 to-rose-500' },
  { id: 'laughter', label: 'Laughter', value: 132, color: 'from-amber-300 to-pink-500' },
  { id: 'patience', label: 'Patience', value: 90, color: 'from-purple-400 to-indigo-500' },
  { id: 'resilience', label: 'Resilience', value: 121, color: 'from-fuchsia-400 to-purple-600' },
  { id: 'comfort', label: 'Comfort', value: 1000, color: 'from-pink-300 to-fuchsia-500' },
  { id: 'excitement', label: 'Excitement For The Future', value: 140, color: 'from-rose-400 to-indigo-500' },
];

// Chapter 5 — Magic Mirror
export const mirrorContent = {
  prompt: 'Look closer... Mirror Mirror on the wall, who is the most special of them all?',
  reveal: `Sirf tum, ${NAMES.partner}. Hamesha se, hamesha ke liye.`,
  // Drop a photo into /public and point this at it, e.g. '/mirror-photo.jpg'.
  // If missing, the mirror gracefully falls back to text-only reveal.
  revealImage: '/mirror-photo.jpg',
};

// Chapter 6 — Secret Garden: 4 hidden Hindi couplets (Jugalbandi style, two voices)
export const gardenSecrets = [
  {
    id: 'whisper-1',
    label: 'Pehli shyeri',
    coupletA: 'Tera saath mile toh lagta hai, waqt bhi thoda thehar jaaye,',
    coupletB: 'Har lamha yeh dil chaahe, bas yehi silsila chalta jaaye.',
  },
  {
    id: 'whisper-2',
    label: 'Doosri shyeri',
    coupletA: 'Aankhon mein tere sapne, honthon pe tera naam hai,',
    coupletB: 'Is dil ki har dhadkan mein, tera hi ek paigaam hai.',
  },
  {
    id: 'whisper-3',
    label: 'Teesri shyeri',
    coupletA: 'Chaahe raste kitne bhi mushkil ho jaayein raahon mein,',
    coupletB: 'Main chupa loonga tujhko, har bheed se, aapni baahon me.',
  },
  {
    id: 'whisper-4',
    label: 'Chauthi shyeri',
    coupletA: '2 saal aise gujre ki ek pal ki baat ho,',
    coupletB: 'khaab yehi hai ki baaki sari umar teri haathon me mera haath aur tera hi saath ho.',
  },
];

// Chapter 7 — Wishing Skies
export const wishesContent = {
  heading: 'Aasman Mein Ek Wish Bhejo',
  placeholder: 'Apni ek wish likho aur upar bhej do...',
  helper: 'Bhagwan ji humari saari wish puri kar de💗🧿🙏',
  // Drop a transparent PNG of a lantern into /public and point this at it,
  // e.g. lanternImage: '/lantern.png'. Falls back to a flame icon if missing.
  lanternImage: '/project image.jpg',
};

// Chapter 8 — Final Envelope: 3-page letter
export const envelopeLetter = {
  heading: 'Ek Chitthi, Tumhare Naam',
  pages: [
    `${NAMES.partner},\n\ When I look back, this year doesn't feel like just a series of dates \u2014 It feels like a collection of all the moments we lived together. Every little conversation, every long phone call, every quiet smile \u2014 sab kuch yaad hai mujhe.`,
    `you loved me the way no one ever did💗🧿🫂 \u2014 you taught me ki pyaar sirf grand gestures mein nahi, un chhoti aadaton mein hota hai jo hum ek doosre ke liye banate hain. Tumhara mera intezaar karna, mera tumhe raat ko \u201cgoodnight\u201d bhejna \u2014 these are aslo speical to me❤️🧿.`,
    `Toh yahan se aage, jo bhi saal aaye \u2014 main bas itna chahta hoon ki hum yunhi ek doosre ke saath rhe❤️🧿🙏. Happy Anniversary, my princess💞🫂✨. Yeh sirf shuruaat hai. \u2764\ufe0f\n\n\u2014 ${NAMES.me}`,
  ],
  galleryCta: 'renew some of our memories \ud83d\udcf8',
  resetCta: 'Relive Our Story From The Beginning \u2764\ufe0f',
};

// Chapter 8 — Memory Gallery: photos revealed after the letter
// Drop your real photos into /public/memories/ and update `src` below,
// e.g. src: '/memories/1.jpg'. Until then, a placeholder card is shown.
export const memoryGallery = {
  heading: 'Hamari Yaadon Ka Album',
  photos: [
    { id: 'memory-1', src: '/memories/1.jpg'},
    { id: 'memory-2', src: '/memories/2.jpg'},
    { id: 'memory-3', src: '/memories/3.jpg'},
    { id: 'memory-4', src: '/memories/4.jpg'},
    { id: 'memory-5', src: '/memories/5.jpg'},
    { id: 'memory-6', src: '/memories/6.jpg'},
  ],
};
