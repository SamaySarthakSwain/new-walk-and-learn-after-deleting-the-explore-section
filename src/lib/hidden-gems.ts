export type HiddenGem = {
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

export const hiddenGems: HiddenGem[] = [
  {
    id: 'harishankar',
    name: 'Harishankar Temple',
    city: 'Balangir',
    coordinates: { lat: 20.8879, lng: 82.8576 },
    description: 'A temple on the southern slope of the Gandhamardan hills, known for its scenic beauty and a stream passing on the granite bed.',
    imageId: 'harishankar_temple'
  },
  {
    id: 'nrusinghanath',
    name: 'Nrusinghanath Temple',
    city: 'Bargarh',
    coordinates: { lat: 20.9234, lng: 82.723 },
    description: 'Located at the foot of the Gandhamardhan hills, this ancient temple is a popular pilgrimage site with waterfalls nearby.',
    imageId: 'nrusinghanath_temple'
  },
  {
    id: 'chandipur_beach',
    name: 'Chandipur Beach',
    city: 'Balasore',
    coordinates: { lat: 21.464, lng: 87.0312 },
    description: 'A unique beach where the sea recedes up to 5 kilometers during low tide, allowing one to walk on the sea bed.',
    imageId: 'chandipur_beach'
  },
  {
    id: 'saptasajya',
    name: 'Saptasajya',
    city: 'Dhenkanal',
    coordinates: { lat: 20.6128, lng: 85.7891 },
    description: 'A place of scenic beauty with a holy shrine of Lord Rama. It is a popular picnic spot surrounded by lush green forests.',
    imageId: 'saptasajya_scenery'
  },
  {
    id: 'debrigarh_sanctuary',
    name: 'Debrigarh Wildlife Sanctuary',
    city: 'Bargarh',
    coordinates: { lat: 21.5333, lng: 83.6 },
    description: 'Located near Hirakud Dam, this sanctuary is rich in flora and fauna, including Indian bison, sambar, and a variety of birds.',
    imageId: 'debrigarh_wildlife'
  }
];
