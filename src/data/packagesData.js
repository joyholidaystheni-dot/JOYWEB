// Complete 10 Tour Package Categories & Detailed Package Pages (Section 06)
// Strictly uses "Enquire for Price" instead of fabricating prices or live seat availability.

export const PACKAGE_CATEGORIES = [
  'All Packages',
  'Family Tours',
  'College IV Tours',
  'School Trips',
  'Sabarimala Trips',
  'Kerala Tours',
  'Weekend Getaways',
  'One Day Trips',
  'Group Tours',
  'Tourist Bus Rental',
  'Customized Packages',
];

export const TOUR_PACKAGES = [
  {
    id: 'kodaikanal-family-retreat',
    slug: 'kodaikanal-family-retreat',
    title: 'Kodaikanal Misty Family Retreat',
    category: 'Family Tours',
    destination: 'Kodaikanal',
    duration: '2 Days / 1 Night',
    priceLabel: 'Enquire for Price',
    description:
      'A gentle, scenic climb from Theni & Cumbum featuring Coaker’s Walk, pine forests, Bryant Park, and lakeside family boating.',
    image: '/media/family-trip.jpg',
    gallery: ['/media/family-trip.jpg', '/media/gallery-1.jpg', '/media/gallery-4.jpg'],
    pickupDetails: 'Doorstep group pickup from Cumbum, Theni, Periyakulam & Batlagundu.',
    itinerary: [
      {
        day: 'Day 01',
        title: 'Ascent to Kodaikanal & Classic Viewpoints',
        activities:
          'Morning departure from Cumbum/Theni. Photo halt at Silver Cascade Falls, check-in, visit Coaker’s Walk, Bryant Park, and evening boating at Kodaikanal Lake.',
      },
      {
        day: 'Day 02',
        title: 'Pine Forest, Guna Caves & Mannavanur',
        activities:
          'Explore Pillar Rocks, Guna Caves, Pine Forest, and Moir Point, followed by Mannavanur meadow excursion and smooth evening return to Theni.',
      },
    ],
    inclusions: [
      'Round-trip private Joy Holidays tourist coach',
      'Experienced Western Ghats driver & fuel',
      'Customizable sightseeing pace for families & elders',
      'Dedicated WhatsApp trip coordination',
    ],
    exclusions: [
      'Entry & boating tickets at sightseeing spots',
      'Personal expenses & meals unless requested in custom plan',
      'Accommodation charges (arranged on request)',
    ],
  },
  {
    id: 'bangalore-mysore-college-iv',
    slug: 'bangalore-mysore-college-iv',
    title: 'Bangalore – Mysore – Wonderla College IV',
    category: 'College IV Tours',
    destination: 'Bangalore',
    duration: '3 Days / 2 Nights',
    priceLabel: 'Enquire for Price',
    description:
      'The ultimate campus Industrial Visit circuit blending tech/industrial hub visits with Wonderla thrills and Mysore heritage.',
    image: '/media/college-iv-trip.jpg',
    gallery: ['/media/college-iv-trip.jpg', '/media/bangalore-trip.jpg', '/media/wonderla-trip.jpg'],
    pickupDetails: 'Evening campus pickup from Theni, Cumbum, Madurai & Dindigul colleges.',
    itinerary: [
      {
        day: 'Day 01',
        title: 'Overnight Coach & Bangalore Industrial Visit',
        activities:
          'Arrive fresh in Bangalore, complete scheduled Industrial Visit session, afternoon Lalbagh Gardens & vibrant city exploration.',
      },
      {
        day: 'Day 02',
        title: 'Full-Day Wonderla Theme Park Thrills',
        activities:
          'Spend the day conquering roller coasters, wave pools, and water slides at Wonderla before transferring toward Mysore.',
      },
      {
        day: 'Day 03',
        title: 'Mysore Palace & Return Journey',
        activities:
          'Visit Mysore Palace, Chamundi Hills, and Brindavan Gardens before overnight comfort drive back to Theni.',
      },
    ],
    inclusions: [
      'Overnight tourist coach with crisp audio & ambient lighting',
      'Inter-state road permits & highway tolls',
      'Faculty & student coordinator route support',
    ],
    exclusions: [
      'Wonderla park entry passes & Industrial Visit fees',
      'Meals & stay (custom student packages available on request)',
    ],
  },
  {
    id: 'wonderla-school-excursion',
    slug: 'wonderla-school-excursion',
    title: 'Kochi Wonderla & Heritage School Trip',
    category: 'School Trips',
    destination: 'Wonderla',
    duration: '2 Days / 1 Night',
    priceLabel: 'Enquire for Price',
    description:
      'Safety-first educational and recreation trip from Theni & Cumbum with disciplined schedules and supervised coach travel.',
    image: '/media/school-trip.jpg',
    gallery: ['/media/school-trip.jpg', '/media/wonderla-trip.jpg', '/media/thekkady-trip.jpg'],
    pickupDetails: 'Direct school campus pickup across Cumbum, Theni, Bodi & Periyakulam.',
    itinerary: [
      {
        day: 'Day 01',
        title: 'Cumbum – Kumily Scenic Drive & Marine Drive',
        activities:
          'Morning supervised departure via Kumily hills, educational stops en route, Fort Kochi heritage walk & evening rest.',
      },
      {
        day: 'Day 02',
        title: 'Wonderla Kochi & Evening Return',
        activities:
          'Full supervised recreation day at Wonderla followed by punctual evening departure back to school campus.',
      },
    ],
    inclusions: [
      'Safety-verified tourist coach & experienced drivers',
      'Scheduled hygienic rest stops & faculty coordination',
      'First-aid readiness & continuous trip tracking',
    ],
    exclusions: [
      'Theme park tickets & student meal plans (customizable)',
      'Personal shopping expenses',
    ],
  },
  {
    id: 'sabarimala-kumily-yatra',
    slug: 'sabarimala-kumily-yatra',
    title: 'Sabarimala Sacred Yatra via Kumily',
    category: 'Sabarimala Trips',
    destination: 'Sabarimala',
    duration: '1–2 Days',
    priceLabel: 'Enquire for Price',
    description:
      'Reverent, punctual Ayyappa pilgrimage transport from Cumbum & Theni directly along the Kumily–Vandiperiyar–Nilakkal corridor.',
    image: '/media/sabarimala-trip.jpg',
    gallery: ['/media/sabarimala-trip.jpg', '/media/gallery-14.jpg', '/media/gallery-9.jpg'],
    pickupDetails: 'Pickup from Cumbum, Gudalur, Chinnamanur, Theni & surrounding temples.',
    itinerary: [
      {
        day: 'Day 01',
        title: 'Devotional Departure & Kumily – Nilakkal Transit',
        activities:
          'Punctual pickup with calm devotional cabin environment. Travel via Kumily and Vandiperiyar to Nilakkal base for Pamba darshan.',
      },
      {
        day: 'Day 02',
        title: 'Optional Erumeli / Return Temple Darshan',
        activities:
          'Smooth regrouping post-darshan with optional stops at Erumeli before returning comfortably home to Theni District.',
      },
    ],
    inclusions: [
      'Dedicated coach & driver experienced in Mandala/Makaravilakku seasons',
      'Flexible waiting & regrouping support at Nilakkal',
      'Clean luggage storage for irumudi & group provisions',
    ],
    exclusions: [
      'KSRTC Pamba shuttle & temple darshan passes',
      'Meals & personal offerings',
    ],
  },
  {
    id: 'kerala-hill-triangle',
    slug: 'kerala-hill-triangle',
    title: 'Munnar – Thekkady – Vagamon Kerala Explorer',
    category: 'Kerala Tours',
    destination: 'Munnar',
    duration: '3 Days / 2 Nights',
    priceLabel: 'Enquire for Price',
    description:
      'The signature cross-border Kerala circuit—tea terraces in Munnar, spice forests in Thekkady, and pine meadows in Vagamon.',
    image: '/media/munnar-trip.jpg',
    gallery: ['/media/munnar-trip.jpg', '/media/gallery-2.jpg', '/media/gallery-5.jpg'],
    pickupDetails: 'Departures via Bodimettu or Kumily from Cumbum, Theni & Madurai.',
    itinerary: [
      {
        day: 'Day 01',
        title: 'Bodimettu Ascent & Munnar Tea Valleys',
        activities:
          'Enter Kerala through scenic Bodimettu ghats, visit Photo Point, Mattupetty Dam, Echo Point, and Kundala Lake.',
      },
      {
        day: 'Day 02',
        title: 'Top Station Mist & Thekkady Spice Trails',
        activities:
          'Morning Eravikulam/Top Station views, afternoon drive to Thekkady for spice plantation tour and Periyar Lake safari.',
      },
      {
        day: 'Day 03',
        title: 'Vagamon Pine Meadows & Return via Kumily',
        activities:
          'Walk Vagamon’s rolling green meadows and pine forests before descending via Kumily straight into Cumbum.',
      },
    ],
    inclusions: [
      'Cross-border Kerala permit & coach transport',
      'Local mountain-route driver expertise',
      'Customizable resort & meal add-ons',
    ],
    exclusions: [
      'Periyar boat tickets, park entries & hotel stays',
      'Personal purchases',
    ],
  },
  {
    id: 'vagamon-weekend-escape',
    slug: 'vagamon-weekend-escape',
    title: 'Vagamon Pine Valley Weekend Getaway',
    category: 'Weekend Getaways',
    destination: 'Vagamon',
    duration: '2 Days / 1 Night',
    priceLabel: 'Enquire for Price',
    description:
      'An invigorating Saturday–Sunday escape from Theni into Vagamon’s grasslands, adventure parks, and Parunthumpara cliffs.',
    image: '/media/vagamon-trip.jpg',
    gallery: ['/media/vagamon-trip.jpg', '/media/gallery-4.jpg', '/media/thekkady-trip.jpg'],
    pickupDetails: 'Saturday early morning pickup across Cumbum, Theni & Bodi.',
    itinerary: [
      {
        day: 'Day 01',
        title: 'Parunthumpara Cliff & Vagamon Sunset',
        activities:
          'Ascend via Kumily, pause at Eagle Rock (Parunthumpara), explore Vagamon Pine Forest & Kurishumala hill views.',
      },
      {
        day: 'Day 02',
        title: 'Meadows, Marmala Falls & Sunday Return',
        activities:
          'Morning meadow walk, optional adventure glass bridge or waterfall visit, returning comfortably by Sunday night.',
      },
    ],
    inclusions: [
      'Round-trip AC/Non-AC coach transfer',
      'Inter-state border permits & driver allowance',
    ],
    exclusions: [
      'Adventure park tickets & overnight stay (optional add-on)',
    ],
  },
  {
    id: 'megamalai-suruli-one-day',
    slug: 'megamalai-suruli-one-day',
    title: 'Megamalai & Suruli One Day Nature Sprint',
    category: 'One Day Trips',
    destination: 'Megamalai',
    duration: '1 Day (Sunrise to Sunset)',
    priceLabel: 'Enquire for Price',
    description:
      'Experience Theni’s own cloud-kissed High Wavy Mountains, Highways Dam, and refreshing valley cascades in a single day.',
    image: '/media/megamalai-trip.jpg',
    gallery: ['/media/megamalai-trip.jpg', '/media/suruli-trip.jpg', '/media/kodaikanal-trip.jpg'],
    pickupDetails: 'Morning 6:00 AM pickup from Theni, Chinnamanur & Cumbum.',
    itinerary: [
      {
        day: 'Day 01',
        title: 'Hairpin Clouds, Tea Estates & Evening Return',
        activities:
          'Climb 18 scenic hairpin bends to Megamalai, explore tea plantations, Highways Dam & Vellimalai ridge, returning smoothly before nightfall.',
      },
    ],
    inclusions: [
      'Full-day hill-capable vehicle & seasoned driver',
      'Flexible photography & viewpoint stops',
    ],
    exclusions: [
      'Forest check-post entry fees & meals',
    ],
  },
  {
    id: 'rameswaram-madurai-group-tour',
    slug: 'rameswaram-madurai-group-tour',
    title: 'Madurai – Rameswaram – Dhanushkodi Group Tour',
    category: 'Group Tours',
    destination: 'Rameswaram',
    duration: '2 Days / 1 Night',
    priceLabel: 'Enquire for Price',
    description:
      'A grand coastal and heritage circuit tailored for extended families, community associations, and corporate teams.',
    image: '/media/rameswaram-trip.jpg',
    gallery: ['/media/rameswaram-trip.jpg', '/media/gallery-13.jpg', '/media/gallery-14.jpg'],
    pickupDetails: 'Group pickups from Cumbum, Theni, Madurai & Dindigul.',
    itinerary: [
      {
        day: 'Day 01',
        title: 'Madurai Heritage & Pamban Sea Crossing',
        activities:
          'Optional morning Madurai darshan, coastal highway drive across Pamban Bridge, evening Agnitheertham & Ramanathaswamy Temple.',
      },
      {
        day: 'Day 02',
        title: 'Dhanushkodi Ocean Tip & Return',
        activities:
          'Sunrise drive toward Dhanushkodi land’s end, APJ Abdul Kalam Memorial visit, and relaxed evening drive back to Theni.',
      },
    ],
    inclusions: [
      'Spacious group coach with luggage compartments',
      'All highway tolls & parking fees',
    ],
    exclusions: [
      'Special temple darshan tickets & accommodation',
    ],
  },
  {
    id: 'private-tourist-bus-charter',
    slug: 'private-tourist-bus-charter',
    title: 'Private Tourist Bus & Traditional Coach Charter',
    category: 'Tourist Bus Rental',
    destination: 'Ooty',
    duration: 'Custom Duration',
    priceLabel: 'Enquire for Price',
    description:
      'Hire spotless tourist coaches or traditional buses for weddings, temple festivals, corporate outings, and custom multi-state tours.',
    image: '/media/joy-bus-night.jpg',
    gallery: ['/media/joy-bus-night.jpg', '/media/family-trip.jpg', '/media/group-trip.jpg'],
    pickupDetails: 'Available across Cumbum, Theni, Bodi, Chinnamanur, Madurai & Dindigul.',
    itinerary: [
      {
        day: 'Custom',
        title: 'Your Route, Your Schedule, Our Crew',
        activities:
          'Share your origin, destinations, dates, and passenger count—we assign the ideal coach with transparent daily or package charter terms.',
      },
    ],
    inclusions: [
      'Clean, pre-inspected tourist coach or traditional bus',
      'Experienced highway & ghat-road driving crew',
      '24/7 operational support from Cumbum base',
    ],
    exclusions: [
      'State border permits & tolls billed transparently per route',
    ],
  },
  {
    id: 'tailored-south-india-custom',
    slug: 'tailored-south-india-custom',
    title: 'Bespoke Multi-City South India Custom Circuit',
    category: 'Customized Packages',
    destination: 'Ooty',
    duration: '3–6 Days (Flexible)',
    priceLabel: 'Enquire for Price',
    description:
      'Combine Ooty, Coorg, Mysore, Kodaikanal, or Kerala backwaters into one custom itinerary built entirely around your dates and group.',
    image: '/media/adventure-trip.jpg',
    gallery: ['/media/adventure-trip.jpg', '/media/ooty-trip.jpg', '/media/munnar-trip.jpg'],
    pickupDetails: 'Tailored pickup from anywhere in Theni, Madurai, or Dindigul.',
    itinerary: [
      {
        day: 'Day 01–02',
        title: 'Nilgiris / Hill Station Immersion',
        activities:
          'Custom-paced scenic drives, botanical gardens, heritage viewpoints, and curated stay options.',
      },
      {
        day: 'Day 03+',
        title: 'Extension to Mysore, Coorg, or Kerala',
        activities:
          'Continue smoothly to your chosen second region with zero hotel or transfer friction before returning home.',
      },
    ],
    inclusions: [
      '100% custom route blueprint & dedicated coordinator',
      'Door-to-door tourist coach transport',
    ],
    exclusions: [
      'Customized per final hotels, meals, and attraction choices',
    ],
  },
  {
    id: 'alleppey-wayanad-kerala-escape',
    slug: 'alleppey-wayanad-kerala-escape',
    title: 'Alleppey Backwaters & Wayanad Escape',
    category: 'Kerala Tours',
    destination: 'Alleppey',
    duration: '4 Days / 3 Nights',
    priceLabel: 'Enquire for Price',
    description:
      'Experience serene Alleppey houseboat canals paired with misty Wayanad forest ridges and waterfalls.',
    image: '/media/alleppey-trip.jpg',
    gallery: ['/media/alleppey-trip.jpg', '/media/wayanad-trip.jpg', '/media/munnar-trip.jpg'],
    pickupDetails: 'Comfortable coach pickup from Cumbum, Theni, Madurai & Dindigul.',
    itinerary: [
      {
        day: 'Day 01–02',
        title: 'Alleppey Backwater Houseboat & Coast',
        activities:
          'Scenic transit via Kumily to Alleppey, backwater cruise through palm-lined canals, and evening beach walk.',
      },
      {
        day: 'Day 03–04',
        title: 'Wayanad Rainforests, Dam & Return',
        activities:
          'Explore Banasura Sagar Dam, Edakkal viewpoints, and spice markets before returning smoothly to Theni.',
      },
    ],
    inclusions: [
      'Round-trip Joy Holidays tourist coach with Kerala permits',
      'Flexible sightseeing pacing & experienced hill driver',
    ],
    exclusions: [
      'Houseboat charter & sanctuary entry fees (arranged on request)',
    ],
  },
  {
    id: 'mysore-coorg-heritage-hills',
    slug: 'mysore-coorg-heritage-hills',
    title: 'Mysore Royal Palace & Coorg Coffee Hills',
    category: 'Customized Packages',
    destination: 'Coorg',
    duration: '3 Days / 2 Nights',
    priceLabel: 'Enquire for Price',
    description:
      'A classic Karnataka duo combining Mysore’s illuminated palace grandeur with Coorg’s misty coffee estates.',
    image: '/media/coorg-trip.jpg',
    gallery: ['/media/coorg-trip.jpg', '/media/bangalore-trip.jpg', '/media/gallery-11.jpg'],
    pickupDetails: 'Overnight departure from Cumbum, Theni, Bodi & Madurai.',
    itinerary: [
      {
        day: 'Day 01',
        title: 'Mysore Palace, Chamundi & Brindavan',
        activities:
          'Morning arrival in Mysore, palace heritage tour, zoo/market visit, and evening Brindavan Gardens.',
      },
      {
        day: 'Day 02–03',
        title: 'Coorg Coffee Estates, Abbey Falls & Return',
        activities:
          'Drive into Kodagu hills, visit Abbey Falls, Raja’s Seat sunset, and Dubare views before return journey.',
      },
    ],
    inclusions: [
      'Inter-state tourist coach & highway tolls',
      'Customizable group meal & hotel coordination',
    ],
    exclusions: [
      'Attraction tickets, meals & resort bookings',
    ],
  },
  {
    id: 'goa-coastal-group-tour',
    slug: 'goa-coastal-group-tour',
    title: 'Goa Coastal Group & College IV Expedition',
    category: 'Group Tours',
    destination: 'Goa',
    duration: '4 Days / 3 Nights',
    priceLabel: 'Enquire for Price',
    description:
      'Travel together across palm-fringed countryside lanes, golden beaches, forts, and vibrant coastal sunsets.',
    image: '/media/goa-trip.jpg',
    gallery: ['/media/goa-trip.jpg', '/media/bangalore-trip.jpg', '/media/wonderla-trip.jpg'],
    pickupDetails: 'Coordinated group departure from Cumbum, Theni, Madurai & Dindigul.',
    itinerary: [
      {
        day: 'Day 01–02',
        title: 'North Goa Beaches, Aguada Fort & Cruise',
        activities:
          'Arrive and check in, explore Calangute, Baga, Fort Aguada panoramic cliffs, and optional Mandovi river sunset cruise.',
      },
      {
        day: 'Day 03–04',
        title: 'South Goa Serenity, Old Goa & Return',
        activities:
          'Visit Basilica of Bom Jesus, peaceful Colva/Palolem beaches, and palm-lined village roads before smooth return transfer.',
      },
    ],
    inclusions: [
      'End-to-end group itinerary & coordinator support',
      'Local sightseeing transport across North & South Goa',
    ],
    exclusions: [
      'Water sports, cruise passes & personal expenses',
    ],
  },
];
