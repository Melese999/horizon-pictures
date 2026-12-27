import type { Category, Locale } from './types'

export const LOCALES: Locale[] = ['en', 'am']

export function isLocale(value: string): value is Locale {
  return value === 'en' || value === 'am'
}

export function localeFromPath(pathname: string): Locale {
  return pathname === '/am' || pathname.startsWith('/am/') ? 'am' : 'en'
}

export function stripLocale(pathname: string) {
  if (pathname === '/am') return '/'
  if (pathname.startsWith('/am/')) return pathname.slice(3) || '/'
  return pathname
}

export function localePath(locale: Locale, path: string) {
  const clean = path.startsWith('/') ? path : `/${path}`
  if (locale === 'en') return clean
  return clean === '/' ? '/am' : `/am${clean}`
}

export function switchLocalePath(pathname: string, next: Locale) {
  return localePath(next, stripLocale(pathname))
}

type Dict = {
  nav: Record<string, string>
  cta: Record<string, string>
  home: Record<string, string>
  about: Record<string, string>
  services: Record<string, string>
  work: Record<string, string>
  watch: Record<string, string>
  news: Record<string, string>
  contact: Record<string, string>
  studio: Record<string, string>
  legal: Record<string, string>
  footer: Record<string, string>
  groups: Record<string, string>
  categories: Record<Category, string>
  process: { step: string; title: string; text: string }[]
  missing: Record<string, string>
}

