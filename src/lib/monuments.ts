export type Monument = {
  id: string;
  name: string;
  city: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  description: string;
  imageId: string;
};

export const monuments: Monument[] = [
  {
    id: 'konark',
    name: 'Konark Sun Temple',
    city: 'Konark',
    coordinates: { lat: 19.8876, lng: 86.0945 },
    description: 'A 13th-century CE sun temple, attributed to king Narasimhadeva I. It is a classic example of Kalinga architecture and a UNESCO World Heritage Site.',
    imageId: 'konark_sun_temple'
  },
  {
    id: 'jagannath',
    name: 'Jagannath Temple',
    city: 'Puri',
    coordinates: { lat: 19.8040, lng: 85.8173 },
    description: 'An important Hindu temple dedicated to Jagannath, a form of Vishnu. It is famous for its annual Ratha Yatra, or chariot festival.',
    imageId: 'jagannath_temple'
  },
  {
    id: 'lingaraj',
    name: 'Lingaraj Temple',
    city: 'Bhubaneswar',
    coordinates: { lat: 20.2380, lng: 85.8334 },
    description: 'A Hindu temple dedicated to Shiva and one of the oldest temples in Bhubaneswar. The temple represents the quintessence of the Kalinga architecture.',
    imageId: 'lingaraj_temple'
  },
  {
    id: 'dhauli',
    name: 'Dhauli Shanti Stupa',
    city: 'Bhubaneswar',
    coordinates: { lat: 20.1927, lng: 85.8398 },
    description: 'A Buddhist stupa, also known as a peace pagoda, located on the site of the Kalinga War. It was built to represent peace and compassion.',
    imageId: 'dhauli_shanti_stupa'
  },
  {
    id: 'udayagiri',
    name: 'Udayagiri & Khandagiri Caves',
    city: 'Bhubaneswar',
    coordinates: { lat: 20.2617, lng: 85.7877 },
    description: 'Partly natural and partly artificial caves of archaeological, historical and religious importance. They are believed to be carved out as residential blocks for Jain monks.',
    imageId: 'udayagiri_khandagiri_caves'
  }
];
