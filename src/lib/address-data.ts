// Address data sourced from India Post (indiapost.gov.in) via icbse.com/pincodes
// Only includes villages/localities in the correct sub-district with correct post office mapping

interface VillageEntry {
  name: string;
  postOffice: string;
}

interface CityAddressData {
  name: string;
  description: string;
  district: string;
  policeStation: string;
  state: string;
  pin: number;
  radius: string;
  // Villages with their correct serving post office
  villages: VillageEntry[];
  // Para/locality names within the main town for residential feel
  localParas: string[];
}

// Real villages under Tarakeswar (PIN 712410) - filtered to Tarakeswar sub-district, Hooghly
const tarakeswarVillages: VillageEntry[] = [
  { name: "Bhimpur", postOffice: "Tarakeswar" },
  { name: "Kunjaban", postOffice: "Tarakeswar" },
  { name: "Nandarambati", postOffice: "Tarakeswar" },
  { name: "Naskarpur", postOffice: "Tarakeswar" },
  { name: "Radhanagar", postOffice: "Tarakeswar" },
  { name: "Santoshpur", postOffice: "Tarakeswar" },
  { name: "Sardarpur", postOffice: "Tarakeswar" },
  { name: "Sheikhpur", postOffice: "Tarakeswar" },
  { name: "Bharamalpur", postOffice: "Tarakeswar" },
  { name: "Bishnupur", postOffice: "Tarakeswar" },
  { name: "Ekdalu", postOffice: "Tarakeswar" },
  { name: "Khasbagan", postOffice: "Tarakeswar" },
  { name: "Madpur", postOffice: "Tarakeswar" },
  { name: "Markunda", postOffice: "Tarakeswar" },
  { name: "Mirzapur", postOffice: "Tarakeswar" },
  { name: "Shyampur", postOffice: "Tarakeswar" },
  { name: "Tarakeswar (P)", postOffice: "Tarakeswar" },
  { name: "Tulyan", postOffice: "Tarakeswar" },
  { name: "Ayodhya", postOffice: "Tarakeswar" },
  { name: "Ballabhipur", postOffice: "Tarakeswar" },
  { name: "Bishnubati", postOffice: "Tarakeswar" },
  { name: "Jaykrishnapur", postOffice: "Tarakeswar" },
  { name: "Kora", postOffice: "Tarakeswar" },
  { name: "Kulut", postOffice: "Tarakeswar" },
  { name: "Maheshpur", postOffice: "Tarakeswar" },
  { name: "Manipore", postOffice: "Tarakeswar" },
  { name: "Sahapur (P)", postOffice: "Tarakeswar" },
  { name: "Chaitanyabati", postOffice: "Tarakeswar" },
  { name: "Dharampur", postOffice: "Tarakeswar" },
  { name: "Hanspukur", postOffice: "Tarakeswar" },
  { name: "Ketera", postOffice: "Tarakeswar" },
  { name: "Kotsimul", postOffice: "Tarakeswar" },
  { name: "Manoharpur", postOffice: "Tarakeswar" },
  { name: "Moth Bistupur", postOffice: "Tarakeswar" },
  { name: "Nandanbati", postOffice: "Tarakeswar" },
  { name: "Ramnagar", postOffice: "Tarakeswar" },
  { name: "Sainta", postOffice: "Tarakeswar" },
  { name: "Soaluk", postOffice: "Tarakeswar" },
  { name: "Baikunthapur North", postOffice: "Tarakeswar" },
  { name: "Bakharpur North", postOffice: "Tarakeswar" },
  { name: "Hodilpur", postOffice: "Tarakeswar" },
  { name: "Jamdara", postOffice: "Tarakeswar" },
  { name: "Jaynagar", postOffice: "Tarakeswar" },
  { name: "Kalapukur West", postOffice: "Tarakeswar" },
  { name: "Kanaipur", postOffice: "Tarakeswar" },
  { name: "Madhupur", postOffice: "Tarakeswar" },
  { name: "Natungram", postOffice: "Tarakeswar" },
  { name: "Naypara", postOffice: "Tarakeswar" },
  { name: "Nischintapur", postOffice: "Tarakeswar" },
  { name: "Nizampur", postOffice: "Tarakeswar" },
  { name: "Tarakeswar", postOffice: "Tarakeswar" },
  { name: "Bamunpara", postOffice: "Tarakeswar" },
  { name: "Bhangamora", postOffice: "Tarakeswar" },
  { name: "Binagram", postOffice: "Tarakeswar" },
  { name: "Gobindapur", postOffice: "Tarakeswar" },
  { name: "Gure", postOffice: "Tarakeswar" },
  { name: "Hauli", postOffice: "Tarakeswar" },
  { name: "Kalapukur East", postOffice: "Tarakeswar" },
  { name: "Talpur", postOffice: "Tarakeswar" },
  { name: "Tyagra", postOffice: "Tarakeswar" },
  { name: "Atapur", postOffice: "Tarakeswar" },
  { name: "Baligari", postOffice: "Baligori" },
  { name: "Aligari", postOffice: "Baligori" },
  { name: "Bagbari", postOffice: "Baligori" },
  { name: "Basudebpur", postOffice: "Baligori" },
  { name: "Gopinathpur", postOffice: "Tarakeswar" },
  { name: "Jagajibanpur", postOffice: "Tarakeswar" },
  { name: "Jagannathpur", postOffice: "Tarakeswar" },
  { name: "Kalaikundu", postOffice: "Tarakeswar" },
  { name: "Kashipur", postOffice: "Tarakeswar" },
  { name: "Malikpara", postOffice: "Tarakeswar" },
  { name: "Nachhipur", postOffice: "Tarakeswar" },
  { name: "Rasulpur", postOffice: "Tarakeswar" },
  { name: "Shibpur", postOffice: "Tarakeswar" },
  { name: "Somserpur", postOffice: "Tarakeswar" },
  { name: "Teghari", postOffice: "Tarakeswar" },
  { name: "Dhalyan", postOffice: "Tarakeswar" },
  { name: "Gauribati", postOffice: "Tarakeswar" },
  { name: "Gennipukur", postOffice: "Tarakeswar" },
  { name: "Habibpur", postOffice: "Tarakeswar" },
  { name: "Chakdaha", postOffice: "Tarakeswar" },
  { name: "Chandur", postOffice: "Tarakeswar" },
  { name: "Fulbagan", postOffice: "Tarakeswar" },
  { name: "Gayeshpur", postOffice: "Tarakeswar" },
  { name: "Rambati", postOffice: "Samserpur" },
  { name: "Keshabchak", postOffice: "Keshabchak" },
  { name: "Kanraria", postOffice: "Keshabchak" },
  { name: "Kulteghari", postOffice: "Keshabchak" },
  { name: "Mujpur", postOffice: "Duttapur" },
  { name: "Salepur", postOffice: "Duttapur" },
  { name: "Adangachhi", postOffice: "Duttapur" },
  { name: "Bhanjipur (P)", postOffice: "Tarakeswar" },
  { name: "Sultanpur", postOffice: "Tarakeswar" },
  { name: "Aknapur", postOffice: "Tarakeswar" },
  { name: "Nazirpur", postOffice: "Tarakeswar" },
];

