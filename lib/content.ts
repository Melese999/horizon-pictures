import { SERVICE_GROUPS } from './i18n'
import type { Category, Locale } from './types'

export type ServiceOffering = {
  title: Category
  detail: string
  detailAm: string
  points: string[]
  pointsAm: string[]
  cover: string
}

export const SERVICES: ServiceOffering[] = [
  {
    title: 'Event Photography',
    detail:
      'Conferences, launches, galas, and private evenings covered with a calm crew, fast selects, and photographs an organization can publish the same week.',
    detailAm: 'ኮንፈረንስ፣ ማስጀመሪያ፣ ጋላ እና የግል ምሽቶች በተረጋጋ ቡድን ይሸፈናሉ።',
    points: ['Calm crew', 'Fast selects', 'Same-week publish'],
    pointsAm: ['የተረጋጋ ቡድን', 'ፈጣን ምርጫዎች', 'በዚያው ሳምንት ህትመት'],
    cover: '/media/restaurant.jpg',
  },
  {
    title: 'Sitcoms',
    detail:
      'Multi-camera television comedy: studio floors, episode coverage, and a consistent look from table read through delivery.',
    detailAm: 'ባለብዙ ካሜራ የቴሌቪዥን ኮሜዲ፦ የስቱዲዮ ወለል፣ የክፍል ሽፋን እና ከንባብ እስከ ማድረስ ወጥ መልክ።',
    points: ['Studio floors', 'Episode coverage', 'Consistent look'],
    pointsAm: ['የስቱዲዮ ወለል', 'የክፍል ሽፋን', 'ወጥ መልክ'],
    cover: '/media/set.jpg',
  },
  {
    title: 'Podcast Production',
    detail:
      'Studio and location podcasts with controlled sound, camera coverage, and cuts ready for YouTube, Spotify, and social.',
    detailAm: 'በስቱዲዮ እና በቦታ ፖድካስት ከተቆጣጠረ ድምፅ እና ከካሜራ ሽፋን ጋር።',
    points: ['Controlled sound', 'Camera coverage', 'Platform-ready cuts'],
    pointsAm: ['የተቆጣጠረ ድምፅ', 'የካሜራ ሽፋን', 'ለመድረክ ዝግጁ ቅጂዎች'],
    cover: '/media/headphones.jpg',
  },
  {
    title: 'Birthday Photography',
    detail:
      'Birthday portraits and celebration coverage that keep the people, the room, and the details of the day.',
    detailAm: 'የልደት ፖርትሬቶች እና የበዓል ሽፋን ሰዎችን፣ ክፍሉን እና የቀኑን ዝርዝር ይይዛሉ።',
    points: ['Portraits', 'The room', 'Details of the day'],
    pointsAm: ['ፖርትሬቶች', 'ክፍሉ', 'የቀኑ ዝርዝር'],
    cover: '/media/restaurant.jpg',
  },
  {
    title: 'Graduation Photography',
    detail:
      'Ceremony and portrait coverage for graduates, families, and institutions, delivered as selects and print-ready stills.',
    detailAm: 'ለተመራቂዎች፣ ለቤተሰቦች እና ለተቋማት የሥነ ሥርዓት እና የፖርትሬት ሽፋን።',
    points: ['Ceremony coverage', 'Portraits', 'Print-ready stills'],
    pointsAm: ['የሥነ ሥርዓት ሽፋን', 'ፖርትሬቶች', 'ለህትመት ዝግጁ ፎቶዎች'],
    cover: '/media/set.jpg',
  },
  {
    title: 'Shimigilna Coverage',
    detail:
      'Film and photography for shimigilna, with respect for the ceremony, the families, and the moments that should not be missed.',
    detailAm: 'ለሽምግልና ፊልም እና ፎቶግራፍ፣ ለሥነ ሥርዓቱ፣ ለቤተሰቦች እና ሊያመልጡ ለማይገቡ ጊዜያት በአክብሮት።',
    points: ['Ceremony film', 'Family stills', 'Moments that should not be missed'],
    pointsAm: ['የሥነ ሥርዓት ፊልም', 'የቤተሰብ ፎቶዎች', 'ሊያመልጡ የማይገቡ ጊዜያት'],
    cover: '/media/restaurant.jpg',
  },
  {
    title: 'Social Media Videos',
    detail:
      'Vertical and square films cut for Instagram, TikTok, YouTube, and campaign pages, with captions and platform-safe framing.',
    detailAm: 'ለኢንስታግራም፣ ለቲክቶክ፣ ለዩቲዩብ እና ለዘመቻ ገጾች የተቆረጡ አጫጭር ፊልሞች።',
    points: ['Vertical and square', 'Captions', 'Platform-safe framing'],
    pointsAm: ['ቀጥ ያለ እና ካሬ', 'መግለጫ ጽሑፍ', 'ለመድረክ የተስተካከለ ፍሬም'],
    cover: '/media/burger.jpg',
  },
  {
    title: 'Live Streaming',
    detail:
      'Reliable multi-camera streams for conferences, ceremonies, and broadcasts, with a clean program feed and a recorded master.',
    detailAm: 'ለኮንፈረንስ፣ ለሥነ ሥርዓት እና ለስርጭት አስተማማኝ ባለብዙ ካሜራ ስርጭት።',
    points: ['Multi-camera', 'Clean program feed', 'Recorded master'],
    pointsAm: ['ባለብዙ ካሜራ', 'ንጹህ የፕሮግራም ምግብ', 'የተቀዳ ማስተር'],
    cover: '/media/set.jpg',
  },
  {
    title: 'Documentary Films',
    detail:
      'Longer nonfiction films for institutions, founders, and communities, built from interviews, observation, and a clear point of view.',
    detailAm: 'ለተቋማት፣ ለመስራቾች እና ለማህበረሰቦች ረዘም ያሉ ዶክመንተሪ ፊልሞች።',
    points: ['Interviews', 'Observation', 'Clear point of view'],
    pointsAm: ['ቃለ መጠይቆች', 'ምልከታ', 'ግልጽ አመለካከት'],
    cover: '/media/restaurant.jpg',
  },
  {
    title: 'Music Videos',
    detail:
      'Performance and narrative music videos with a directed look, planned locations, and a finish that holds on a large screen.',
    detailAm: 'የተመራ መልክ፣ የታቀዱ ቦታዎች እና በትልቅ ማያ የሚቆይ ማጠናቀቅ ያላቸው የሙዚቃ ቪዲዮዎች።',
    points: ['Directed look', 'Planned locations', 'Large-screen finish'],
    pointsAm: ['የተመራ መልክ', 'የታቀዱ ቦታዎች', 'የትልቅ ማያ ማጠናቀቅ'],
    cover: '/media/headphones.jpg',
  },
  {
    title: 'TV Commercials',
    detail:
      'Broadcast and digital commercials with a readable offer, a controlled shoot, and cutdowns for television, cinema, and social.',
    detailAm: 'ግልጽ ቅናሽ፣ የተቆጣጠረ ቀረጻ እና ለቴሌቪዥን፣ ለሲኒማ እና ለማህበራዊ ሚዲያ አጫጭር ቅጂዎች ያላቸው ማስታወቂያዎች።',
    points: ['Readable offer', 'Controlled shoot', 'Cutdowns'],
    pointsAm: ['ግልጽ ቅናሽ', 'የተቆጣጠረ ቀረጻ', 'አጫጭር ቅጂዎች'],
    cover: '/media/coffee.jpg',
  },
  {
    title: 'Product Photography',
    detail:
      'Pack shots, lifestyle stills, and detail frames for catalogues, e-commerce, menus, and advertising.',
    detailAm: 'ለካታሎግ፣ ለኢ-ኮሜርስ፣ ለሜኑ እና ለማስታወቂያ የጥቅል፣ የአኗኗር እና የዝርዝር ፎቶዎች።',
    points: ['Pack shots', 'Lifestyle stills', 'Detail frames'],
    pointsAm: ['የጥቅል ፎቶዎች', 'የአኗኗር ፎቶዎች', 'የዝርዝር ፍሬሞች'],
    cover: '/media/perfume.jpg',
  },
  {
    title: 'Short Films',
    detail:
      'Narrative and branded short films with a written brief, a shot list, and a festival or campaign finish.',
    detailAm: 'በተጻፈ ብሪፍ፣ በቀረጻ ዝርዝር እና ለፌስቲቫል ወይም ለዘመቻ ማጠናቀቅ ያላቸው አጫጭር ፊልሞች።',
    points: ['Written brief', 'Shot list', 'Festival or campaign finish'],
    pointsAm: ['የተጻፈ ብሪፍ', 'የቀረጻ ዝርዝር', 'የፌስቲቫል ወይም ዘመቻ ማጠናቀቅ'],
    cover: '/media/skincare.jpg',
  },
  {
    title: 'Concert Coverage',
    detail:
      'Live music coverage in stills and film: stage light, crowd, and the performance as it happened.',
    detailAm: 'የቀጥታ ሙዚቃ ሽፋን በፎቶ እና በፊልም፦ የመድረክ ብርሃን፣ ሕዝብ እና ትርኢቱ እንደተከሰተ።',
    points: ['Stage light', 'Crowd', 'Performance as it happened'],
    pointsAm: ['የመድረክ ብርሃን', 'ሕዝብ', 'ትርኢቱ እንደተከሰተ'],
    cover: '/media/set.jpg',
  },
  {
    title: 'Behind the Scenes',
    detail:
      'On-set stills and films that show the crew, the process, and the making of a production for press and archives.',
    detailAm: 'ቡድኑን፣ ሂደቱን እና የፕሮዳክሽን አሰራርን ለፕሬስ እና ለማህደር የሚያሳዩ ፎቶዎች እና ፊልሞች።',
    points: ['Crew', 'Process', 'Press and archive'],
    pointsAm: ['ቡድን', 'ሂደት', 'ፕሬስ እና ማህደር'],
    cover: '/media/set.jpg',
  },
]

export const NAV = [
  { href: '/', key: 'home' },
  { href: '/about', key: 'about' },
  { href: '/services', key: 'services' },
  { href: '/work', key: 'work' },
  { href: '/watch', key: 'watch' },
  { href: '/news', key: 'news' },
  { href: '/contact', key: 'contact' },
] as const

export function servicesInGroup(groupId: (typeof SERVICE_GROUPS)[number]['id']) {
  const group = SERVICE_GROUPS.find((item) => item.id === groupId)
  if (!group) return []
  return SERVICES.filter((service) => group.categories.includes(service.title))
}

export function serviceDetail(service: ServiceOffering, locale: Locale) {
  return locale === 'am' ? service.detailAm : service.detail
}

export function servicePoints(service: ServiceOffering, locale: Locale) {
  return locale === 'am' ? service.pointsAm : service.points
}
