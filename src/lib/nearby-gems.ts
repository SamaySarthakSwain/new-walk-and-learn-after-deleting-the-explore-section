export type NearbyGem = {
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

export const nearbyGems: NearbyGem[] = [
  {
    id: 'atri_hot_spring',
    name: 'Atri (Hot Spring)',
    city: 'Khordha',
    coordinates: { lat: 20.228, lng: 85.536 },
    description: 'Famous for its perennial hot spring which is reputed to have medicinal properties.',
    imageId: 'atri_hot_spring'
  },
  {
    id: 'barunei_hills',
    name: 'Barunei Hills',
    city: 'Khordha',
    coordinates: { lat: 20.211, lng: 85.679 },
    description: 'A historic place with a temple of Goddess Barunei. It is a popular trekking spot near Bhubaneswar.',
    imageId: 'barunei_hills'
  },
  {
    id: 'shishupalgarh_fort',
    name: 'Shishupalgarh Fort',
    city: 'Bhubaneswar',
    coordinates: { lat: 20.233, lng: 85.850 },
    description: 'The ruins of an ancient fort, believed to date back to the 7th century BC. It is one of the largest and best-preserved ancient fortifications in India.',
    imageId: 'shishupalgarh_fort'
  },
  {
    id: 'deras_dam',
    name: 'Deras Dam',
    city: 'Bhubaneswar',
    coordinates: { lat: 20.301, lng: 85.716 },
    description: 'A serene dam located on the outskirts of Bhubaneswar, inside the Chandaka Elephant Sanctuary. A perfect spot for picnics and nature walks.',
    imageId: 'deras_dam'
  }
];