// Real villages under Champadanga (PIN 712401) - filtered to Champadanga S.O., Tarakeswar sub-district, Hooghly
const champadangaVillages: VillageEntry[] = [
  { name: "Bandaipur", postOffice: "Champadanga" },
  { name: "Chhaonapur", postOffice: "Champadanga" },
  { name: "Jangalpara", postOffice: "Champadanga" },
  { name: "Paschim Astara", postOffice: "Champadanga" },
  { name: "Purba Astara", postOffice: "Champadanga" },
  { name: "Sundarush", postOffice: "Champadanga" },
  { name: "Udna", postOffice: "Champadanga" },
  { name: "Binodbati", postOffice: "Champadanga" },
  { name: "Dhaphara", postOffice: "Champadanga" },
  { name: "Ghole", postOffice: "Champadanga" },
  { name: "Kumarchak", postOffice: "Champadanga" },
  { name: "Shyampur", postOffice: "Champadanga" },
  { name: "Balipur North", postOffice: "Champadanga" },
  { name: "Binagram", postOffice: "Champadanga" },
  { name: "Chatrasal", postOffice: "Champadanga" },
  { name: "Chilladangi", postOffice: "Champadanga" },
  { name: "Gholdigrui", postOffice: "Champadanga" },
  { name: "Pairatungi", postOffice: "Champadanga" },
  { name: "Par Shyampur", postOffice: "Champadanga" },
  { name: "Radhanagar", postOffice: "Champadanga" },
  { name: "Ankri Serampore", postOffice: "Champadanga" },
  { name: "Darbeshpur", postOffice: "Champadanga" },
  { name: "Daspur", postOffice: "Champadanga" },
  { name: "Fatepur", postOffice: "Champadanga" },
  { name: "Jagannathpur", postOffice: "Champadanga" },
  { name: "Moktarpur", postOffice: "Champadanga" },
  { name: "Neota", postOffice: "Champadanga" },
  { name: "Pantohari", postOffice: "Champadanga" },
  { name: "Prajapatipur", postOffice: "Champadanga" },
  { name: "Ramnarayanpur", postOffice: "Champadanga" },
  { name: "Sardapara", postOffice: "Champadanga" },
  { name: "Chanpadanga", postOffice: "Champadanga" },
  { name: "Dafarchak", postOffice: "Champadanga" },
  { name: "Kotalpara", postOffice: "Champadanga" },
  { name: "Laskarpur", postOffice: "Champadanga" },
  { name: "Rasulpur", postOffice: "Champadanga" },
  { name: "Sachak", postOffice: "Champadanga" },
  { name: "Shibchak", postOffice: "Champadanga" },
  { name: "Timna", postOffice: "Champadanga" },
  { name: "Arunda", postOffice: "Champadanga" },
  { name: "Balipur South", postOffice: "Champadanga" },
  { name: "Belband", postOffice: "Champadanga" },
  { name: "Gangarambati", postOffice: "Champadanga" },
  { name: "Gobdanga", postOffice: "Champadanga" },
  { name: "Harihar", postOffice: "Champadanga" },
  { name: "Kanakpur", postOffice: "Champadanga" },
  { name: "Naita", postOffice: "Champadanga" },
  { name: "Parbhursitta", postOffice: "Champadanga" },
  { name: "Rashidpur", postOffice: "Champadanga" },
  { name: "Harua", postOffice: "Champadanga" },
  { name: "Nabina", postOffice: "Champadanga" },
  { name: "Ankargaria", postOffice: "Champadanga" },
  { name: "Ankri", postOffice: "Champadanga" },
  { name: "Beremul", postOffice: "Champadanga" },
  { name: "Dhangpara", postOffice: "Champadanga" },
  { name: "Makrar", postOffice: "Champadanga" },
  { name: "Pursurah", postOffice: "Champadanga" },
  { name: "Ramnagar", postOffice: "Champadanga" },
  { name: "Ranabandh", postOffice: "Champadanga" },
  { name: "Tajpur", postOffice: "Champadanga" },
  { name: "Ayampahar Pur", postOffice: "Champadanga" },
];

