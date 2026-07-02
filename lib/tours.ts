export type Tour = {
  slug: string
  title: string
  duration: string
  price: string
  description: string
  longDescription: string
  image: string
  imageAlt: string
  groupSize: string
  difficulty: string
  bestSeason: string
  highlights: string[]
  itinerary: { day: string; title: string; detail: string }[]
  included: string[]
}

export const tours: Tour[] = [
  {
    slug: "cultural-bhutan-tour",
    title: "Cultural Bhutan Tour",
    duration: "5 Days",
    price: "NU.33330",
    description:
      "Wander ancient dzongs, sacred temples, and bustling markets while soaking in centuries of living Buddhist heritage.",
    longDescription:
      "Step into the heart of the Last Shangri-La on a seven-day journey through Bhutan's most revered cultural landmarks. From the fortress monasteries of Paro and Thimphu to the fertile valleys of Punakha, you'll trace centuries of living Buddhist tradition alongside expert local guides who open doors that few travelers ever pass through.",
    image: "/tour-cultural.png",
    imageAlt: "A traditional Bhutanese dzong fortress in the Himalayan hills",
    groupSize: "2 – 6 guests",
    difficulty: "Easy",
    bestSeason: "may – jul & Sep – Nov",
    highlights: [
      "Hike to the iconic Tiger's Nest Monastery",
      "Private tour of Punakha Dzong",
      "Visit Thimphu's weekend market and craft bazaar",
      "Traditional farmhouse dinner with a local family",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrival in Phuntsholing", detail: "Complete immigration and permit formalities,move to thimphu" },
      { day: "Day 2", title: "Thimphu Sight seeing", detail: "Visit Memorial Chorten, Takin Preserve, Folk Heritage Museum, and local cultural sites. Enjoy traditional Bhutanese food, handicrafts shopping, and optional archery or café experiences." },
      { day: "Day 3", title: "Thimphu - Punakha", detail: "Drive through scenic Dochula Pass with Himalayan views and 108 chortens. Explore Punakha Dzong, suspension bridge, riverside walks, and optional Chimi Lhakhang visit." },
      { day: "Day 4", title: "Punakha - Paro", detail: "Travel to Paro and visit Rinpung Dzong, National Museum, and Paro town. Optional traditional hot stone bath followed by a cultural dinner experience." },
      { day: "Day 5", title: "Paro - Phuntsholing", detail: "Optional Tiger’s Nest hike or relaxed visit to Kyichu Lhakhang. Return to Phuentsholing via scenic drive with lunch stop en route." },
      
    ],
    included: [
      "All accommodation in boutique heritage hotels",
      "Private licensed guide and driver",
      "All entrance fees and permits",
      "Daily breakfast, and dinner",
      "Private hiace-bus",
      "Experienced licensed Bhutanese guide",
      "Bhutan entry permits and travel assistance",
      "Driver allowance, fuel, parking, and tolls"

    ],
  },
  {
    slug: "himalayan-trek",
    title: "Himalayan Trek",
    duration: "10 Days",
    price: "$1200",
    description:
      "Ascend prayer-flag ridgelines and glacial valleys on a guided high-altitude trek through pristine alpine wilderness.",
    longDescription:
      "Lace up for a ten-day high-altitude adventure across some of the Himalayas' most untouched terrain. This guided trek weaves through glacial valleys, prayer-flag ridgelines, and remote yak-herder settlements, balancing rewarding ascents with comfortable wilderness camps and the warm hospitality of mountain communities.",
    image:
      "https://images.unsplash.com/photo-1486911278844-a81c5267e227?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Snow-capped Himalayan peaks under a clear sky",
    groupSize: "4 – 10 guests",
    difficulty: "Challenging",
    bestSeason: "Apr – Jun & Sep – Oct",
    highlights: [
      "Cross high mountain passes above 4,000m",
      "Camp beneath snow-capped Himalayan giants",
      "Encounter remote yak-herding communities",
      "Stargazing far from any city lights",
    ],
    itinerary: [
      { day: "Day 1 – 2", title: "Arrival & Acclimatization", detail: "Settle into Paro and take gentle warm-up hikes." },
      { day: "Day 3 – 4", title: "Into the Highlands", detail: "Begin the ascent through pine forest into alpine meadows." },
      { day: "Day 5 – 6", title: "High Passes", detail: "Cross dramatic ridgelines strung with prayer flags." },
      { day: "Day 7 – 8", title: "Glacial Valleys", detail: "Trek beside turquoise lakes and grazing yak herds." },
      { day: "Day 9", title: "Descent", detail: "Return through terraced villages to the valley floor." },
      { day: "Day 10", title: "Departure", detail: "Rest, celebrate, and transfer to the airport." },
    ],
    included: [
      "Full camping equipment and gear support",
      "Experienced trekking guide and porters",
      "Breakfast and dinner",
      "Pre- and post-trek hotel stays",
    ],
  },
  {
    slug: "festival-experience",
    title: "Festival Experience",
    duration: "5 Days",
    price: "$1000",
    description:
      "Witness the color and rhythm of a Bhutanese Tshechu festival, with masked dances, music, and joyful celebration.",
    longDescription:
      "Immerse yourself in the color, sound, and spirit of a Bhutanese Tshechu — a centuries-old religious festival where monks and villagers gather for days of masked dance, music, and celebration. Over five days you'll witness sacred performances up close, mingle with local families in their finest dress, and feel the living pulse of Bhutanese culture.",
    image: "/tour-festival.png",
    imageAlt: "Vibrant Bhutanese festival with colorful masked dancers",
    groupSize: "2 – 14 guests",
    difficulty: "Easy",
    bestSeason: "Festival dates vary",
    highlights: [
      "Front-row access to sacred masked dances",
      "Meet performers and local festival-goers",
      "Photograph vibrant traditional costumes",
      "Taste seasonal Bhutanese festival cuisine",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrival in Paro", detail: "Welcome to Bhutan and an orientation to the festival." },
      { day: "Day 2", title: "Festival Day One", detail: "Witness the opening masked dances at the dzong courtyard." },
      { day: "Day 3", title: "Festival Day Two", detail: "Explore deeper rituals and meet local families." },
      { day: "Day 4", title: "Culture & Markets", detail: "Visit temples and shop for handcrafted souvenirs." },
      { day: "Day 5", title: "Departure", detail: "Farewell blessing and transfer to the airport." },
    ],
    included: [
      "Reserved festival viewing arrangements",
      "Private licensed guide and driver",
      "Boutique hotel accommodation",
      "Daily breakfast, lunch, and dinner",
    ],
  },
]

export function getTour(slug: string) {
  return tours.find((t) => t.slug === slug)
}