export const DICT: Record<Locale, Dict> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      work: 'Our Work',
      watch: 'Watch',
      news: 'News',
      contact: 'Contact',
      studio: 'Studio facts',
      skip: 'Skip to content',
      menu: 'Menu',
    },
    cta: {
      start: 'Start a project',
      work: 'See our work',
      allWork: 'View all work',
      allServices: 'All services',
      about: 'About the studio',
      quote: 'Request a quote',
      watch: 'Watch films',
      news: 'All news',
      read: 'Read more',
      backWork: 'Back to work',
      likeThis: 'Start a project like this',
      next: 'Next project',
    },
    home: {
      kicker: 'Horizon Pictures',
      title: 'Beyond the frame.',
      titleEm: 'Into the story.',
      lede: 'Television, commercials, live events, and photography for broadcasters, organizations, and families.',
      offeringsKicker: 'Offerings',
      offeringsTitle: 'Four ways we cover a story.',
      workKicker: 'Selected work',
      workTitle: 'Sitcoms, ceremonies, campaigns, and live rooms.',
      proofKicker: 'Studio',
      newsKicker: 'News',
      newsTitle: 'Notes from the floor and the field.',
      watchKicker: 'Watch',
      watchTitle: 'Films that hold on a large screen.',
      studioKicker: 'The studio',
      studioTitle: 'Built for television, institutions, and the days families keep.',
      studioLede:
        'Horizon Pictures produces sitcoms, documentaries, commercials, concerts, live streams, and photography. Organizations receive a named delivery list. Families receive the ceremony as it happened.',
    },
    about: {
      kicker: 'About us',
      title: 'A production house for screens, stages, and ceremonies.',
      approachTitle: 'Prepared for broadcasters and large organizations.',
      approach:
        'Horizon Pictures works with television, institutions, brands, and families. Sitcom floors, conferences, shimigilna, graduations, concerts, and product campaigns are planned with the same discipline: a written brief, a named crew, and a delivery list that matches the platforms.',
      vision: 'Vision',
      mission: 'Mission',
      values: 'Values',
      teamKicker: 'The team',
      teamTitle: 'The people who keep a production calm.',
      facts: 'Studio facts',
    },
    services: {
      kicker: 'Services',
      title: 'Television, events, photography, and live coverage.',
      lede: 'Each offering can be booked on its own or as part of a larger production. The four groups below hold the full studio range.',
      processKicker: 'Process',
      processTitle: 'From brief to broadcast-ready delivery.',
      jump: 'Jump to a group',
      includes: 'What you receive',
      book: 'Request this',
      offerings: 'offerings',
      ctaTitle: 'Ready when the date is.',
      ctaLede: 'Share the organization, the offering, and the day. We reply with a production shape and a quote.',
    },
    work: {
      kicker: 'Our work',
      title: 'Sitcoms, events, films, and photographs.',
      lede: 'Filter by offering. Open a project to swipe through its photographs and films.',
      all: 'All',
      empty: 'No published work in this offering yet. Ask the studio for a reel.',
      count: 'projects',
      countOne: 'project',
      close: 'Close',
      previous: 'Previous',
      nextMedia: 'Next',
      of: 'of',
      swipe: 'Swipe or use the arrows',
      photo: 'photograph',
      photos: 'photographs',
      video: 'video',
      videos: 'videos',
      media: 'Project media',
      emptyMedia: 'No photographs or videos are published for this project yet.',
      openProject: 'Open project page',
    },
    watch: {
      kicker: 'Watch',
      title: 'Films from the studio floor and the field.',
      lede: 'Open a project to play its films and swipe through the stills. Each film is labeled with the client, the year, and the offering.',
      empty: 'No films are published yet.',
      play: 'Play film',
    },
    news: {
      kicker: 'News',
      title: 'Studio notes, productions, and announcements.',
      lede: 'Updates from Horizon Pictures. Sample posts can be replaced in the studio desk.',
      empty: 'No news is published yet.',
    },
    contact: {
      kicker: 'Contact us',
      title: 'Tell us the organization, the offering, and the date.',
      lede: 'Broadcasters, institutions, brands, and families can request any studio offering. Share the brief, the place, and the delivery you need.',
      studio: 'Studio',
      note: 'For multi-day television, conferences, and live streams, include the venue, the audience size, and the platforms that must receive the master.',
      name: 'Name',
      organization: 'Organization',
      organizationHint: 'Company, institution, or family name',
      email: 'Email',
      phone: 'Phone',
      service: 'Service',
      date: 'Date',
      details: 'Project details',
      detailsHint: 'What are we producing, where, and for which audience?',
      send: 'Send request',
      sending: 'Sending…',
      sentTitle: 'Request received.',
      sentBody: 'Thank you. We will reply with a production shape and a quote.',
      error: 'Could not send.',
    },
    studio: {
      kicker: 'Studio facts',
      title: 'Horizon Pictures, in brief.',
      what: 'What Horizon Pictures is',
      offerings: 'Offerings',
      contact: 'Contact',
      facts: 'Key facts',
    },
    legal: {
      privacyKicker: 'Privacy',
      privacyTitle: 'How this site handles a brief.',
      privacyBody:
        'The contact form stores a request on this studio site so the team can reply. If you email, call, or message the studio, that message is used only to respond about the project.',
      termsKicker: 'Terms',
      termsTitle: 'Using this studio site.',
      termsBody:
        'Work shown here includes sample portfolio material until the studio replaces it. A real booking starts with a written brief, a quote, and a delivery list agreed before production.',
    },
    footer: {
      tag: 'Beyond the frame. Into the story.',
      blurb: 'Television, live events, and photography for organizations and the public.',
      explore: 'Explore',
      legal: 'Legal',
      contact: 'Contact',
      privacy: 'Privacy',
      terms: 'Terms',
      rights: 'All rights reserved.',
      developed: 'Developed by AM Digital',
    },
    groups: {
      television: 'Television',
      events: 'Live events',
      photography: 'Photography',
      films: 'Films',
      televisionDetail: 'Sitcoms, podcasts, and live streams with a controlled floor and a clean master.',
      eventsDetail: 'Conferences, concerts, and ceremonies covered in stills and film.',
      photographyDetail: 'Portraits, products, and celebration stills a family or brand can publish.',
      filmsDetail: 'Commercials, documentaries, music videos, and short films with a directed finish.',
    },
    categories: {
      'Event Photography': 'Event Photography',
      Sitcoms: 'Sitcoms',
      'Podcast Production': 'Podcast Production',
      'Birthday Photography': 'Birthday Photography',
      'Graduation Photography': 'Graduation Photography',
      'Shimigilna Coverage': 'Shimigilna Coverage',
      'Social Media Videos': 'Social Media Videos',
      'Live Streaming': 'Live Streaming',
      'Documentary Films': 'Documentary Films',
      'Music Videos': 'Music Videos',
      'TV Commercials': 'TV Commercials',
      'Product Photography': 'Product Photography',
      'Short Films': 'Short Films',
      'Concert Coverage': 'Concert Coverage',
      'Behind the Scenes': 'Behind the Scenes',
    },
    process: [
      {
        step: '01',
        title: 'Brief',
        text: 'We lock the audience, the platforms, the date, and the one thing the work must make people understand.',
      },
      {
        step: '02',
        title: 'Plan',
        text: 'Crew, locations, permissions, shot list, and delivery formats are written down before anyone unpacks a camera.',
      },
      {
        step: '03',
        title: 'Produce',
        text: 'Studio, stage, or location. Television, ceremony, concert, or campaign, the coverage stays directed and calm.',
      },
      {
        step: '04',
        title: 'Deliver',
        text: 'Grade, sound, selects, and masters arrive named, sized, and ready for broadcast, archive, or publication.',
      },
    ],
    missing: {
      kicker: 'Missing page',
      title: 'That page is not on this site.',
      home: 'Back home',
    },
  },
  am: {
    nav: {
      home: 'መነሻ',
      about: 'ስለ እኛ',
      services: 'አገልግሎቶች',
      work: 'ስራዎቻችን',
      watch: 'ይመልከቱ',
      news: 'ዜና',
      contact: 'ያግኙን',
      studio: 'የስቱዲዮ መረጃ',
      skip: 'ወደ ይዘት ዝለል',
      menu: 'ማውጫ',
    },
    cta: {
      start: 'ፕሮጀክት ይጀምሩ',
      work: 'ስራዎቻችንን ይመልከቱ',
      allWork: 'ሁሉንም ስራዎች',
      allServices: 'ሁሉንም አገልግሎቶች',
      about: 'ስለ ስቱዲዮው',
      quote: 'ዋጋ ይጠይቁ',
      watch: 'ፊልሞችን ይመልከቱ',
      news: 'ሁሉንም ዜና',
      read: 'ተጨማሪ ያንብቡ',
      backWork: 'ወደ ስራዎች ተመለስ',
      likeThis: 'እንደዚህ ያለ ፕሮጀክት ይጀምሩ',
      next: 'ቀጣይ ፕሮጀክት',
    },
    home: {
      kicker: 'ሆራይዘን ፒክቸርስ',
      title: 'ከፍሬሙ ባሻገር።',
      titleEm: 'ወደ ታሪኩ።',
      lede: 'ለአሰራጮች፣ ለተቋማት እና ለቤተሰቦች ቴሌቪዥን፣ ማስታወቂያ፣ የቀጥታ ዝግጅቶች እና ፎቶግራፍ።',
      offeringsKicker: 'አገልግሎቶች',
      offeringsTitle: 'ታሪክን የምንሸፍንባቸው አራት መንገዶች።',
      workKicker: 'የተመረጡ ስራዎች',
      workTitle: 'ሲትኮሞች፣ ሥነ ሥርዓቶች፣ ዘመቻዎች እና የቀጥታ ክፍሎች።',
      proofKicker: 'ስቱዲዮ',
      newsKicker: 'ዜና',
      newsTitle: 'ከስቱዲዮው ወለል እና ከመስክ ማስታወሻዎች።',
      watchKicker: 'ይመልከቱ',
      watchTitle: 'በትልቅ ማያ የሚቆዩ ፊልሞች።',
      studioKicker: 'ስቱዲዮው',
      studioTitle: 'ለቴሌቪዥን፣ ለተቋማት እና ቤተሰቦች ለሚያስቀምጧቸው ቀናት የተሰራ።',
      studioLede:
        'ሆራይዘን ፒክቸርስ ሲትኮም፣ ዶክመንተሪ፣ ማስታወቂያ፣ ኮንሰርት፣ የቀጥታ ስርጭት እና ፎቶግራፍ ያዘጋጃል። ተቋማት የተሰየመ የማድረስ ዝርዝር ያገኛሉ። ቤተሰቦች ሥነ ሥርዓቱን እንደተከሰተ ይቀበላሉ።',
    },
    about: {
      kicker: 'ስለ እኛ',
      title: 'ለማያ፣ ለመድረክ እና ለሥነ ሥርዓት የተሰራ የፕሮዳክሽን ቤት።',
      approachTitle: 'ለአሰራጮች እና ለትላልቅ ተቋማት ዝግጁ።',
      approach:
        'ሆራይዘን ፒክቸርስ ከቴሌቪዥን፣ ከተቋማት፣ ከብራንዶች እና ከቤተሰቦች ጋር ይሰራል። የሲትኮም ወለል፣ ኮንፈረንስ፣ ሽምግልና፣ ምረቃ፣ ኮንሰርት እና የምርት ዘመቻ በአንድ ዲሲፕሊን ይታቀዳሉ፦ የተጻፈ ብሪፍ፣ የተሰየመ ቡድን እና ከመድረኮቹ ጋር የሚስማማ የማድረስ ዝርዝር።',
      vision: 'ራዕይ',
      mission: 'ተልዕኮ',
      values: 'እሴቶች',
      teamKicker: 'ቡድኑ',
      teamTitle: 'ፕሮዳክሽንን የሚያረጋጉ ሰዎች።',
      facts: 'የስቱዲዮ መረጃ',
    },
    services: {
      kicker: 'አገልግሎቶች',
      title: 'ቴሌቪዥን፣ ዝግጅቶች፣ ፎቶግራፍ እና የቀጥታ ሽፋን።',
      lede: 'እያንዳንዱ አገልግሎት ብቻውን ወይም ከሰፊ ፕሮዳክሽን ጋር ሊያዝ ይችላል። ከታች ያሉት አራት ቡድኖች ሙሉውን የስቱዲዮ ክልል ይይዛሉ።',
      processKicker: 'ሂደት',
      processTitle: 'ከብሪፍ እስከ ለስርጭት ዝግጁ ማድረስ።',
      jump: 'ወደ ቡድን ዝለል',
      includes: 'የሚቀበሉት',
      book: 'ይህን ይጠይቁ',
      offerings: 'አገልግሎቶች',
      ctaTitle: 'ቀኑ ሲዘጋጅ ዝግጁ ነን።',
      ctaLede: 'ተቋሙን፣ አገልግሎቱን እና ቀኑን ያጋሩ። በፕሮዳክሽን ቅርጽ እና በዋጋ እንመልሳለን።',
    },
    work: {
      kicker: 'ስራዎቻችን',
      title: 'ሲትኮሞች፣ ዝግጅቶች፣ ፊልሞች እና ፎቶዎች።',
      lede: 'በአገልግሎት ያጣሩ። ፎቶዎቹን እና ፊልሞቹን ለማየት ፕሮጀክት ይክፈቱ እና ይጎትቱ።',
      all: 'ሁሉም',
      empty: 'በዚህ አገልግሎት የታተመ ስራ ገና የለም። ስቱዲዮውን ሪል ይጠይቁ።',
      count: 'ፕሮጀክቶች',
      countOne: 'ፕሮጀክት',
      close: 'ዝጋ',
      previous: 'ቀዳሚ',
      nextMedia: 'ቀጣይ',
      of: 'ከ',
      swipe: 'ይጎትቱ ወይም ቀስቶቹን ይጠቀሙ',
      photo: 'ፎቶ',
      photos: 'ፎቶዎች',
      video: 'ቪዲዮ',
      videos: 'ቪዲዮዎች',
      media: 'የፕሮጀክት ሚዲያ',
      emptyMedia: 'ለዚህ ፕሮጀክት ገና የታተመ ፎቶ ወይም ቪዲዮ የለም።',
      openProject: 'የፕሮጀክት ገጽ ክፈት',
    },
    watch: {
      kicker: 'ይመልከቱ',
      title: 'ከስቱዲዮ ወለል እና ከመስክ ፊልሞች።',
      lede: 'ፊልሞቹን ለማጫወት እና ፎቶዎቹን ለማየት ፕሮጀክት ይክፈቱ። እያንዳንዱ ፊልም በደንበኛ፣ በዓመት እና በአገልግሎት ተሰይሟል።',
      empty: 'ገና የታተመ ፊልም የለም።',
      play: 'ፊልም አጫውት',
    },
    news: {
      kicker: 'ዜና',
      title: 'የስቱዲዮ ማስታወሻዎች፣ ፕሮዳክሽኖች እና ማስታወቂያዎች።',
      lede: 'ከሆራይዘን ፒክቸርስ ዝማኔዎች። ናሙና ልጥፎች በስቱዲዮ ዴስክ ሊተኩ ይችላሉ።',
      empty: 'ገና የታተመ ዜና የለም።',
    },
    contact: {
      kicker: 'ያግኙን',
      title: 'ተቋሙን፣ አገልግሎቱን እና ቀኑን ይንገሩን።',
      lede: 'አሰራጮች፣ ተቋማት፣ ብራንዶች እና ቤተሰቦች ማንኛውንም የስቱዲዮ አገልግሎት መጠየቅ ይችላሉ። ብሪፉን፣ ቦታውን እና የሚፈልጉትን ማድረስ ያጋሩ።',
      studio: 'ስቱዲዮ',
      note: 'ለብዙ ቀን ቴሌቪዥን፣ ኮንፈረንስ እና የቀጥታ ስርጭት ቦታውን፣ የታዳሚውን መጠን እና ማስተሩን መቀበል ያለባቸውን መድረኮች ያካትቱ።',
      name: 'ስም',
      organization: 'ተቋም',
      organizationHint: 'ኩባንያ፣ ተቋም ወይም የቤተሰብ ስም',
      email: 'ኢሜይል',
      phone: 'ስልክ',
      service: 'አገልግሎት',
      date: 'ቀን',
      details: 'የፕሮጀክት ዝርዝር',
      detailsHint: 'ምን እናዘጋጃለን፣ የት እና ለማን?',
      send: 'ጥያቄ ላክ',
      sending: 'በመላክ ላይ…',
      sentTitle: 'ጥያቄው ደርሷል።',
      sentBody: 'እናመሰግናለን። በፕሮዳክሽን ቅርጽ እና በዋጋ እንመልሳለን።',
      error: 'መላክ አልተቻለም።',
    },
    studio: {
      kicker: 'የስቱዲዮ መረጃ',
      title: 'ሆራይዘን ፒክቸርስ በአጭሩ።',
      what: 'ሆራይዘን ፒክቸርስ ምንድን ነው',
      offerings: 'አገልግሎቶች',
      contact: 'ግንኙነት',
      facts: 'ቁልፍ መረጃዎች',
    },
    legal: {
      privacyKicker: 'ግላዊነት',
      privacyTitle: 'ይህ ጣቢያ ብሪፍን እንዴት ይይዛል።',
      privacyBody:
        'የመገኛ ቅጹ ጥያቄን በዚህ የስቱዲዮ ጣቢያ ላይ ያስቀምጣል ስለዚህ ቡድኑ መልስ መስጠት ይችላል። ለስቱዲዮው ኢሜይል፣ ስልክ ወይም መልእክት ከላኩ ያ መልእክት ስለ ፕሮጀክቱ ለመመለስ ብቻ ጥቅም ላይ ይውላል።',
      termsKicker: 'ውሎች',
      termsTitle: 'ይህን የስቱዲዮ ጣቢያ መጠቀም።',
      termsBody:
        'እዚህ የሚታየው ስራ ስቱዲዮው እስኪተካው ድረስ ናሙና ፖርትፎሊዮን ያካትታል። እውነተኛ ቦታ ማስያዝ በተጻፈ ብሪፍ፣ በዋጋ እና ከፕሮዳክሽን በፊት በተስማማ የማድረስ ዝርዝር ይጀምራል።',
    },
    footer: {
      tag: 'ከፍሬሙ ባሻገር። ወደ ታሪኩ።',
      blurb: 'ለተቋማት እና ለሕዝብ ቴሌቪዥን፣ የቀጥታ ዝግጅቶች እና ፎቶግራፍ።',
      explore: 'ያስሱ',
      legal: 'ህጋዊ',
      contact: 'ግንኙነት',
      privacy: 'ግላዊነት',
      terms: 'ውሎች',
      rights: 'መብቱ በህግ የተጠበቀ ነው።',
      developed: 'በ AM Digital የተሰራ',
    },
    groups: {
      television: 'ቴሌቪዥን',
      events: 'የቀጥታ ዝግጅቶች',
      photography: 'ፎቶግራፍ',
      films: 'ፊልሞች',
      televisionDetail: 'ሲትኮም፣ ፖድካስት እና የቀጥታ ስርጭት በተቆጣጠረ ወለል እና በንጹህ ማስተር።',
      eventsDetail: 'ኮንፈረንስ፣ ኮንሰርት እና ሥነ ሥርዓቶች በፎቶ እና በፊልም።',
      photographyDetail: 'ፖርትሬት፣ ምርት እና የበዓል ፎቶዎች ቤተሰብ ወይም ብራንድ ሊያትም የሚችለው።',
      filmsDetail: 'ማስታወቂያ፣ ዶክመንተሪ፣ የሙዚቃ ቪዲዮ እና አጫጭር ፊልሞች በተመራ ማጠናቀቅ።',
    },
    categories: {
      'Event Photography': 'የዝግጅት ፎቶግራፍ',
      Sitcoms: 'ሲትኮም',
      'Podcast Production': 'ፖድካስት ፕሮዳክሽን',
      'Birthday Photography': 'የልደት ፎቶግራፍ',
      'Graduation Photography': 'የምረቃ ፎቶግራፍ',
      'Shimigilna Coverage': 'የሽምግልና ሽፋን',
      'Social Media Videos': 'የማህበራዊ ሚዲያ ቪዲዮ',
      'Live Streaming': 'የቀጥታ ስርጭት',
      'Documentary Films': 'ዶክመንተሪ ፊልሞች',
      'Music Videos': 'የሙዚቃ ቪዲዮ',
      'TV Commercials': 'የቴሌቪዥን ማስታወቂያ',
      'Product Photography': 'የምርት ፎቶግራፍ',
      'Short Films': 'አጫጭር ፊልሞች',
      'Concert Coverage': 'የኮንሰርት ሽፋን',
      'Behind the Scenes': 'ከመድረክ ጀርባ',
    },
    process: [
      {
        step: '01',
        title: 'ብሪፍ',
        text: 'ታዳሚውን፣ መድረኮቹን፣ ቀኑን እና ስራው ሰዎች እንዲረዱት የሚፈልገውን አንድ ነገር እንቆልፋለን።',
      },
      {
        step: '02',
        title: 'እቅድ',
        text: 'ቡድን፣ ቦታዎች፣ ፈቃዶች፣ የቀረጻ ዝርዝር እና የማድረስ ቅርጸቶች ማንም ካሜራ ከማውጣቱ በፊት ይጻፋሉ።',
      },
      {
        step: '03',
        title: 'ፕሮዳክሽን',
        text: 'ስቱዲዮ፣ መድረክ ወይም ቦታ። ቴሌቪዥን፣ ሥነ ሥርዓት፣ ኮንሰርት ወይም ዘመቻ፣ ሽፋኑ የተመራ እና የተረጋጋ ይቆያል።',
      },
      {
        step: '04',
        title: 'ማድረስ',
        text: 'ቀለም፣ ድምፅ፣ ምርጫዎች እና ማስተሮች ተሰይመው፣ ተለክተው ለስርጭት፣ ለማህደር ወይም ለህትመት ዝግጁ ይደርሳሉ።',
      },
    ],
    missing: {
      kicker: 'ገጹ የለም',
      title: 'ያ ገጽ በዚህ ጣቢያ ላይ የለም።',
      home: 'ወደ መነሻ ተመለስ',
    },
  },
}

export function dict(locale: Locale) {
  return DICT[locale]
}

export const SERVICE_GROUPS = [
  {
    id: 'television',
    categories: ['Sitcoms', 'Podcast Production', 'Live Streaming'] as Category[],
    cover: '/media/set.jpg',
  },
  {
    id: 'events',
    categories: ['Event Photography', 'Concert Coverage', 'Shimigilna Coverage'] as Category[],
    cover: '/media/restaurant.jpg',
  },
  {
    id: 'photography',
    categories: ['Birthday Photography', 'Graduation Photography', 'Product Photography'] as Category[],
    cover: '/media/perfume.jpg',
  },
  {
    id: 'films',
    categories: [
      'TV Commercials',
      'Documentary Films',
      'Music Videos',
      'Short Films',
      'Social Media Videos',
      'Behind the Scenes',
    ] as Category[],
    cover: '/media/coffee.jpg',
  },
] as const