// Local paras/areas within Tarakeswar town for residential addresses
const tarakeswarParas = [
  "Dakshinpara", "Station Para", "Bazar Para", "Shibpur More",
  "Math Para", "Temple Para", "Hospital Para", "School Para",
  "Post Office Para", "Bus Stand Area", "Kali Mandir Para",
  "Shiva Temple Area", "Joykrishna Bazar Area", "Mahammadpur",
  "Talpukur Area", "Bhattanagar Para", "Balidanga Area",
  "Mangalhati More", "Raghunathpur Bazar",
];

// Local paras/areas within Champadanga town for residential addresses
const champadangaParas = [
  "Bazar Para", "Hospital Para", "School Para", "Mandir Para",
  "Tala Bazar", "Purba Para", "Paschim Para", "Tank Para",
  "Post Office Para", "College Gate Area", "Kali Bari Para",
  "Durga Mandir Area", "Ghosh Para", "Mukherjee Para",
  "Saha Para", "Das Para", "Pal Para",
];

export const cityData: Record<string, CityAddressData> = {
  tarakeswar: {
    name: "Tarakeswar",
    description: "Tarakeswar & nearby villages within 5-6 km radius",
    district: "Hooghly",
    policeStation: "Tarakeswar",
    state: "West Bengal",
    pin: 712410,
    radius: "5-6 km",
    villages: tarakeswarVillages,
    localParas: tarakeswarParas,
  },
  champadanga: {
    name: "Champadanga",
    description: "Champadanga & surrounding villages within 4 km radius",
    district: "Hooghly",
    policeStation: "Tarakeswar",
    state: "West Bengal",
    pin: 712401,
    radius: "4 km",
    villages: champadangaVillages,
    localParas: champadangaParas,
  },
};

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomHouseNumber(): string {
  const types = [
    () => `${Math.floor(Math.random() * 200) + 1}`, // 1-200
    () => `${Math.floor(Math.random() * 50) + 1}/${Math.floor(Math.random() * 10) + 1}`, // 12/3
    () => `${Math.floor(Math.random() * 20) + 1}, ${Math.floor(Math.random() * 10) + 1}`, // 5, 3
  ];
  return randomItem(types)();
}

