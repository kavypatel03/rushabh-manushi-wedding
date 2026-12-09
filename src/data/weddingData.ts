import type { Language } from '../context/LanguageContext';

export type CeremonyRoute =
  | '/'
  | '/mandap-muhurat'
  | '/haldi'
  | '/sangeet'
  | '/wedding';

export interface BilingualText {
  en: string;
  gu: string;
}

export function t(item: BilingualText, lang: Language): string {
  return item[lang];
}

export interface VenueInfo {
  id: string;
  name: BilingualText;
  shortLabel: BilingualText;
  address: BilingualText;
  city: BilingualText;
  mapUrl: string;
  eventsHosted: BilingualText[];
}

export interface RitualStep {
  title: BilingualText;
  timeOrOrder: BilingualText;
  description: BilingualText;
}

export interface AttireGuide {
  forHer: BilingualText;
  forHim: BilingualText;
  palette: { name: BilingualText; hex: string }[];
}

export interface CeremonyConfig {
  id: 'mandap' | 'haldi' | 'sangeet' | 'wedding';
  route: CeremonyRoute;
  title: BilingualText;
  subtitle: BilingualText;
  tagline: BilingualText;
  dayLabel: BilingualText;
  date: BilingualText;
  hinduTithi: BilingualText;
  time: BilingualText;
  secondaryTiming?: BilingualText;
  venueName: BilingualText;
  venueAddress: BilingualText;
  mapUrl: string;
  calendarUrl: string;
  rituals: RitualStep[];
  highlights: BilingualText[];
  attire: AttireGuide;
}

export function buildGoogleCalendarUrl(params: {
  title: string;
  startUtc: string;
  endUtc: string;
  location: string;
  details: string;
}): string {
  const search = new URLSearchParams({
    action: 'TEMPLATE',
    text: params.title,
    dates: `${params.startUtc}/${params.endUtc}`,
    location: params.location,
    details: params.details,
    ctz: 'Asia/Kolkata',
  });
  return `https://calendar.google.com/calendar/render?${search.toString()}`;
}

