// Centralized brand, destination, service, fleet, gallery, and trust data for JOY HOLIDAYS

export const BRAND = {
  name: 'JOY Holidays',
  tagline: 'EVERY JOURNEY BEGINS WITH JOY.',
  trustLine: 'JOY Holidays – Your Trusted Travel Partner in Theni.',
  location: 'Theni District (Serving Cumbum & Nearby Towns), Tamil Nadu, India',
  shortLocation: 'Theni • Cumbum • Tamil Nadu',
  // Official Joy Holidays contact & social details
  whatsappNumber: '918526061799',
  phoneDisplay: '+91 85260 61799',
  secondaryWhatsappNumber: '918526364398',
  secondaryPhoneDisplay: '+91 85263 64398',
  email: 'joyholidaystheni@gmail.com',
  instagramHandle: '@joyholidaystheni',
  businessHours: 'Mon – Sun: 6:00 AM – 10:00 PM (24/7 Trip Support)',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Cumbum+Theni+District+Tamil+Nadu',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Cumbum,Theni+District,Tamil+Nadu,India&output=embed',
  googleBusinessProfileUrl:
    'https://www.google.com/maps/search/?api=1&query=JOY+HOLIDAYS+Cumbum+Theni',
  social: {
    instagram: 'https://www.instagram.com/joyholidaystheni/',
    facebook: 'https://facebook.com/',
    youtube: 'https://youtube.com/',
  },
};