function randomWardNumber(): string {
  return `Ward No. ${Math.floor(Math.random() * 15) + 1}`;
}

/**
 * Generate a realistic residential address.
 *
 * Uses proper Indian postal format with real village names mapped to
 * their correct post offices as per India Post data.
 *
 * Formats used:
 * 1. Vill. + P.O. + P.S. + Dist. + State - PIN  (village address)
 * 2. H.No. + Para + Village + P.O. + Dist. + State - PIN  (house in village)
 * 3. Ward No. + Town + P.O. + Dist. + State - PIN  (municipal address)
 * 4. Para/Area + Village + P.O. + Dist. + State - PIN  (area-based)
 */
export function generateAddress(cityKey: string): string {
  const city = cityData[cityKey];
  if (!city) return "Unknown city";

  const village = randomItem(city.villages);
  const formatRoll = Math.random();

  if (formatRoll < 0.35) {
    // Format 1: Standard village postal format
    // Vill. Ramnagar, P.O. Tarakeswar, P.S. Tarakeswar, Dist. Hooghly, West Bengal - 712410
    return `Vill. ${village.name}, P.O. ${village.postOffice}, P.S. ${city.policeStation}, Dist. ${city.district}, ${city.state} - ${city.pin}`;
  } else if (formatRoll < 0.60) {
    // Format 2: House number + para + village
    // H.No. 45/3, Dakshinpara, Bhimpur, P.O. Tarakeswar, Dist. Hooghly, West Bengal - 712410
    const houseNo = randomHouseNumber();
    const para = randomItem(city.localParas);
    return `H.No. ${houseNo}, ${para}, ${village.name}, P.O. ${village.postOffice}, Dist. ${city.district}, ${city.state} - ${city.pin}`;
  } else if (formatRoll < 0.80) {
    // Format 3: Ward-based (town municipal area)
    // Ward No. 7, Tarakeswar, P.O. Tarakeswar, Dist. Hooghly, West Bengal - 712410
    const ward = randomWardNumber();
    const townVillage = city.name === "Tarakeswar" ? "Tarakeswar" : "Champadanga";
    return `${ward}, ${townVillage}, P.O. ${townVillage}, Dist. ${city.district}, ${city.state} - ${city.pin}`;
  } else {
    // Format 4: Simpler format with para + village
    // Joykrishna Bazar Area, Ramnagar, P.O. Tarakeswar, Hooghly, West Bengal - 712410
    const para = randomItem(city.localParas);
    return `${para}, ${village.name}, P.O. ${village.postOffice}, ${city.district}, ${city.state} - ${city.pin}`;
  }
}

export function generateMultipleAddresses(cityKey: string, count: number): string[] {
  const addresses: string[] = [];
  for (let i = 0; i < count; i++) {
    addresses.push(generateAddress(cityKey));
  }
  return addresses;
}