export function buildWhatsAppUrl(phoneWithCountryCode: string, message: string): string {
  const digits = phoneWithCountryCode.replace(/[^\d]/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const VENUES: Record<'residence' | 'rudraksh' | 'jasoliya', VenueInfo> = {
  residence: {
    id: 'residence',
    name: { en: 'Navapara Residence', gu: 'નિવાસ સ્થાન (નવાપરા પરિવાર)' },
    shortLabel: { en: 'Residence · Bhavnagar', gu: 'નિવાસ સ્થાન · ભાવનગર' },
    address: {
      en: 'Plot No. 51, Bala Hanuman Park, Airport Road',
      gu: 'પ્લોટ નં. ૫૧, બાલા હનુમાન પાર્ક, એરપોર્ટ રોડ',
    },
    city: { en: 'Bhavnagar, Gujarat', gu: 'ભાવનગર, ગુજરાત' },
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Bala+Hanuman+Park+Airport+Road+Bhavnagar',
    eventsHosted: [
      { en: 'Mandap Muhurat (27 Jan · 8:30 AM)', gu: 'મંડપ મુહુર્ત (૨૭ જાન્યુ. · સવારે ૮:૩૦)' },
      { en: 'Fun With Haldi (27 Jan · 10:00 AM)', gu: 'ફન વીથ હલ્દી (૨૭ જાન્યુ. · સવારે ૧૦:૦૦)' },
    ],
  },
  rudraksh: {
    id: 'rudraksh',
    name: { en: 'Rudraksh Farm', gu: 'રૂદ્રાક્ષ ફાર્મ' },
    shortLabel: { en: 'Wedding Venue · Tarsamiya', gu: 'લગ્ન સ્થળ · તરસમિયા' },
    address: {
      en: 'Lane beside Kathiyawadi Point, Ring Road, Tarsamiya',
      gu: 'રિંગ રોડ કાઠિયાવાડી પોઈન્ટની બાજુના ખાંચામાં, તરસમિયા',
    },
    city: { en: 'Bhavnagar, Gujarat', gu: 'ભાવનગર, ગુજરાત' },
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Rudraksh+Farm+Ring+Road+Tarsamiya+Bhavnagar',
    eventsHosted: [
      { en: 'Haldi Lunch (27 Jan · 12:00 PM)', gu: 'હલ્દી ભોજન (૨૭ જાન્યુ. · બપોરે ૧૨:૦૦)' },
      { en: 'Sangeet Party Night (27 Jan · 7:00 PM)', gu: 'સંગીત પાર્ટી નાઈટ (૨૭ જાન્યુ. · સાંજે ૭:૦૦)' },
      { en: 'Hast Melap (28 Jan · 7:00 PM)', gu: 'હસ્ત મેળાપ (૨૮ જાન્યુ. · સાંજે ૭:૦૦)' },
    ],
  },
  jasoliya: {
    id: 'jasoliya',
    name: { en: 'Jasoliya Parivar no Madh', gu: 'જાસોલીયા પરિવારનો મઢ' },
    shortLabel: { en: 'Baraat Departure · Tarsamiya', gu: 'જાન પ્રસ્થાન · તરસમીયા' },
    address: {
      en: 'Jasoliya Parivar no Madh, Tarsamiya',
      gu: 'જાસોલીયા પરિવારનો મઢ, તરસમીયા',
    },
    city: { en: 'Bhavnagar, Gujarat', gu: 'ભાવનગર, ગુજરાત' },
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Tarsamiya+Bhavnagar+Gujarat',
    eventsHosted: [
      { en: 'Jaan Prasthan (28 Jan · 4:30 PM)', gu: 'જાન પ્રસ્થાન (૨૮ જાન્યુ. · બપોરે ૪:૩૦)' },
    ],
  },
};

export const WEDDING_DATA = {
  brand: {
    monogram: 'RM',
    familyHeading: { en: '|| Navapara Family ||', gu: '।। નવાપરા પરિવાર ।।' },
    sanskritTitle: { en: 'Shubh Vivah · Mangal Parinay', gu: 'શુભ-વિવાહ · મંગલ પરિણય' },
    dateBanner: { en: '27 – 28 January 2027', gu: 'તા. ૨૭ – ૨૮ જાન્યુઆરી ૨૦૨૭' },
    weddingDateDisplay: { en: 'Thursday, 28 January 2027', gu: 'તા. ૨૮-૦૧-૨૦૨૭, ગુરૂવાર' },
    hinduCalendar: { en: 'Samvat 2083 · Posh Vad 7', gu: 'સંવત ૨૦૮૩ · પોષ વદ ૭' },
    city: { en: 'Bhavnagar, Gujarat', gu: 'ભાવનગર, ગુજરાત' },
    countdownTargetIso: '2027-01-28T19:00:00+05:30',
  },

  nav: {
    home: { en: 'Shubh Patrika', gu: 'શુભ પત્રિકા' },
    homeShort: { en: 'Home', gu: 'મુખપૃષ્ઠ' },
    mandap: { en: 'Mandap Muhurat', gu: 'મંડપ મુહુર્ત' },
    mandapShort: { en: 'Mandap', gu: 'મંડપ' },
    haldi: { en: 'Fun With Haldi', gu: 'હલ્દી' },
    haldiShort: { en: 'Haldi', gu: 'હલ્દી' },
    sangeet: { en: 'Sangeet Sandhya', gu: 'સંગીત' },
    sangeetShort: { en: 'Sangeet', gu: 'સંગીત' },
    wedding: { en: 'Wedding Day', gu: 'શુભ લગ્ન' },
    weddingShort: { en: 'Wedding', gu: 'લગ્ન' },
    whatsapp: { en: 'WhatsApp OK', gu: 'WhatsApp સ્વીકાર' },
  },

  invocations: {
    primary: { en: '|| Shree Ganeshay Namah ||', gu: '।। શ્રી ગણેશાય નમઃ ।।' },
    deities: [
      { en: '|| Shree Mahakaliye Namah ||', gu: '।। શ્રી મહાકાળીયે નમઃ ।।' },
      { en: '|| Jayshree Punadada ||', gu: '।। જયશ્રી પુનાદાદા ।।' },
      { en: '|| Shree Mahalaxmi Namah ||', gu: '।। શ્રી મહાલક્ષ્મી નમઃ ।।' },
      { en: '|| Shreemate Venkateshaya Namah ||', gu: '।। શ્રીમતે વેંકટેશાય નમઃ ।।' },
    ],
    couplet: {
      en: '“Grace us with Riddhi & Siddhi, O Gaurinand Ganesha, and join us with your family to bless the newlyweds.”',
      gu: '“રીધ્ધી સિધ્ધી સહીત પધારજો ગૌરીનંદ ગણેશ, સહકુટુંબ સહીત પધારજો બ્રહ્માં વિષ્ણું મહેશ.”',
    },
    graceStatement: {
      en: 'By the boundless grace of Ishtadev Lord Shree Venkatesh Bhagwan and Kuldevis Maa Mahakali & Maa Mahalaxmi:',
      gu: 'અમારા ઈષ્ટદેવ શ્રી વેંકટેશ ભગવાન તથા કુળદેવી શ્રી મહાકાળી માં અને શ્રી મહાલક્ષ્મી માંની અસીમ કૃપાથી:',
    },
  },

  couple: {
    groom: {
      honorific: { en: 'Chi.', gu: 'ચિ.' },
      name: { en: 'Rushabh', gu: 'રૂષભ' },
      parentsLine: {
        en: 'Sou. Chetanaben & Shree Sumitbhai Anantray Navapara',
        gu: 'અ.સૌ. ચેતનાબેન તથા શ્રી સુમિતભાઈ અનંતરાય નવાપરા ના આત્મજ',
      },
    },
    bride: {
      honorific: { en: 'Chi.', gu: 'ચિ.' },
      name: { en: 'Manushi', gu: 'માનુષી' },
      parentsLine: {
        en: 'Sou. Madhviben & Shree Mukeshbhai Karshanbhai Patel',
        gu: 'અ.સૌ. માધવીબેન તથા શ્રી મુકેશભાઈ કરશનભાઈ પટેલ ની આત્મજા',
      },
      hometown: { en: 'Bharuch, Gujarat', gu: 'ભરૂચ નિવાસી' },
    },
  },

  family: {
    eldersHeading: {
      en: 'Snehadheen · With Blessings of Elders',
      gu: 'લી. સ્નેહાધીન · વડીલોના આશીર્વાદ સહ',
    },
    elders: [
      {
        left: { en: 'Late Anantray Balkrishna Navapara', gu: 'સ્વ. અનંતરાય બાલકૃષ્ણ નવાપરા' },
        right: { en: 'Smt. Indumatiben Anantray Navapara', gu: 'ગં.સ્વ. ઈન્દુમતીબેન અનંતરાય નવાપરા' },
      },
      {
        left: { en: 'Late Pravinchandra Balkrishna Navapara', gu: 'સ્વ. પ્રવિણચંદ્ર બાલકૃષ્ણ નવાપરા' },
        right: { en: 'Smt. Veenaben Pravinchandra Navapara', gu: 'ગં.સ્વ. વીણાબેન પ્રવિણચંદ્ર નવાપરા' },
      },
      {
        left: { en: 'Shree Rameshchandra Balkrishna Navapara', gu: 'શ્રી રમેશચંદ્ર બાલકૃષ્ણ નવાપરા' },
        right: { en: 'Smt. Geetaben Rameshchandra Navapara', gu: 'શ્રીમતી ગીતાબેન રમેશચંદ્ર નવાપરા' },
      },
    ],
    nimantrakHeading: { en: 'Nimantrak · Hosts', gu: 'નિમંત્રક' },
    nimantrakNames: [
      { en: 'Late Anantray Balkrishna Navapara', gu: 'સ્વ. અનંતરાય બાલકૃષ્ણ નવાપરા' },
      { en: 'Smt. Indumatiben Anantray Navapara', gu: 'ગં.સ્વ. ઈન્દુમતીબેન અનંતરાય નવાપરા' },
    ],
    residenceAddress: {
      en: 'Plot No. 51, Bala Hanuman Park, Airport Road, Bhavnagar',
      gu: 'પ્લોટ નં. ૫૧, બાલા હનુમાન પાર્ક, એરપોર્ટ રોડ, ભાવનગર.',
    },
    phones: [
      { display: '+91 94291 64569', guDisplay: '૯૪૨૯૧૬૪૫૬૯', raw: '919429164569' },
      { display: '+91 94271 48687', guDisplay: '૯૪૨૭૧૪૮૬૮૭', raw: '919427148687' },
    ],
    firmsHeading: { en: 'Family Firms', gu: 'ફર્મ' },
    firms: [
      { en: 'Shreeji Enterprise', gu: 'શ્રીજી એન્ટરપ્રાઈઝ' },
      { en: 'Vinayak Enterprise', gu: 'વિનાયક એન્ટરપ્રાઈઝ' },
    ],
    sangeetHostsHeading: {
      en: 'Aagaman na Abhilashi · Warmly Hosted By',
      gu: 'આગમનના અભિલાષી',
    },
    sangeetHosts: [
      { en: 'Pratik Anantray Navapara', gu: 'પ્રતિક અનંતરાય નવાપરા' },
      { en: 'Kajalben Pratikbhai Navapara', gu: 'કાજલબેન પ્રતિકભાઈ નવાપરા' },
      { en: 'Janam Pratikbhai Navapara', gu: 'જનમ પ્રતિકભાઈ નવાપરા' },
    ],
  },

  digitalInviteNote: {
    eyebrow: {
      en: 'Navapara Family · Awaiting Your Arrival',
      gu: 'નવાપરા પરીવાર · આપના આગમનની પ્રતિક્ષામાં..',
    },
    title: {
      en: 'WhatsApp Confirmation · Reply "OK"',
      gu: 'ડિઝીટલ આમંત્રણ · WhatsApp સ્વીકાર',
    },
    quote: {
      en: '“We are sending this invitation via WhatsApp—please consider it as warm as meeting in person. Kindly confirm your attendance by replying ‘OK’ on WhatsApp.”',
      gu: '“વોટ્સએપ દ્વારા મોકલી રહ્યા છીએ... તો આ આમંત્રણ ને રૂબરૂ મળ્યા તુલ્ય સમજી અંતરના આશિર્વાદ આપવા જરૂરથી પધારશો... આ કાર્ડ વાંચી ‘OK’ નો મેસેજ કરવા નમ્ર વિનંતી.”',
    },
  },

  ceremonies: [
    {
      id: 'mandap',
      route: '/mandap-muhurat',
      title: { en: 'Mandap Muhurat', gu: 'મંડપ મુહુર્ત' },
      subtitle: {
        en: 'Morning Temple Kalash & Sacred Canopy',
        gu: 'મંડપ સ્થાપના અને ગણેશ પૂજન',
      },
      tagline: {
        en: 'A serene dawn invocation with mango leaves, brass kalash, and elders’ blessings.',
        gu: 'મંગલ સવારના શુભ મુહુર્તે કળશ સ્થાપના અને વડીલોના આશીર્વાદ.',
      },
      dayLabel: { en: 'Day 1 · 8:30 AM', gu: 'દિવસ ૧ · સવારે ૮:૩૦' },
      date: { en: 'Wednesday, 27 January 2027', gu: 'બુધવાર, તા. ૨૭-૦૧-૨૦૨૭' },
      hinduTithi: { en: 'Posh Vad Chhath · Samvat 2083', gu: 'પોષ વદ છઠ · સંવત ૨૦૮૩' },
      time: { en: '8:30 AM', gu: 'સવારે ૮:૩૦ કલાકે' },
      venueName: VENUES.residence.name,
      venueAddress: {
        en: `${VENUES.residence.address.en}, Bhavnagar`,
        gu: `${VENUES.residence.address.gu}, ભાવનગર`,
      },
      mapUrl: VENUES.residence.mapUrl,
      calendarUrl: buildGoogleCalendarUrl({
        title: 'Mandap Muhurat – Rushabh & Manushi',
        startUtc: '20270127T030000Z',
        endUtc: '20270127T043000Z',
        location: `${VENUES.residence.address.en}, Bhavnagar`,
        details: 'Mandap Muhurat ceremony of Chi. Rushabh & Chi. Manushi at Navapara Residence.',
      }),
      rituals: [
        {
          title: { en: 'Ganesh Sthapana & Kalash Puja', gu: 'શ્રી ગણેશ સ્થાપના અને કળશ પૂજન' },
          timeOrOrder: { en: '8:30 AM', gu: 'સવારે ૮:૩૦' },
          description: {
            en: 'Welcoming Lord Ganesha with mango leaves, vermilion, and sacred hymns.',
            gu: 'આસોપાલવના તોરણ, કળશ અને મંગલ ગાન સાથે ગણપતિ દાદાનું સ્વાગત.',
          },
        },
        {
          title: { en: 'Manek Stambh Consecration', gu: 'માણેક સ્તંભ રોપણ' },
          timeOrOrder: { en: '9:00 AM', gu: 'સવારે ૯:૦૦' },
          description: {
            en: 'Worshipping the auspicious mandap pillar with kumkum, turmeric, and flowers.',
            gu: 'કંકુ, હળદર અને પુષ્પોથી પવિત્ર મંડપ સ્તંભનું પૂજન.',
          },
        },
        {
          title: { en: 'Grah Shanti & Prasad', gu: 'ગ્રહ શાંતિ અને પ્રસાદ' },
          timeOrOrder: { en: '9:30 AM', gu: 'સવારે ૯:૩૦' },
          description: {
            en: 'Vedic blessings for harmony before transitioning straight into Fun With Haldi.',
            gu: 'શાંતિ પાઠ અને વડીલોના આશીર્વાદ બાદ હલ્દી ઉત્સવ.',
          },
        },
      ],
      highlights: [
        { en: 'Mango-leaf toran & brass Kalash sthapana', gu: 'આસોપાલવ તોરણ અને કળશ સ્થાપના' },
        { en: 'Sacred morning puja at Navapara home', gu: 'નિવાસ સ્થાને પવિત્ર સવારનું પૂજન' },
      ],
      attire: {
        forHer: {
          en: 'Bandhani, Patola, or red-gold traditional silk saree',
          gu: 'બાંધણી, પટોળું અથવા લાલ-સોનેરી સિલ્ક સાડી',
        },
        forHim: {
          en: 'Saffron or ivory silk kurta with traditional bandi',
          gu: 'કેસરી કે આઈવરી સિલ્ક કુર્તા-પાયજામા અને બંડી',
        },
        palette: [
          { name: { en: 'Emerald', gu: 'પન્ના લીલો' }, hex: '#0F5132' },
          { name: { en: 'Temple Red', gu: 'સિંદૂર લાલ' }, hex: '#8B1E2B' },
          { name: { en: 'Brass Gold', gu: 'સોનેરી' }, hex: '#C9962C' },
        ],
      },
    },
    {
      id: 'haldi',
      route: '/haldi',
      title: { en: 'Fun With Haldi', gu: 'ફન વીથ હલ્દી' },
      subtitle: {
        en: 'Sunlit Turmeric, Marigold & Afternoon Feast',
        gu: 'હળદર, ફૂલોની હોળી અને બપોરનું ભોજન',
      },
      tagline: {
        en: 'Golden haldi splashes, rose petals, dholak beats, and a warm wedding lunch.',
        gu: 'પીળી હળદર, ગુલાબની પાંખડીઓ, ઢોલકના તાલ અને સ્નેહભર્યું ભોજન.',
      },
      dayLabel: { en: 'Day 1 · 10:00 AM', gu: 'દિવસ ૧ · સવારે ૧૦:૦૦' },
      date: { en: 'Wednesday, 27 January 2027', gu: 'બુધવાર, તા. ૨૭-૦૧-૨૦૨૭' },
      hinduTithi: { en: 'Posh Vad Chhath · Samvat 2083', gu: 'પોષ વદ છઠ · સંવત ૨૦૮૩' },
      time: { en: '10:00 AM', gu: 'સવારે ૧૦:૦૦ કલાકે' },
      secondaryTiming: {
        en: 'Warmly Invited for Wedding Lunch at 12:00 PM at Rudraksh Farm',
        gu: 'આપશ્રી ને જમવા પધારશોજી — બપોરે ૧૨:૦૦ કલાકે લગ્ન સ્થળે (રૂદ્રાક્ષ ફાર્મ)',
      },
      venueName: {
        en: 'Residence (10 AM) · Lunch at Rudraksh Farm (12 PM)',
        gu: 'નિવાસ સ્થાને (૧૦:૦૦) · ભોજન: રૂદ્રાક્ષ ફાર્મ (૧૨:૦૦)',
      },
      venueAddress: {
        en: `${VENUES.rudraksh.name}, ${VENUES.rudraksh.address.en}`,
        gu: `${VENUES.rudraksh.name.gu}, ${VENUES.rudraksh.address.gu}`,
      },
      mapUrl: VENUES.rudraksh.mapUrl,
      calendarUrl: buildGoogleCalendarUrl({
        title: 'Fun With Haldi & Lunch – Rushabh & Manushi',
        startUtc: '20270127T043000Z',
        endUtc: '20270127T080000Z',
        location: `${VENUES.rudraksh.name.en}, Tarsamiya, Bhavnagar`,
        details: 'Fun With Haldi at 10:00 AM, followed by Wedding Lunch at 12:00 PM at Rudraksh Farm.',
      }),
      rituals: [
        {
          title: { en: 'Pithi & Turmeric Blessing', gu: 'પીઠી અને હળદર વિધિ' },
          timeOrOrder: { en: '10:00 AM', gu: 'સવારે ૧૦:૦૦' },
          description: {
            en: 'Elders bless the groom with fragrant turmeric, sandalwood, and rosewater.',
            gu: 'વડીલો દ્વારા ચંદન, ગુલાબજળ અને શુભ હળદરના આશીર્વાદ.',
          },
        },
        {
          title: { en: 'Phoolon Ki Holi & Dholak Beats', gu: 'ફૂલોની હોળી અને ઢોલક ગીત' },
          timeOrOrder: { en: '10:45 AM', gu: 'સવારે ૧૦:૪૫' },
          description: {
            en: 'Marigold & rose showers accompanied by joyous Gujarati wedding songs.',
            gu: 'ગલગોટા અને ગુલાબની પાંખડીઓ સાથે મધુર લગ્નગીતો.',
          },
        },
        {
          title: { en: 'Celebratory Afternoon Lunch', gu: 'સ્નેહભર્યું બપોરનું ભોજન' },
          timeOrOrder: { en: '12:00 PM · Rudraksh Farm', gu: 'બપોરે ૧૨:૦૦ · રૂદ્રાક્ષ ફાર્મ' },
          description: {
            en: 'Warmly proceed to the wedding venue for a grand midday feast.',
            gu: 'બપોરે ૧૨:૦૦ કલાકે લગ્ન સ્થળ રૂદ્રાક્ષ ફાર્મ ખાતે જમવા પધારશોજી.',
          },
        },
      ],
      highlights: [
        { en: 'Marigold & rose petal shower celebration', gu: 'ગલગોટા અને ગુલાબની પાંખડીઓનો વરસાદ' },
        { en: '12:00 PM Wedding Lunch at Rudraksh Farm', gu: 'બપોરે ૧૨:૦૦ કલાકે રૂદ્રાક્ષ ફાર્મમાં ભોજન' },
      ],
      attire: {
        forHer: {
          en: 'Sunny yellow floral lehenga or kurti with mogra flower jewellery',
          gu: 'પીળો ફ્લોરલ ચણિયાચોળી કે કુર્તી અને ફૂલોના ઘરેણાં',
        },
        forHim: {
          en: 'Mustard yellow or cream floral kurta with white pyjama',
          gu: 'પીળો અથવા ક્રીમ ફ્લોરલ કુર્તો અને સફેદ પાયજામો',
        },
        palette: [
          { name: { en: 'Turmeric', gu: 'હળદર પીળો' }, hex: '#F4B41A' },
          { name: { en: 'Marigold', gu: 'ગલગોટા' }, hex: '#EA580C' },
          { name: { en: 'Rose Pink', gu: 'ગુલાબી' }, hex: '#DB2777' },
          { name: { en: 'Leaf Green', gu: 'લીલો' }, hex: '#157347' },
        ],
      },
    },
    {
      id: 'sangeet',
      route: '/sangeet',
      title: { en: 'Sangeet Party Night', gu: 'સંગીત પાર્ટી નાઈટ' },
      subtitle: {
        en: 'Black-Tie Western Night, Light & Sound Stage',
        gu: 'વેસ્ટર્ન પાર્ટી નાઈટ, લાઈટ એન્ડ સાઉન્ડ અને પાયરો',
      },
      tagline: {
        en: 'Under concert spotlights & skyshots—black tuxedos, gold-ivory couture, Pyro & DJ beats!',
        gu: 'લાઈટ-સાઉન્ડ સ્ટેજ, પાયરો, સ્કાયશોટ્સ અને વર-વધૂ સ્પેશિયલ ડાન્સ.',
      },
      dayLabel: { en: 'Day 1 · 7:00 PM Night', gu: 'દિવસ ૧ · સાંજે ૭:૦૦' },
      date: { en: 'Wednesday, 27 January 2027', gu: 'બુધવાર, તા. ૨૭-૦૧-૨૦૨૭' },
      hinduTithi: { en: 'Posh Vad Chhath · Samvat 2083', gu: 'પોષ વદ છઠ · સંવત ૨૦૮૩' },
      time: { en: '7:00 PM Onwards', gu: 'સાંજે ૭:૦૦ કલાકે' },
      venueName: VENUES.rudraksh.name,
      venueAddress: {
        en: `${VENUES.rudraksh.address.en}, Bhavnagar`,
        gu: `${VENUES.rudraksh.address.gu}, ભાવનગર`,
      },
      mapUrl: VENUES.rudraksh.mapUrl,
      calendarUrl: buildGoogleCalendarUrl({
        title: 'Sangeet Party Night – Rushabh & Manushi',
        startUtc: '20270127T133000Z',
        endUtc: '20270127T173000Z',
        location: `${VENUES.rudraksh.name.en}, Ring Road, Tarsamiya, Bhavnagar`,
        details: 'Western Party Night Sangeet with Light & Sound Stage, Pyro & Skyshots at Rudraksh Farm.',
      }),
      rituals: [
        {
          title: { en: 'Red Carpet & Spotlight Arrival', gu: 'રેડ કાર્પેટ અને સ્પોટલાઈટ એન્ટ્રી' },
          timeOrOrder: { en: '7:00 PM', gu: 'સાંજે ૭:૦૦' },
          description: {
            en: 'Live acoustic cocktail lounge, moving-head lights & glittering disco ball welcome.',
            gu: 'લાઈવ મ્યુઝિક, સ્પોટલાઈટ્સ અને મિરર-બોલ ગ્લો સાથે ભવ્ય સ્વાગત.',
          },
        },
        {
          title: { en: 'Dulha-Dulhan Western Party Dance', gu: 'વર-વધૂ સ્પેશિયલ પાર્ટી ડાન્સ' },
          timeOrOrder: { en: '8:15 PM', gu: 'રાત્રે ૮:૧૫' },
          description: {
            en: 'Rushabh in tailored black tuxedo & Manushi in gold-based ivory couture amidst cold pyro fountains.',
            gu: 'બ્લેક ટક્સીડો અને ગોલ્ડ-આઈવરી આઉટફિટમાં વર-વધૂનો સ્પેશિયલ ડાન્સ અને કોલ્ડ પાયરો.',
          },
        },
        {
          title: { en: 'DJ Sets, Garba & Skyshots Finale', gu: 'ડીજે નાઈટ, ગરબા અને સ્કાયશોટ્સ' },
          timeOrOrder: { en: '9:30 PM Onwards', gu: 'રાત્રે ૯:૩૦ થી' },
          description: {
            en: 'High-energy dance floor, concert beats & aerial skyshots over Rudraksh Farm.',
            gu: 'ડીજેના તાલે ડાન્સ, ગરબા અને આકાશી સ્કાયશોટ્સ ફિનાલે.',
          },
        },
      ],
      highlights: [
        { en: 'Night Light & Sound stage with cold pyro & skyshots', gu: 'રાત્રિ લાઈટ-સાઉન્ડ સ્ટેજ, પાયરો અને સ્કાયશોટ્સ' },
        { en: 'Black tuxedo & gold-ivory Western Party theme', gu: 'બ્લેક ટક્સીડો અને ગોલ્ડ-આઈવરી વેસ્ટર્ન પાર્ટી થીમ' },
      ],
      attire: {
        forHer: {
          en: 'Gold-based ivory evening gown, champagne shimmer saree or couture dress',
          gu: 'ગોલ્ડ-આઈવરી ઈવનિંગ ગાઉન અથવા શેમ્પેઈન શિમર આઉટફિટ',
        },
        forHim: {
          en: 'Tailored black tuxedo, crisp ivory shirt & bow tie',
          gu: 'બ્લેક ટક્સીડો, આઈવરી શર્ટ અને બો-ટાઈ',
        },
        palette: [
          { name: { en: 'Black Tuxedo', gu: 'બ્લેક ટક્સીડો' }, hex: '#111827' },
          { name: { en: 'Champagne Gold', gu: 'શેમ્પેઈન ગોલ્ડ' }, hex: '#C9A76A' },
          { name: { en: 'Silk Ivory', gu: 'આઈવરી' }, hex: '#F8F5EC' },
          { name: { en: 'Midnight Rose', gu: 'રોઝ ગોલ્ડ' }, hex: '#7A2E3A' },
        ],
      },
    },
    {
      id: 'wedding',
      route: '/wedding',
      title: { en: 'Wedding Day', gu: 'માંગલ પરિણય · શુભ લગ્ન' },
      subtitle: {
        en: 'Royal Baraat, Fireshow, Varmala & Hast Melap',
        gu: 'શાહી જાન પ્રસ્થાન, આતશબાજી, વરમાળા અને હસ્ત મેળાપ',
      },
      tagline: {
        en: 'Royal elephants, decorated horses, grand fireworks, Varmala & sacred Hast Melap.',
        gu: 'હાથી-ઘોડા, ભવ્ય આતશબાજી, વરમાળા અને પવિત્ર હસ્ત મેળાપના સાત ફેરા.',
      },
      dayLabel: { en: 'Day 2 · Grand Finale', gu: 'દિવસ ૨ · શુભ લગ્ન' },
      date: { en: 'Thursday, 28 January 2027', gu: 'ગુરૂવાર, તા. ૨૮-૦૧-૨૦૨૭' },
      hinduTithi: { en: 'Samvat 2083 · Posh Vad 7', gu: 'સંવત ૨૦૮૩ · પોષ વદ ૭' },
      time: { en: 'Jaan 4:30 PM · Hast Melap 7:00 PM', gu: 'જાન ૪:૩૦ · હસ્ત મેળાપ ૭:૦૦' },
      secondaryTiming: {
        en: 'Jaan from Jasoliya Parivar no Madh (4:30 PM) → Hast Melap at Rudraksh Farm (7:00 PM)',
        gu: 'જાન પ્રસ્થાન: જાસોલીયા પરિવારનો મઢ (૪:૩૦) → હસ્ત મેળાપ: રૂદ્રાક્ષ ફાર્મ (૭:૦૦)',
      },
      venueName: {
        en: 'Jasoliya Parivar no Madh → Rudraksh Farm',
        gu: 'જાસોલીયા પરિવારનો મઢ → રૂદ્રાક્ષ ફાર્મ',
      },
      venueAddress: {
        en: `${VENUES.rudraksh.address.en}, Bhavnagar`,
        gu: `${VENUES.rudraksh.address.gu}, ભાવનગર`,
      },
      mapUrl: VENUES.rudraksh.mapUrl,
      calendarUrl: buildGoogleCalendarUrl({
        title: 'Wedding Day (Jaan & Hast Melap) – Rushabh & Manushi',
        startUtc: '20270128T110000Z',
        endUtc: '20270128T173000Z',
        location: `${VENUES.rudraksh.name.en}, Tarsamiya, Bhavnagar`,
        details: 'Jaan Prasthan at 4:30 PM from Jasoliya Parivar no Madh, followed by Hast Melap at 7:00 PM at Rudraksh Farm.',
      }),
      rituals: [
        {
          title: { en: 'Jaan Prasthan (Royal Baraat)', gu: 'જાન પ્રસ્થાન (શાહી બારાત)' },
          timeOrOrder: { en: '4:30 PM · Jasoliya Madh', gu: 'બપોરે ૪:૩૦ · જાસોલીયા મઢ' },
          description: {
            en: 'Decorated horses, royal elephants, dhol & joyous baraat departure.',
            gu: 'શણગારેલા હાથી-ઘોડા અને બેન્ડવાજા સાથે ભવ્ય જાન પ્રસ્થાન.',
          },
        },
        {
          title: { en: 'Grand Fireshow & Varmala', gu: 'આતશબાજી અને વરમાળા વિધિ' },
          timeOrOrder: { en: '6:15 PM · Rudraksh Farm', gu: 'સાંજે ૬:૧૫ · રૂદ્રાક્ષ ફાર્મ' },
          description: {
            en: 'Illuminated palace entrance as Rushabh & Manushi exchange floral garlands.',
            gu: 'આકાશી આતશબાજી વચ્ચે વર-વધૂની ભવ્ય વરમાળા.',
          },
        },
        {
          title: { en: 'Hast Melap & Kanyadaan', gu: 'હસ્ત મેળાપ અને કન્યાદાન' },
          timeOrOrder: { en: '7:00 PM · Auspicious Muhurat', gu: 'સાંજે ૭:૦૦ · શુભ મુહુર્ત' },
          description: {
            en: 'Joining of sacred hands under Vedic chants at Rudraksh Farm.',
            gu: 'વેદોક્ત મંત્રોચ્ચાર સાથે પવિત્ર હસ્ત મેળાપ.',
          },
        },
        {
          title: { en: 'Mangal Pheras & Aashirvad', gu: 'મંગળ ફેરા અને આશીર્વાદ' },
          timeOrOrder: { en: '7:45 PM Onwards', gu: 'સાંજે ૭:૪૫ થી' },
          description: {
            en: 'Four sacred Gujarati rounds around Agni & eternal blessings from elders.',
            gu: 'પવિત્ર અગ્નિની સાક્ષીએ મંગળ ફેરા અને વડીલોના આશીર્વાદ.',
          },
        },
      ],
      highlights: [
        { en: '4:30 PM Jaan from Jasoliya Parivar no Madh', gu: 'બપોરે ૪:૩૦ કલાકે જાસોલીયા પરિવારના મઢથી જાન' },
        { en: '7:00 PM Hast Melap at Rudraksh Farm', gu: 'સાંજે ૭:૦૦ કલાકે રૂદ્રાક્ષ ફાર્મ ખાતે હસ્ત મેળાપ' },
      ],
      attire: {
        forHer: {
          en: 'Panetar, Gharchola, Banarasi silk saree or royal bridal lehenga',
          gu: 'પાનેતર, ઘરચોળું, બનારસી સાડી કે રોયલ લહેંગા',
        },
        forHim: {
          en: 'Ivory or emerald royal sherwani with safa & stole',
          gu: 'શાહી શેરવાની, સાફો અને કલાત્મક સ્ટોલ',
        },
        palette: [
          { name: { en: 'Sindoor Red', gu: 'સિંદૂર લાલ' }, hex: '#8B1E2B' },
          { name: { en: 'Royal Emerald', gu: 'શાહી લીલો' }, hex: '#0F5132' },
          { name: { en: 'Zari Gold', gu: 'ઝરી સોનેરી' }, hex: '#C9962C' },
          { name: { en: 'Silk Ivory', gu: 'ક્રીમ' }, hex: '#FCF8F0' },
        ],
      },
    },
  ] satisfies CeremonyConfig[],
};
