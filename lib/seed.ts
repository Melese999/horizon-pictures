import type { Category, NewsPost, Project, Store, TeamMember } from './types'

const now = '2026-12-20T10:00:00.000Z'

function project(
  partial: Omit<Project, 'published' | 'updatedAt' | 'film' | 'coverId' | 'featured'> & {
    film?: string | null
    featured?: boolean
  },
): Project {
  return {
    ...partial,
    coverId: partial.photos[0]?.id ?? null,
    film: partial.film ?? null,
    featured: partial.featured ?? false,
    published: true,
    updatedAt: now,
  }
}

export const seedStore: Store = {
  settings: {
    email: 'hello@horizonpictures.com',
    phone: '+251 911 204 880',
    address: 'Addis Ababa, Ethiopia',
    instagram: '',
    youtube: '',
    telegram: '',
    about: {
      en: 'Horizon Pictures is a film production and photography company. We produce television, commercials, documentaries, live events, and photography for organizations, broadcasters, and families. The work covers sitcoms, concerts, shimigilna, graduations, podcasts, and the quieter frames in between.',
      am: 'ሆራይዘን ፒክቸርስ የፊልም ፕሮዳክሽን እና የፎቶግራፍ ኩባንያ ነው። ለተቋማት፣ ለአሰራጮች እና ለቤተሰቦች ቴሌቪዥን፣ ማስታወቂያ፣ ዶክመንተሪ፣ የቀጥታ ዝግጅቶች እና ፎቶግራፍ እናዘጋጃለን። ስራው ሲትኮም፣ ኮንሰርት፣ ሽምግልና፣ ምረቃ፣ ፖድካስት እና በመካከላቸው ያሉትን ጸጥ ያሉ ፍሬሞች ይሸፍናል።',
    },
    vision: {
      en: 'To be a trusted Ethiopian production house whose films and photographs can stand on a broadcast screen and in a family archive.',
      am: 'ፊልሞቻችን እና ፎቶዎቻችን በስርጭት ማያ እና በቤተሰብ ማህደር ሊቆሙ የሚችሉበት የታመነ የኢትዮጵያ ፕሮዳክሽን ቤት መሆን።',
    },
    mission: {
      en: 'To plan each production in writing, cover it with a calm crew, and deliver named masters that match the platforms that will use them.',
      am: 'እያንዳንዱን ፕሮዳክሽን በጽሁፍ ማቀድ፣ በተረጋጋ ቡድን መሸፈን እና የሚጠቀሙባቸውን መድረኮች የሚያሟሉ የተሰየሙ ማስተሮችን ማድረስ።',
    },
    values: {
      en: 'Clarity in the brief. Respect on a ceremony floor. A delivery list that matches what was promised.',
      am: 'በብሪፍ ውስጥ ግልጽነት። በሥነ ሥርዓት ወለል ላይ አክብሮት። ከተስፋ ከተሰጠው ጋር የሚስማማ የማድረስ ዝርዝር።',
    },
    stats: [
      { value: '15', label: { en: 'Studio offerings', am: 'የስቱዲዮ አገልግሎቶች' } },
      { value: '4', label: { en: 'Production groups', am: 'የፕሮዳክሽን ቡድኖች' } },
      { value: '1', label: { en: 'City base, Addis Ababa', am: 'መሠረት ከተማ፣ አዲስ አበባ' } },
      { value: '2', label: { en: 'Languages on this site', am: 'በዚህ ጣቢያ ቋንቋዎች' } },
    ],
  },
  inquiries: [],
  team: [
    {
      id: 'tm-director',
      name: 'Sample Director',
      role: { en: 'Studio director', am: 'የስቱዲዮ ዳይሬክተር' },
      bio: {
        en: 'Placeholder role. Replace this name, photograph, and biography in the studio desk.',
        am: 'ናሙና ሚና። ይህን ስም፣ ፎቶ እና ሕይወት ታሪክ በስቱዲዮ ዴስክ ይተኩ።',
      },
      photo: '/media/set.jpg',
      published: true,
    },
    {
      id: 'tm-photo',
      name: 'Sample Photographer',
      role: { en: 'Head of photography', am: 'የፎቶግራፍ ኃላፊ' },
      bio: {
        en: 'Placeholder role for ceremony, portrait, and product stills.',
        am: 'ለሥነ ሥርዓት፣ ለፖርትሬት እና ለምርት ፎቶዎች ናሙና ሚና።',
      },
      photo: '/media/restaurant.jpg',
      published: true,
    },
    {
      id: 'tm-live',
      name: 'Sample Producer',
      role: { en: 'Live production lead', am: 'የቀጥታ ፕሮዳክሽን መሪ' },
      bio: {
        en: 'Placeholder role for conferences, concerts, and multi-camera streams.',
        am: 'ለኮንፈረንስ፣ ለኮንሰርት እና ለባለብዙ ካሜራ ስርጭት ናሙና ሚና።',
      },
      photo: '/media/set.jpg',
      published: true,
    },
    {
      id: 'tm-post',
      name: 'Sample Editor',
      role: { en: 'Post supervisor', am: 'የፖስት ተቆጣጣሪ' },
      bio: {
        en: 'Placeholder role for grade, sound, selects, and named masters.',
        am: 'ለቀለም፣ ለድምፅ፣ ለምርጫዎች እና ለተሰየሙ ማስተሮች ናሙና ሚና።',
      },
      photo: '/media/headphones.jpg',
      published: true,
    },
  ] satisfies TeamMember[],
  news: [
    {
      id: 'nw-floor',
      slug: 'preparing-a-studio-floor',
      title: {
        en: 'What a sitcom floor needs before the first camera rolls',
        am: 'የመጀመሪያው ካሜራ ከመሽከርከሩ በፊት የሲትኮም ወለል የሚፈልገው',
      },
      excerpt: {
        en: 'Marks, light, and a written episode plan keep a multi-camera day calm.',
        am: 'ምልክቶች፣ ብርሃን እና የተጻፈ የክፍል እቅድ ባለብዙ ካሜራ ቀንን ያረጋጋሉ።',
      },
      body: {
        en: 'Sample studio note. A television floor is prepared before talent arrives: camera marks, a lighting plot, and a delivery list for the episode master. Replace this post in the studio desk with a real production note.',
        am: 'ናሙና የስቱዲዮ ማስታወሻ። የቴሌቪዥን ወለል ተዋናዮች ከመድረሳቸው በፊት ይዘጋጃል፦ የካሜራ ምልክቶች፣ የብርሃን እቅድ እና ለክፍሉ ማስተር የማድረስ ዝርዝር። ይህን ልጥፍ በእውነተኛ የፕሮዳክሽን ማስታወሻ ይተኩ።',
      },
      category: { en: 'Studio notes', am: 'የስቱዲዮ ማስታወሻ' },
      date: '2026-12-18',
      cover: '/media/set.jpg',
      published: true,
    },
    {
      id: 'nw-ceremony',
      slug: 'covering-a-shimigilna',
      title: {
        en: 'Covering a shimigilna without interrupting the room',
        am: 'ክፍሉን ሳያቋርጡ ሽምግልናን መሸፈን',
      },
      excerpt: {
        en: 'Ceremony coverage depends on a quiet crew and a clear list of moments that must be kept.',
        am: 'የሥነ ሥርዓት ሽፋን በጸጥ ያለ ቡድን እና መቀመጥ ባለባቸው ጊዜያት ግልጽ ዝርዝር ላይ ይመሰረታል።',
      },
      body: {
        en: 'Sample field note. Families book shimigilna coverage so the ceremony can be kept as it happened. The crew stays small, the cameras stay respectful, and the selects arrive named. Replace this post with a real Horizon Pictures story.',
        am: 'ናሙና የመስክ ማስታወሻ። ቤተሰቦች ሽምግልናን እንደተከሰተ ለማስቀመጥ ሽፋን ያዛሉ። ቡድኑ ትንሽ ይቆያል፣ ካሜራዎቹ አክብሮት ይጠብቃሉ፣ ምርጫዎቹም ተሰይመው ይደርሳሉ። ይህን ልጥፍ በእውነተኛ ታሪክ ይተኩ።',
      },
      category: { en: 'Field notes', am: 'የመስክ ማስታወሻ' },
      date: '2026-12-12',
      cover: '/media/restaurant.jpg',
      published: true,
    },
    {
      id: 'nw-stream',
      slug: 'a-clean-live-master',
      title: {
        en: 'A live stream is only as reliable as the recorded master',
        am: 'የቀጥታ ስርጭት የሚታመነው እንደተቀዳው ማስተር ነው',
      },
      excerpt: {
        en: 'Conferences and ceremonies need a stable program feed and a file that can be archived.',
        am: 'ኮንፈረንሶች እና ሥነ ሥርዓቶች የተረጋጋ የፕሮግራም ምግብ እና ሊቀመጥ የሚችል ፋይል ይፈልጋሉ።',
      },
      body: {
        en: 'Sample production note. Live streaming for an institution is planned around the venue, the audience, and the platforms that must receive the master. Replace this post when a real stream is published.',
        am: 'ናሙና የፕሮዳክሽን ማስታወሻ። ለተቋም የቀጥታ ስርጭት በቦታው፣ በታዳሚው እና ማስተሩን መቀበል ባለባቸው መድረኮች ዙሪያ ይታቀዳል። እውነተኛ ስርጭት ሲታተም ይህን ልጥፍ ይተኩ።',
      },
      category: { en: 'Production', am: 'ፕሮዳክሽን' },
      date: '2026-12-04',
      cover: '/media/set.jpg',
      published: true,
    },
  ] satisfies NewsPost[],
  projects: [
    project({
      id: 'p-amber-pour',
      slug: 'launch-pour',
      title: 'Launch Pour',
      client: 'Horizon Pictures Sample',
      category: 'TV Commercials',
      year: '2026',
      summary: 'A sample coffee commercial built around steam, crema, and the first pour.',
      description:
        'Sample television and digital commercial. The pour, the cup, and the room share one controlled light so the film and the stills feel like the same morning.',
      photos: [
        { id: 'ph-coffee', src: '/media/coffee.jpg', alt: 'Coffee being poured into a cup' },
        { id: 'ph-coldbrew', src: '/media/coldbrew.jpg', alt: 'Iced coffee on a table' },
        {
          id: 'ph-coffee-cutdown',
          src: '/media/films/night-glass.mp4',
          alt: 'A second cut from the same commercial session',
          kind: 'video',
        },
      ],
      film: '/media/films/amber-pour.mp4',
      featured: true,
    }),
    project({
      id: 'p-night-glass',
      slug: 'night-bottle',
      title: 'Night Bottle',
      client: 'Horizon Pictures Sample',
      category: 'Product Photography',
      year: '2026',
      summary: 'Sample fragrance stills for a night-launch bottle.',
      description:
        'Sample product photography. Dark glass, a single highlight, and enough space around the bottle for a campaign to breathe.',
      photos: [
        { id: 'ph-perfume', src: '/media/perfume.jpg', alt: 'Fragrance bottle in low light' },
        { id: 'ph-perfume-watch', src: '/media/watch.jpg', alt: 'Watch photographed beside the fragrance stills' },
      ],
      film: '/media/films/night-glass.mp4',
    }),
    project({
      id: 'p-quiet-face',
      slug: 'studio-watch',
      title: 'Studio Watch',
      client: 'Horizon Pictures Sample',
      category: 'Product Photography',
      year: '2025',
      summary: 'Sample watch photography that keeps the face sharp and the mood quiet.',
      description:
        'Sample studio stills. The brief is restraint: metal, glass, and a black field that lets the object do the talking.',
      photos: [
        { id: 'ph-watch', src: '/media/watch.jpg', alt: 'Watch photographed on a dark surface' },
        { id: 'ph-watch-perfume', src: '/media/perfume.jpg', alt: 'Fragrance bottle in the same studio light' },
      ],
    }),
    project({
      id: 'p-white-step',
      slug: 'city-step',
      title: 'City Step',
      client: 'Horizon Pictures Sample',
      category: 'TV Commercials',
      year: '2025',
      summary: 'A sample launch commercial for a city sneaker.',
      description:
        'Sample campaign film and stills, cut for television, social, retail screens, and the product page.',
      photos: [
        { id: 'ph-sneaker', src: '/media/sneaker.jpg', alt: 'White sneaker in motion' },
        { id: 'ph-sneaker-set', src: '/media/set.jpg', alt: 'Lighting setup for the sneaker campaign' },
      ],
    }),
    project({
      id: 'p-heat-crumb',
      slug: 'opening-menu',
      title: 'Opening Menu',
      client: 'Horizon Pictures Sample',
      category: 'Social Media Videos',
      year: '2025',
      summary: 'Sample menu films and stills for a restaurant opening week.',
      description:
        'Sample social films and photographs. Heat, texture, and the first plate leaving the pass.',
      photos: [
        { id: 'ph-burger', src: '/media/burger.jpg', alt: 'Burger plated for a menu film' },
        { id: 'ph-burger-room', src: '/media/restaurant.jpg', alt: 'Restaurant table prepared for the opening week' },
      ],
    }),
    project({
      id: 'p-soft-clinic',
      slug: 'soft-light',
      title: 'Soft Light',
      client: 'Horizon Pictures Sample',
      category: 'Short Films',
      year: '2025',
      summary: 'A sample brand film and pack shots with a calm pace.',
      description:
        'Sample short film and product stills with soft daylight, clean surfaces, and a pace that matches the product.',
      photos: [
        { id: 'ph-skin', src: '/media/skincare.jpg', alt: 'Skincare bottles in soft light' },
        { id: 'ph-skin-perfume', src: '/media/perfume.jpg', alt: 'Pack shot from the same brand film' },
      ],
    }),
    project({
      id: 'p-low-end',
      slug: 'studio-session',
      title: 'Studio Session',
      client: 'Horizon Pictures Sample',
      category: 'Music Videos',
      year: '2024',
      summary: 'A sample music-led film and stills with controlled reflections.',
      description:
        'Sample launch film and photography. Deep blacks, precise edges, and a soundtrack that stays in the foreground.',
      photos: [
        { id: 'ph-phones', src: '/media/headphones.jpg', alt: 'Headphones on a dark background' },
        { id: 'ph-phones-set', src: '/media/set.jpg', alt: 'Studio lighting for the music session' },
      ],
    }),
    project({
      id: 'p-table-light',
      slug: 'evening-room',
      title: 'Evening Room',
      client: 'Horizon Pictures Sample',
      category: 'Event Photography',
      year: '2024',
      summary: 'Sample hospitality coverage that sells the room before the menu.',
      description:
        'Sample event photography and a short film: lamps, glass, and the quiet before service.',
      photos: [
        { id: 'ph-restaurant', src: '/media/restaurant.jpg', alt: 'Restaurant table in warm light' },
        { id: 'ph-restaurant-coffee', src: '/media/coffee.jpg', alt: 'Coffee service in the same evening room' },
      ],
      film: '/media/films/table-light.mp4',
      featured: true,
    }),
    project({
      id: 'p-studio-reel',
      slug: 'on-set',
      title: 'On Set',
      client: 'Horizon Pictures Sample',
      category: 'Behind the Scenes',
      year: '2026',
      summary: 'A look at the crew, the light, and the frame before the cut.',
      description: 'Behind the camera: lighting, marks, and the patience a frame needs before it is ready.',
      photos: [
        { id: 'ph-set', src: '/media/set.jpg', alt: 'Camera and lighting on a production set' },
        { id: 'ph-set-phones', src: '/media/headphones.jpg', alt: 'Sound kit prepared beside the camera' },
      ],
    }),
    project({
      id: 'p-studio-floor',
      slug: 'studio-floor',
      title: 'Studio Floor',
      client: 'Horizon Pictures Sample',
      category: 'Sitcoms',
      year: '2026',
      summary: 'Multi-camera television coverage from a studio floor.',
      description:
        'Sitcom coverage from a studio floor: cameras, marks, and a set prepared for episode production.',
      photos: [
        { id: 'ph-sitcom', src: '/media/set.jpg', alt: 'Television cameras on a studio floor' },
        { id: 'ph-sitcom-phones', src: '/media/headphones.jpg', alt: 'Playback headphones on the studio floor' },
      ],
      featured: true,
    }),
    project({
      id: 'p-open-mic',
      slug: 'open-mic-room',
      title: 'Open Mic Room',
      client: 'Horizon Pictures Sample',
      category: 'Podcast Production',
      year: '2026',
      summary: 'A studio podcast setup with controlled sound and camera coverage.',
      description:
        'Sample podcast production: microphones, a quiet room, and a cut ready for video and audio platforms.',
      photos: [
        { id: 'ph-podcast', src: '/media/headphones.jpg', alt: 'Headphones prepared for a podcast session' },
        { id: 'ph-podcast-set', src: '/media/set.jpg', alt: 'Camera coverage for the podcast session' },
      ],
    }),
    project({
      id: 'p-birthday-table',
      slug: 'birthday-table',
      title: 'Birthday Table',
      client: 'Horizon Pictures Sample',
      category: 'Birthday Photography',
      year: '2025',
      summary: 'Celebration photography around a table, a room, and the people in it.',
      description:
        'Sample birthday coverage. The photographs keep the gathering, the details, and the pace of the evening.',
      photos: [
        { id: 'ph-birthday', src: '/media/restaurant.jpg', alt: 'A celebration table in warm light' },
        { id: 'ph-birthday-coffee', src: '/media/coffee.jpg', alt: 'A quiet detail from the celebration table' },
      ],
    }),
    project({
      id: 'p-ceremony-day',
      slug: 'ceremony-day',
      title: 'Ceremony Day',
      client: 'Horizon Pictures Sample',
      category: 'Graduation Photography',
      year: '2025',
      summary: 'Ceremony and portrait coverage for graduates and institutions.',
      description:
        'Sample graduation photography: the ceremony, the portraits, and the stills a family or institution can keep.',
      photos: [
        { id: 'ph-grad', src: '/media/set.jpg', alt: 'A production setup prepared for ceremony coverage' },
        { id: 'ph-grad-room', src: '/media/restaurant.jpg', alt: 'A room prepared for graduate portraits' },
      ],
    }),
    project({
      id: 'p-shimigilna',
      slug: 'shimigilna-evening',
      title: 'Shimigilna Evening',
      client: 'Horizon Pictures Sample',
      category: 'Shimigilna Coverage',
      year: '2025',
      summary: 'Film and photography for a shimigilna ceremony.',
      description:
        'Sample shimigilna coverage. The work follows the ceremony with care for the families, the elders, and the moments that should not be missed.',
      photos: [
        { id: 'ph-shim', src: '/media/restaurant.jpg', alt: 'A formal gathering prepared for ceremony coverage' },
        { id: 'ph-shim-set', src: '/media/set.jpg', alt: 'Camera coverage prepared for the ceremony' },
      ],
      film: '/media/films/table-light.mp4',
      featured: true,
    }),
    project({
      id: 'p-live-room',
      slug: 'live-room',
      title: 'Live Room',
      client: 'Horizon Pictures Sample',
      category: 'Live Streaming',
      year: '2026',
      summary: 'A multi-camera stream with a clean program feed and a recorded master.',
      description:
        'Sample live streaming setup for a conference or ceremony. The program feed stays stable, and the master is kept for archive.',
      photos: [
        { id: 'ph-live', src: '/media/set.jpg', alt: 'Cameras prepared for a live stream' },
        { id: 'ph-live-phones', src: '/media/headphones.jpg', alt: 'Monitor headphones for the live program feed' },
      ],
      featured: true,
    }),
    project({
      id: 'p-long-form',
      slug: 'long-form',
      title: 'Long Form',
      client: 'Horizon Pictures Sample',
      category: 'Documentary Films',
      year: '2025',
      summary: 'A documentary approach built from observation and interview.',
      description:
        'Sample documentary work. Interviews, rooms, and the quieter frames that give a longer film its weight.',
      photos: [
        { id: 'ph-doc', src: '/media/restaurant.jpg', alt: 'A room prepared for documentary coverage' },
        { id: 'ph-doc-set', src: '/media/set.jpg', alt: 'Interview lighting prepared for the documentary' },
      ],
      film: '/media/films/table-light.mp4',
    }),
    project({
      id: 'p-stage-light',
      slug: 'stage-light',
      title: 'Stage Light',
      client: 'Horizon Pictures Sample',
      category: 'Concert Coverage',
      year: '2025',
      summary: 'Live music coverage in stills and film.',
      description: 'Sample concert coverage: stage light, the room, and the performance as it happened.',
      photos: [
        { id: 'ph-concert', src: '/media/set.jpg', alt: 'Stage lighting prepared for concert coverage' },
        { id: 'ph-concert-room', src: '/media/restaurant.jpg', alt: 'The room before the concert coverage begins' },
      ],
      film: '/media/films/night-glass.mp4',
      featured: true,
    }),
  ],
}

export function sampleCategoryCount(category: Category) {
  return seedStore.projects.filter((item) => item.category === category).length
}
