export interface CityAddressData {
  name: string;
  description: string;
  radius: string;
  roads: string[];
  landmarks: string[];
  villages: string[];
  pinCodes: number[];
  mainPin: number;
}

export const cityData: Record<string, CityAddressData> = {
  tarakeswar: {
    name: "Tarakeswar",
    description: "Tarakeswar & nearby villages",
    radius: "5-6 km",
    roads: [
      "Bhimpur Road",
      "Station Road",
      "Haripal Road",
      "Arambag Road",
      "Dantan Road",
      "Gopinathpur Road",
      "Joykrishna Bazar Road",
      "Khaspur Road",
      "Tarkeshwar-Medinipur Road",
      "Raghunathpur Road",
      "Shibpur Road",
      "Balidanga Road",
      "Mangalhati Road",
      "Talpukur Road",
      "Sankarpur Road",
      "Jha Road",
      "Chak Kashipur Road",
      "Natun Pukur Road",
      "Benachapra Road",
      "Mohishadal Road",
      "Parulia Road",
      "Kandra Road",
      "Gopalpur Road",
      "Chanditala Road",
      "Masid Bari Road",
      "Bamanpukur Road",
    ],
    landmarks: [
      "Joykrishna Bazar",
      "Tarakeswar Temple Area",
      "Station Para",
      "Bazar Para",
      "Mahammadpur More",
      "Haridevpur",
      "Shibpur More",
      "Talpukur More",
      "Bhattanagar",
      "Balidanga More",
      "Mangalhati Bazar",
      "Khaspur More",
      "Gopinathpur Area",
      "Raghunathpur Bazar",
      "Sankarpur",
      "Dakshinpara",
      "School Para",
      "Hospital More",
      "Post Office Area",
      "Police Station Road",
      "Bus Stand More",
      "Gram Panchayat Area",
      "Kali Mandir Road",
      "Shiva Temple Area",
      "Radhanagar More",
      "Baghbati More",
      "Dwarka Bari Road",
      "Jamtala More",
    ],
    villages: [
      "Tarakeswar",
      "Bhimpur",
      "Ramnagar",
      "Mozepur",
      "Joykrishnapur",
      "Talpukur",
      "Bhattanagar",
      "Balidanga",
      "Mangalhati",
      "Khaspur",
      "Gopinathpur",
      "Raghunathpur",
      "Sankarpur",
      "Shyampur",
      "Shiber Bazar",
      "Mahammadpur",
      "Dakshin Tarakeswar",
      "Chak Kashipur",
      "Natun Pukur",
      "Benachapra",
      "Mohishadal",
      "Parulia",
      "Kandra",
      "Gopalpur",
      "Chanditala",
      "Bamanpukur",
      "Haridevpur",
      "Jha",
      "Baghbati",
      "Radhanagar",
      "Dwarkapur",
      "Jamtala",
    ],
    pinCodes: [712410, 712409],
    mainPin: 712410,
  },
  champadanga: {
    name: "Champadanga",
    description: "Champadanga & surrounding areas",
    radius: "4 km",
    roads: [
      "Champadanga Main Road",
      "Arambag Road",
      "Tarakeswar Road",
      "Haripal Road",
      "Banshtala Road",
      "Gopalnagar Road",
      "Jagadishpur Road",
      "Jhamat Road",
      "Baraberia Road",
      "Kshetrapur Road",
      "Purba Champadanga Road",
      "Paschim Champadanga Road",
      "Hospital Road",
      "School Lane",
      "College Road",
      "Tank Road",
      "Goalpara Road",
      "Shyampur Road",
      "Jamalpur Road",
      "Dhadika Road",
      "Naiti Road",
      "Harirampur Road",
    ],
    landmarks: [
      "Champadanga Bazar",
      "Hospital More",
      "School Para",
      "Mandir Para",
      "Tala Bazar",
      "Purba Bazar",
      "Paschim Bazar",
      "Station Road More",
      "Bus Stand Area",
      "Post Office More",
      "College Gate Area",
      "Tank Para",
      "Gram Panchayat Road",
      "Kali Bari More",
      "Durga Mandir Area",
      "Masjid Bari",
      "Christian Church Road",
      "Rabindra Sarobar Road",
      "Netaji Park Area",
      "Vivekananda Road",
    ],
    villages: [
      "Champadanga",
      "Goalpara",
      "Shyampur",
      "Jamalpur",
      "Dhadika",
      "Naiti",
      "Harirampur",
      "Banshtala",
      "Gopalnagar",
      "Jagadishpur",
      "Jhamat",
      "Baraberia",
      "Kshetrapur",
      "Purba Champadanga",
      "Paschim Champadanga",
      "Kalyanpur",
      "Madhya Champadanga",
      "Uttar Champadanga",
      "Dakshin Champadanga",
      "Ashoknagar",
      "Shantinagar",
      "Rabindra Nagar",
    ],
    pinCodes: [712407, 712410, 712411],
    mainPin: 712407,
  },
};

export function generateAddress(cityKey: string): string {
  const city = cityData[cityKey];
  if (!city) return "Unknown city";

  const randomItem = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
  const randomPin = (): number => {
    // 80% chance main PIN, 20% others
    if (Math.random() < 0.8) return city.mainPin;
    const others = city.pinCodes.filter((p) => p !== city.mainPin);
    return randomItem(others);
  };

  const road = randomItem(city.roads);
  const landmark = randomItem(city.landmarks);
  const village = randomItem(city.villages);
  const pin = randomPin();

  return `${road}, ${landmark}, ${village}, West Bengal - ${pin}`;
}

export function generateMultipleAddresses(cityKey: string, count: number): string[] {
  const addresses: string[] = [];
  for (let i = 0; i < count; i++) {
    addresses.push(generateAddress(cityKey));
  }
  return addresses;
}