export function buildWhatsAppUrl(message) {
  const cleanMsg = String(message || '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, 900);
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(cleanMsg)}`;
}

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'destinations', label: 'Destinations', hasDropdown: true },
  { id: 'packages', label: 'Packages', hasDropdown: true },
  { id: 'services', label: 'Services' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

// All 12 requested destinations
export const DESTINATIONS = [
  {
    id: 'kodaikanal',
    name: 'Kodaikanal',
    region: 'Dindigul, Tamil Nadu',
    tag: 'Princess of Hill Stations',
    elevation: '2,133 m',
    driveFromCumbum: '3.5 hrs via Ghat Road',
    duration: '2–3 Days',
    size: 'tall',
    highlights: ['Coaker’s Walk Mist', 'Pine Forest & Guna Caves', 'Star-Shaped Lake'],
    description:
      'Mist-wrapped shola forests, silver cascades, and pine-scented avenues rising high above the Western Ghats.',
    image: '/media/kodaikanal-trip.jpg',
    lat: 10.2381,
    lng: 77.4892,
  },
  {
    id: 'munnar',
    name: 'Munnar',
    region: 'Idukki, Kerala',
    tag: 'Tea Garden Sanctuary',
    elevation: '1,600 m',
    driveFromCumbum: '3 hrs via Bodimettu',
    duration: '2–3 Days',
    size: 'wide',
    highlights: ['Eravikulam National Park', 'Top Station Clouds', 'Mattupetty Dam'],
    description:
      'Endless sculpted emerald tea terraces, cloud-level passes, and crisp cardamom-scented mountain air.',
    image: '/media/munnar-trip.jpg',
    lat: 10.0889,
    lng: 77.0595,
  },
  {
    id: 'vagamon',
    name: 'Vagamon',
    region: 'Idukki, Kerala',
    tag: 'Emerald Meadow Plateau',
    elevation: '1,200 m',
    driveFromCumbum: '2.5 hrs via Kumily',
    duration: '1–2 Days',
    size: 'standard',
    highlights: ['Rolling Pine Hills', 'Kurishumala Meadows', 'Marmala Waterfalls'],
    description:
      'Velvet green meadows, dramatic cliff edges, and tranquil pine valleys just across the Cumbum–Kumily border.',
    image: '/media/vagamon-trip.jpg',
    lat: 9.6862,
    lng: 76.9052,
  },
  {
    id: 'megamalai',
    name: 'Megamalai',
    region: 'Theni, Tamil Nadu',
    tag: 'High Wavy Mountains',
    elevation: '1,500 m',
    driveFromCumbum: '2 hrs via Chinnamanur',
    duration: '1–2 Days',
    size: 'tall',
    highlights: ['Cloud Hairpin Bends', 'Highways Dam', 'Vellimalai Ridge'],
    description:
      'Theni’s hidden jewel—unspoiled tea estates, misty reservoirs, and serene mountain roads above Cumbum Valley.',
    image: '/media/megamalai-trip.jpg',
    lat: 9.6997,
    lng: 77.4008,
  },
  {
    id: 'suruli-falls',
    name: 'Suruli Falls',
    region: 'Cumbum, Theni District',
    tag: 'Two-Tier Mountain Cascade',
    elevation: 'Cumbum Foothills',
    driveFromCumbum: '20 mins from Cumbum',
    duration: 'Half / 1 Day',
    size: 'standard',
    highlights: ['Refreshing Forest Cascades', 'Cumbum Valley Vineyards', 'Ancient Cave Shrines'],
    description:
      'A lush, refreshing waterfall tucked beside Cumbum’s cardamom foothills—ideal for family picnics and day trips.',
    image: '/media/suruli-trip.jpg',
    lat: 9.6562,
    lng: 77.3114,
  },
  {
    id: 'thekkady',
    name: 'Thekkady',
    region: 'Periyar, Kerala',
    tag: 'Wilderness & Spice Trails',
    elevation: '900 m',
    driveFromCumbum: '45 mins via Kumily',
    duration: '1–2 Days',
    size: 'wide',
    highlights: ['Periyar Lake Safari', 'Spice Plantation Walks', 'Bamboo Rafting Views'],
    description:
      'Lush bamboo forests, aromatic spice gardens, and tranquil wildlife boat cruises right beside Cumbum.',
    image: '/media/thekkady-trip.jpg',
    lat: 9.6031,
    lng: 77.1615,
  },
  {
    id: 'wonderla',
    name: 'Wonderla',
    region: 'Kochi / Bangalore',
    tag: 'High-Thrill Amusement Park',
    elevation: 'Theme Park Circuit',
    driveFromCumbum: 'Overnight Coach',
    duration: '1–2 Days',
    size: 'standard',
    highlights: ['High-Thrill Coasters', 'Wave Pools & Water Rides', 'Seamless Group Transfers'],
    description:
      'Unfiltered group joy with punctual door-to-park coach transfers built for energetic student & youth crews.',
    image: '/media/wonderla-trip.jpg',
    lat: 10.0258,
    lng: 76.3924,
  },
  {
    id: 'bangalore',
    name: 'Bangalore',
    region: 'Karnataka',
    tag: 'Garden City & IV Corridor',
    elevation: '920 m',
    driveFromCumbum: 'Overnight Luxury Coach',
    duration: '3–4 Days',
    size: 'tall',
    highlights: ['Industrial Visit Hubs', 'Lalbagh & Cubbon Park', 'Nandi Hills Sunrise'],
    description:
      'Vibrant boulevards, premier industrial visit corridors, botanical gardens, and cultural escapes for student batches.',
    image: '/media/bangalore-trip.jpg',
    lat: 12.9716,
    lng: 77.5946,
  },
  {
    id: 'ooty',
    name: 'Ooty',
    region: 'Nilgiris, Tamil Nadu',
    tag: 'Queen of the Nilgiris',
    elevation: '2,240 m',
    driveFromCumbum: '6.5 hrs Scenic Route',
    duration: '3 Days',
    size: 'standard',
    highlights: ['Doddabetta Peak', 'Botanical Gardens', 'Coonoor Heritage Tea'],
    description:
      'Classic blue-mountain vistas, eucalyptus groves, and timeless family holiday memories across the Nilgiris.',
    image: '/media/ooty-trip.jpg',
    lat: 11.4102,
    lng: 76.695,
  },
  {
    id: 'sabarimala',
    name: 'Sabarimala',
    region: 'Pathanamthitta, Kerala',
    tag: 'Sacred Forest Pilgrimage',
    elevation: '468 m',
    driveFromCumbum: '3.5 hrs via Kumily–Pamba',
    duration: '1–2 Days',
    size: 'standard',
    highlights: ['Pamba River Transfers', 'Devotional Atmosphere', '24/7 Punctual Pickup'],
    description:
      'Reverent, smoothly coordinated pilgrimage journeys from Cumbum & Theni with experienced ghat-road drivers.',
    image: '/media/sabarimala-trip.jpg',
    lat: 9.4316,
    lng: 77.0815,
  },
  {
    id: 'madurai',
    name: 'Madurai',
    region: 'Tamil Nadu',
    tag: 'Temple City & Heritage',
    elevation: 'Heritage Capital',
    driveFromCumbum: '2.5 hrs Highway',
    duration: '1 Day',
    size: 'standard',
    highlights: ['Meenakshi Amman Temple', 'Thirumalai Nayakkar Palace', 'Airport & Junction Transfers'],
    description:
      'Ancient Dravidian gopurams, vibrant cultural corridors, and seamless onward departures into the Western Ghats.',
    image: '/media/madurai-trip.jpg',
    lat: 9.9252,
    lng: 78.1198,
  },
  {
    id: 'rameswaram',
    name: 'Rameswaram',
    region: 'Ramanathapuram, Tamil Nadu',
    tag: 'Sacred Island & Pamban Sea',
    elevation: 'Coastal Sanctuary',
    driveFromCumbum: '5 hrs Coastal Highway',
    duration: '2 Days',
    size: 'wide',
    highlights: ['Ramanathaswamy Temple', 'Pamban Bridge Views', 'Dhanushkodi Ocean Tip'],
    description:
      'Where turquoise Bay of Bengal waters meet sacred temple corridors and the dramatic sandspit of Dhanushkodi.',
    image: '/media/rameswaram-trip.jpg',
    lat: 9.2876,
    lng: 79.3129,
  },
  {
    id: 'alleppey',
    name: 'Alleppey',
    region: 'Alappuzha, Kerala',
    tag: 'Backwater Houseboat Sanctuary',
    elevation: 'Backwaters',
    driveFromCumbum: '4.5 hrs via Kumily',
    duration: '2–3 Days',
    size: 'standard',
    highlights: ['Vembanad Lake Cruises', 'Shikara & Houseboat Stays', 'Alappuzha Beach Sunset'],
    description:
      'Palm-fringed emerald canals and serene houseboat glides across Kerala’s tranquil backwaters.',
    image: '/media/alleppey-trip.jpg',
    lat: 9.4981,
    lng: 76.3388,
  },
  {
    id: 'wayanad',
    name: 'Wayanad',
    region: 'North Kerala',
    tag: 'Misty Forest & Caves',
    elevation: '1,150 m',
    driveFromCumbum: 'Overnight Coach',
    duration: '3 Days',
    size: 'tall',
    highlights: ['Edakkal Caves', 'Banasura Sagar Dam', 'Soochipara Waterfalls'],
    description:
      'Ancient rainforest valleys, bamboo trails, and mist-draped Western Ghats peaks in northern Kerala.',
    image: '/media/wayanad-trip.jpg',
    lat: 11.6854,
    lng: 76.132,
  },
  {
    id: 'mysore',
    name: 'Mysore',
    region: 'Karnataka',
    tag: 'Royal Heritage Capital',
    elevation: '763 m',
    driveFromCumbum: 'Overnight Coach',
    duration: '2–3 Days',
    size: 'standard',
    highlights: ['Illuminated Mysore Palace', 'Chamundi Hills', 'Brindavan Musical Fountains'],
    description:
      'Grand royal palaces, fragrant sandalwood avenues, and timeless South Indian heritage circuits.',
    image: '/media/mysore-trip.jpg',
    lat: 12.2958,
    lng: 76.6394,
  },
  {
    id: 'coorg',
    name: 'Coorg',
    region: 'Kodagu, Karnataka',
    tag: 'Scotland of India',
    elevation: '1,170 m',
    driveFromCumbum: 'Overnight Coach',
    duration: '2–3 Days',
    size: 'wide',
    highlights: ['Abbey Falls', 'Raja’s Seat Sunset', 'Coffee Estate Walks'],
    description:
      'Aromatic coffee plantations, golden mist ridges, and cascading waterfalls across Kodagu.',
    image: '/media/coorg-trip.jpg',
    lat: 12.3375,
    lng: 75.8069,
  },
  {
    id: 'goa',
    name: 'Goa',
    region: 'Goa, India',
    tag: 'Coastal Beaches & Group Vibes',
    elevation: 'Coastal Paradise',
    driveFromCumbum: 'Overnight Tour / Custom Rail-Coach',
    duration: '4–5 Days',
    size: 'tall',
    highlights: ['Palm-Fringed Countryside', 'Baga & Palolem Beaches', 'Old Goa Heritage & Cruises'],
    description:
      'Travel together and experience more—palm-lined roads, coastal sunsets, and unforgettable group memories.',
    image: '/media/goa-trip.jpg',
    lat: 15.2993,
    lng: 74.124,
  },
  {
    id: 'varkala',
    name: 'Varkala',
    region: 'Thiruvananthapuram, Kerala',
    tag: 'Red Cliffs & Arabian Coast',
    elevation: 'Coastal Cliffs',
    driveFromCumbum: '5.5 hrs via Tenkasi–Kollam',
    duration: '2–3 Days',
    size: 'standard',
    highlights: ['Varkala North Cliff', 'Papanasam Beach Sunset', 'Janardhana Swamy Temple'],
    description:
      'Dramatic red laterite cliffs overlooking turquoise Arabian Sea waves, palm-lined shores, and serene coastal retreats.',
    image: '/media/varkala-trip.jpg',
    lat: 8.7379,
    lng: 76.7163,
  },
  {
    id: 'kochi',
    name: 'Kochi',
    region: 'Ernakulam, Kerala',
    tag: 'Queen of the Arabian Sea',
    elevation: 'Harbour Metropolis',
    driveFromCumbum: '4.5 hrs via Kumily–Kottayam',
    duration: '1–2 Days',
    size: 'tall',
    highlights: ['Fort Kochi & Chinese Nets', 'Marine Drive Waterfront', 'Heritage Harbour Cruises'],
    description:
      'Historic spice-harbour architecture, scenic coastal promenades, backwater ferries, and vibrant waterfront skylines.',
    image: '/media/kochi-trip.jpg',
    lat: 9.9312,
    lng: 76.2673,
  },
];

// Alternating split-screen Editorial Services (Section 07)
export const SERVICES = [
  {
    id: 'family-travel',
    title: 'Family Travel',
    categoryLink: 'Family Tours',
    subtitle: 'Curated Multi-Generation Comfort',
    description:
      'Thoughtfully paced itineraries with scenic photo stops, handpicked stays, and relaxed comfort tailored for elders, parents, and children alike.',
    image: '/media/family-trip.jpg',
    tag: 'Comfort First',
    highlights: ['Doorstep Cumbum & Theni Pickup', 'Flexible Sightseeing Pace', 'Clean & Spacious Coaches'],
  },
  {
    id: 'school-trips',
    title: 'School Trips',
    categoryLink: 'School Trips',
    subtitle: 'Safe, Supervised Student Discovery',
    description:
      'Punctual, disciplined, and joyful educational excursions coordinated closely with school faculty, strict rest-stop schedules, and verified ghat drivers.',
    image: '/media/school-trip.jpg',
    tag: 'Safety Verified',
    highlights: ['Experienced Ghat Drivers', 'Faculty Coordination Support', 'Educational & Theme Parks'],
  },
  {
    id: 'college-iv',
    title: 'College IV',
    categoryLink: 'College IV Tours',
    subtitle: 'Industrial Visits & Campus Memories',
    description:
      'Unforgettable campus journeys blending industrial visits in Bangalore, Kochi, or Mysore with crisp evening cabin ambience and hill station dawns.',
    image: '/media/college-iv-trip.jpg',
    tag: 'Campus Favorite',
    highlights: ['Ambient Lighting & Audio', 'Multi-City IV Routing', 'Student-Friendly Custom Plans'],
  },
  {
    id: 'pilgrimage',
    title: 'Pilgrimage',
    categoryLink: 'Sabarimala Trips',
    subtitle: 'Sabarimala & South India Temple Yatras',
    description:
      'Devotional tours to Sabarimala via Kumily–Pamba, Rameswaram, Palani, and Madurai crafted with reverence, punctuality, and calm group harmony.',
    image: '/media/sabarimala-trip.jpg',
    tag: 'Sacred Yatra',
    highlights: ['Sabarimala Direct Transfers', 'Group Meal & Rest Stops', 'Calm & Courteous Crew'],
  },
  {
    id: 'bus-rental',
    title: 'Bus Rental',
    categoryLink: 'Tourist Bus Rental',
    subtitle: 'Tourist Coaches & Traditional Buses',
    description:
      'Spotlessly maintained tourist coaches and traditional buses for weddings, corporate outings, school picnics, and private South India group charters.',
    image: '/media/joy-bus-night.jpg',
    tag: 'Private Charter',
    highlights: ['Transparent Charter Quotes', 'Tourist Coaches & Traditional Buses', 'Weddings & Events'],
  },
  {
    id: 'group-travel',
    title: 'Group Travel',
    categoryLink: 'Group Tours',
    subtitle: 'Corporate, Club & Community Escapes',
    description:
      'Seamless end-to-end group logistics for corporate offsites, friends’ reunions, and large community celebrations departing from Theni & Madurai.',
    image: '/media/group-trip.jpg',
    tag: 'All-Inclusive',
    highlights: ['Custom Group Itineraries', 'Single-Point WhatsApp Desk', 'Hassle-Free Border Permits'],
  },
];

export const STORY_CHAPTERS = [
  {
    id: 'story-megamalai',
    chapter: 'CHAPTER I',
    location: 'MEGAMALAI',
    subtitle: 'Above the Cumbum Valley Mist',
    elevation: '1,500M ELEVATION • THENI DISTRICT',
    details:
      'Dawn breaks over eighteen hairpin curves as our coach ascends from Cumbum into emerald tea slopes wrapped in drifting clouds.',
    highlights: ['Highways Dam viewpoints', 'Cardamom valley breeze', '2-hour escape from Cumbum'],
    image: '/media/megamalai-trip.jpg',
    ctaLabel: 'Explore Megamalai',
  },
  {
    id: 'story-munnar',
    chapter: 'CHAPTER II',
    location: 'MUNNAR',
    subtitle: 'Sculpted Emerald Tea Horizons',
    elevation: '1,600M ELEVATION • WESTERN GHATS',
    details:
      'Cross the Bodimettu pass into endless waves of velvet tea plantations, waterfalls spilling beside the highway, and crisp alpine silence.',
    highlights: ['Top Station cloud balcony', 'Echo Point & Mattupetty', '2 & 3-day luxury coach plans'],
    image: '/media/gallery-3.jpg',
    ctaLabel: 'Explore Munnar',
  },
  {
    id: 'story-rameswaram',
    chapter: 'CHAPTER III',
    location: 'RAMESWARAM',
    subtitle: 'Where Twin Oceans Meet',
    elevation: 'COASTAL CORRIDOR • TAMIL NADU',
    details:
      'From misty mountain ridges to the shimmering expanse of Pamban Bridge and Dhanushkodi—discover South India’s dramatic coastal soul.',
    highlights: ['Sunrise at Dhanushkodi', 'Sacred temple darshan stops', 'Comfortable highway overnight'],
    image: '/media/gallery-9.jpg',
    ctaLabel: 'Explore Rameswaram',
  },
];

// All 7 Gallery Categories (Section 10)
export const GALLERY_CATEGORIES = [
  'All',
  'Family Memories',
  'School Trips',
  'College IV',
  'Kerala Journeys',
  'Kodaikanal',
  'Pilgrimage',
  'Bus Journeys',
];

export const GALLERY_ITEMS = [
  { id: 'g1', type: 'video', category: 'Bus Journeys', src: '/media/hero-bus.mp4', poster: '/media/gallery-1.jpg', title: 'Western Ghats Coach Ascent', location: 'Cumbum – Mountain Pass', span: 'col-span-2 row-span-2' },
  { id: 'g2', type: 'image', category: 'Kodaikanal', src: '/media/kodaikanal-trip.jpg', title: 'Kodaikanal Valley Mist', location: 'Kodaikanal, Tamil Nadu', span: 'col-span-1 row-span-1' },
  { id: 'g3', type: 'image', category: 'Kerala Journeys', src: '/media/vagamon-trip.jpg', title: 'Vagamon Winding Roads', location: 'Vagamon, Kerala', span: 'col-span-1 row-span-2' },
  { id: 'g4', type: 'video', category: 'Bus Journeys', src: '/media/bus-journey.mp4', poster: '/media/gallery-4.jpg', title: 'Highway Cruiser in Motion', location: 'Cumbum–Kumily Ghat', span: 'col-span-1 row-span-1' },
  { id: 'g5', type: 'image', category: 'Kerala Journeys', src: '/media/munnar-trip.jpg', title: 'Munnar Tea Valleys', location: 'Munnar, Kerala', span: 'col-span-1 row-span-1' },
  { id: 'g6', type: 'image', category: 'Family Memories', src: '/media/gallery-5.jpg', title: 'Periyar Lake Reflection', location: 'Thekkady, Kerala', span: 'col-span-2 row-span-1' },
  { id: 'g7', type: 'video', category: 'College IV', src: '/media/6082271872706160623.mp4', poster: '/media/gallery-7.jpg', title: 'College IV Evening Mood', location: 'South India IV Route', span: 'col-span-1 row-span-2' },
  { id: 'g8', type: 'image', category: 'School Trips', src: '/media/gallery-6.jpg', title: 'Campus & Park Thrills', location: 'Wonderla Excursion', span: 'col-span-1 row-span-1' },
  { id: 'g9', type: 'image', category: 'Pilgrimage', src: '/media/sabarimala-trip.jpg', title: 'Sabarimala Sacred Yatra', location: 'Sabarimala, Kerala', span: 'col-span-1 row-span-1' },
  { id: 'g11', type: 'video', category: 'Bus Journeys', src: '/media/6082271872706160737.mp4', poster: '/media/gallery-11.jpg', title: 'Sunrise Highway Departure', location: 'Theni – Cumbum Base', span: 'col-span-2 row-span-1' },
  { id: 'g12', type: 'image', category: 'School Trips', src: '/media/school-trip.jpg', title: 'Education & Campus Tour', location: 'Student Excursions', span: 'col-span-1 row-span-1' },
  { id: 'g13', type: 'image', category: 'Bus Journeys', src: '/media/joy-bus-night.jpg', title: 'Joy Neon Bus at Night', location: 'Joy Holidays Fleet', span: 'col-span-1 row-span-1' },
  { id: 'g14', type: 'image', category: 'Pilgrimage', src: '/media/rameswaram-trip.jpg', title: 'Rameswaram Temple & Ocean', location: 'Rameswaram, Tamil Nadu', span: 'col-span-1 row-span-1' },
  { id: 'g15', type: 'image', category: 'College IV', src: '/media/goa-trip.jpg', title: 'Goa Group Memories', location: 'Goa, India', span: 'col-span-1 row-span-1' },
  { id: 'g16', type: 'image', category: 'Family Memories', src: '/media/family-trip.jpg', title: 'Family Trip in Joy', location: 'Kodaikanal & Theni', span: 'col-span-1 row-span-1' },
  { id: 'g17', type: 'image', category: 'Family Memories', src: '/media/adventure-trip.jpg', title: 'Mountain Trail Escape', location: 'Custom Hill Treks', span: 'col-span-1 row-span-1' },
  { id: 'g18', type: 'image', category: 'Kerala Journeys', src: '/media/gallery-marayoor.jpg', title: 'A Stop in Marayoor', location: 'Marayoor, Kerala', span: 'col-span-1 row-span-1' },
  { id: 'g19', type: 'image', category: 'Bus Journeys', src: '/media/gallery-joy-bus-side.jpg', title: 'The JOY Holidays Coach', location: 'Joy Holidays Fleet', span: 'col-span-2 row-span-1' },
  { id: 'g20', type: 'image', category: 'Bus Journeys', src: '/media/gallery-joy-bus-hill-road.jpg', title: 'Rolling Through the Hills', location: 'Scenic South India', span: 'col-span-1 row-span-1' },
  { id: 'g21', type: 'image', category: 'Bus Journeys', src: '/media/gallery-joy-bus-group.jpg', title: 'A Group Journey Together', location: 'Joy Holidays Trip', span: 'col-span-2 row-span-1' },
  { id: 'g22', type: 'image', category: 'Bus Journeys', src: '/media/gallery-joy-bus-front.jpg', title: 'Ready for the Road', location: 'Joy Holidays Fleet', span: 'col-span-1 row-span-1' },
  { id: 'g23', type: 'image', category: 'Bus Journeys', src: '/media/gallery-joy-bus-cliff.jpg', title: 'Coach Beneath the Cliffs', location: 'Scenic South India', span: 'col-span-1 row-span-2' },
  { id: 'g24', type: 'image', category: 'Bus Journeys', src: '/media/gallery-joy-bus-neon-rear.jpg', title: 'JOY Vettaiyan by Night', location: 'Joy Holidays Fleet', span: 'col-span-1 row-span-1' },
  { id: 'g25', type: 'image', category: 'Bus Journeys', src: '/media/gallery-joy-bus-side-hills.jpg', title: 'A Colourful Coach on Tour', location: 'Scenic South India', span: 'col-span-2 row-span-1' },
  { id: 'g26', type: 'image', category: 'Bus Journeys', src: '/media/gallery-joy-bus-night-side.jpg', title: 'Neon Lights on the Road', location: 'Joy Holidays Fleet', span: 'col-span-1 row-span-2' },
  { id: 'g27', type: 'image', category: 'Bus Journeys', src: '/media/gallery-joy-bus-night-front.jpg', title: 'JOY Coach After Dark', location: 'Joy Holidays Fleet', span: 'col-span-1 row-span-1' },
  { id: 'g28', type: 'image', category: 'Bus Journeys', src: '/media/gallery-joy-bus-night-lights.jpg', title: 'A Night-time Light Show', location: 'Joy Holidays Fleet', span: 'col-span-1 row-span-1' },
  { id: 'g29', type: 'video', category: 'Bus Journeys', src: '/media/joy-travel-reel-1.mp4', poster: '/media/gallery-joy-bus-side.jpg', title: 'JOY Holidays Trip Reel 1', location: 'South India Journey', span: 'col-span-1 row-span-1' },
  { id: 'g30', type: 'video', category: 'Bus Journeys', src: '/media/joy-travel-reel-2.mp4', poster: '/media/gallery-joy-bus-hill-road.jpg', title: 'JOY Holidays Trip Reel 2', location: 'South India Journey', span: 'col-span-1 row-span-1' },
  { id: 'g31', type: 'video', category: 'Bus Journeys', src: '/media/joy-travel-reel-3.mp4', poster: '/media/gallery-joy-bus-group.jpg', title: 'JOY Holidays Trip Reel 3', location: 'South India Journey', span: 'col-span-1 row-span-1' },
  { id: 'g32', type: 'video', category: 'Bus Journeys', src: '/media/joy-travel-reel-4.mp4', poster: '/media/gallery-joy-bus-cliff.jpg', title: 'JOY Holidays Trip Reel 4', location: 'South India Journey', span: 'col-span-1 row-span-1' },
  { id: 'g33', type: 'video', category: 'Bus Journeys', src: '/media/joy-travel-reel-5.mp4', poster: '/media/gallery-joy-bus-night-front.jpg', title: 'JOY Holidays Trip Reel 5', location: 'South India Journey', span: 'col-span-1 row-span-1' },
];

// Section 11: Transport Categories (Available through Joy Holidays, zero fabricated fleet counts)
export const BUS_CATEGORIES = [
  {
    id: 'tourist-coaches',
    title: 'Tourist Coaches',
    tag: 'Signature Highway Comfort',
    description:
      'Designed for multi-day family tours, Kerala circuits, and college IV trips with comfortable seating and scenic windows.',
    image: '/media/joy-bus-night.jpg',
    videoSrc: '/media/bus-journey.mp4',
  },
  {
    id: 'traditional-buses',
    title: 'Traditional Buses',
    tag: 'Classic Group & Wedding Charter',
    description:
      'Dependable, spacious buses ideal for family functions, temple festivals, and regional group travel across Tamil Nadu.',
    image: '/media/family-trip.jpg',
    videoSrc: '/media/6082271872706160624.mp4',
  },
  {
    id: 'school-trip-vehicles',
    title: 'School Trip Vehicles',
    tag: 'Safety-First Student Transit',
    description:
      'Pre-checked coaches operated by seasoned ghat-road drivers coordinated seamlessly with school faculty schedules.',
    image: '/media/school-trip.jpg',
    videoSrc: '/media/6082271872706160737.mp4',
  },
  {
    id: 'group-transportation',
    title: 'Group Transportation',
    tag: 'Corporate, Pilgrimage & Clubs',
    description:
      'End-to-end group charter logistics covering Cumbum, Theni, Bodinayakanur, Madurai, and Dindigul pickups.',
    image: '/media/group-trip.jpg',
    videoSrc: '/media/6082271872706160738.mp4',
  },
];

export const TRUST_PILLARS = [
  {
    code: '17',
    isNumeric: true,
    suffix: '+',
    label: 'Signature Destinations',
    detail: 'Across Tamil Nadu, Kerala & Karnataka hills, backwaters, coasts & shrines.',
  },
  {
    code: 'CUMBUM',
    isNumeric: false,
    label: 'Rooted in Theni District',
    detail: 'Warm local hospitality and direct Western Ghats route mastery.',
  },
  {
    code: '24/7',
    isNumeric: false,
    label: 'Dedicated Journey Care',
    detail: 'Direct WhatsApp & phone coordination from departure to return.',
  },
  {
    code: 'VERIFIED',
    isNumeric: false,
    label: 'Seasoned Ghat Drivers',
    detail: 'Experienced hill-road professionals focused on passenger safety.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'EXPLORE',
    subtitle: 'Choose your destination.',
    description:
      'Browse misty hill stations, sacred temples, theme parks, or custom multi-city circuits departing from Cumbum & Theni.',
  },
  {
    step: '02',
    title: 'CUSTOMIZE',
    subtitle: 'Choose travel dates, people and package requirements.',
    description:
      'Share your group size, preferred pickup point, travel dates, and coach preferences via our instant booking panel.',
  },
  {
    step: '03',
    title: 'EXPERIENCE',
    subtitle: 'Confirm your booking and enjoy your journey.',
    description:
      'Step aboard a spotlessly prepared Joy Holidays coach with punctual pickup and let our crew handle every mile.',
  },
];

export const VIDEO_REVIEWS = [
  {
    id: 'rev-1',
    videoSrc: '/media/review-1.mp4',
    poster: '/media/gallery-11.jpg',
    tripType: 'Group & Family Tour',
    route: 'Theni • Scenic Hill Circuit',
    quote: 'Smooth ride, courteous crew, and unforgettable stops throughout our journey.',
  },
  {
    id: 'rev-2',
    videoSrc: '/media/review-2.mp4',
    poster: '/media/gallery-12.jpg',
    tripType: 'Student Expedition',
    route: 'College IV & Hill Tour',
    quote: 'The best trip vibe from Cumbum—great music, clean coach, and safe ghat driving.',
  },
  {
    id: 'rev-3',
    videoSrc: '/media/review-3.mp4',
    poster: '/media/gallery-3.jpg',
    tripType: 'Kerala Hill Escape',
    route: 'Cumbum • Munnar & Vagamon',
    quote: 'Every viewpoint and timing was handled smoothly without a single rush.',
  },
  {
    id: 'rev-4',
    videoSrc: '/media/review-4.mp4',
    poster: '/media/gallery-14.jpg',
    tripType: 'Pilgrimage & Family',
    route: 'South India Yatra',
    quote: 'Respectful, punctual, and deeply comfortable for our entire family group.',
  },
];

export const OWNER_PROFILE = {
  name: 'John Clinton',
  editableNote: 'FOUNDER • JOY HOLIDAYS',
  designation: 'Founder • JOY Holidays, Theni',
  phoneDisplay: '+91 85263 64398',
  whatsappNumber: '918526364398',
  portrait: '/founder-suit.jpg',
  experienceHighlight: 'Hands-on Western Ghats & South India Tour Experience',
  intro:
    'Rooted in Theni District, John Clinton built Joy Holidays with years of hands-on experience on South India’s mountain passes and highways—personally overseeing route timing, ghat-road safety, and warm hospitality for families, schools, college IV batches, and Sabarimala pilgrims.',
  philosophy:
    '“Travel More... Live Better... Every journey begins with joy—we treat every passenger like family and every mile as a promise.”',
};

export const MANAGING_DIRECTOR = {
  name: 'Jana',
  role: 'MANAGING DIRECTOR • JOY HOLIDAYS',
  portrait: '/jana-md.jpg',
  intro:
    'Overseeing day-to-day tour operations, group bookings, college IV schedules, and tourist coach coordination across Theni, Cumbum, and South India with prompt, customer-first support.',
};
