// Address data sourced from India Post (indiapost.gov.in) via icbse.com/pincodes
// Wikipedia (en.wikipedia.org) for CD Block village lists
// Only includes villages/localities in the correct sub-district with correct post office mapping

export interface VillageEntry {
  name: string;
  postOffice: string;
}

export interface CityAddressData {
  name: string;
  emoji: string;
  description: string;
  district: string;
  policeStation: string;
  subDivision: string;
  state: string;
  pin: number;
  radius: string;
  // Villages with their correct serving post office
  villages: VillageEntry[];
  // Para/locality names within the main town for residential feel
  localParas: string[];
}

// ======== TAREKESWAR (PIN 712410) ========
// Tarakeswar Municipality, Tarakeswar CD Block, Chinsurah subdivision
// Real villages under Tarakeswar (PIN 712410)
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
  { name: "Mozepur", postOffice: "Tarakeswar" },
  { name: "Makhla", postOffice: "Tarakeswar" },
];

// ======== CHAMPADANGA (PIN 712401) ========
// Champadanga S.O., Tarakeswar CD Block, Chinsurah subdivision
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

// ======== ARAMBAGH (PIN 712601) ========
// Arambagh Municipality & CD Block, Arambagh subdivision, Hooghly
// Source: Wikipedia (Arambagh CD block), India Post PIN 712601
// Post offices: Arambagh H.O., Arambagh Court S.O., Krishnapur S.O., Natunbazar S.O., Paschim Shibpur B.O.
const arambaghVillages: VillageEntry[] = [
  // Arambagh town area
  { name: "Arambagh", postOffice: "Arambagh" },
  { name: "Arambagh Court", postOffice: "Arambagh Court" },
  // Gram Panchayat areas and nearby villages (from Wikipedia CD Block data)
  { name: "Shyambazar", postOffice: "Arambagh" },
  { name: "Satberia", postOffice: "Arambagh" },
  { name: "Parul", postOffice: "Arambagh" },
  { name: "Memanpur", postOffice: "Arambagh" },
  { name: "Mamudpur", postOffice: "Arambagh" },
  { name: "Madhabpur", postOffice: "Arambagh" },
  { name: "Kanpur", postOffice: "Arambagh" },
  { name: "Kayapat", postOffice: "Arambagh" },
  { name: "Hat Basantapur", postOffice: "Arambagh" },
  { name: "Hamirbati", postOffice: "Arambagh" },
  { name: "Gourhati", postOffice: "Arambagh" },
  { name: "Fului", postOffice: "Arambagh" },
  { name: "Dihi", postOffice: "Arambagh" },
  { name: "Bayara", postOffice: "Arambagh" },
  { name: "Bhalia", postOffice: "Arambagh" },
  { name: "Bali Dewanganj", postOffice: "Arambagh" },
  { name: "Badanganj", postOffice: "Arambagh" },
  { name: "Gar Mandaran", postOffice: "Arambagh" },
  { name: "Dakshin Narayanpur", postOffice: "Arambagh" },
  { name: "Natibpur", postOffice: "Arambagh" },
  { name: "Shrirampur", postOffice: "Arambagh" },
  { name: "Radhanagore", postOffice: "Arambagh" },
  { name: "Keshabpur", postOffice: "Arambagh" },
  { name: "Bengai", postOffice: "Arambagh" },
  // Gourhati GP area
  { name: "Gaurhati", postOffice: "Arambagh" },
  { name: "Haraditya", postOffice: "Arambagh" },
  { name: "Amgaon", postOffice: "Arambagh" },
  { name: "Dihi Bagnan", postOffice: "Arambagh" },
  { name: "Dihi Bayara", postOffice: "Arambagh" },
  // Arandi GP area
  { name: "Arandi", postOffice: "Arambagh" },
  { name: "Batanal", postOffice: "Arambagh" },
  // Krishnapur S.O. area
  { name: "Krishnapur", postOffice: "Krishnapur" },
  { name: "Natunbazar", postOffice: "Natunbazar" },
  { name: "Paschim Shibpur", postOffice: "Paschim Shibpur" },
  // More villages within 5-6 km radius from Wikipedia map
  { name: "Sarisdanga", postOffice: "Arambagh" },
  { name: "Mondalpur", postOffice: "Arambagh" },
  { name: "Bankati", postOffice: "Arambagh" },
  { name: "Bhusanda", postOffice: "Arambagh" },
  { name: "Daspur", postOffice: "Arambagh" },
  { name: "Gopinagar", postOffice: "Arambagh" },
  { name: "Jugipara", postOffice: "Arambagh" },
  { name: "Keotara", postOffice: "Arambagh" },
  { name: "Lohagara", postOffice: "Arambagh" },
  { name: "Mandra", postOffice: "Arambagh" },
  { name: "Mulgram", postOffice: "Arambagh" },
  { name: "Nayabasan", postOffice: "Arambagh" },
  { name: "Panchberia", postOffice: "Arambagh" },
  { name: "Raghunathpur", postOffice: "Arambagh" },
  { name: "Saharakandi", postOffice: "Arambagh" },
  { name: "Sankarpur", postOffice: "Arambagh" },
  { name: "Tejpur", postOffice: "Arambagh" },
  { name: "Uttar Raypur", postOffice: "Arambagh" },
];

// ======== HARIPAL (PIN 712403) ========
// Haripal CD Block, Chandannagore subdivision, Hooghly
// Source: Wikipedia (Haripal CD block), India Post PIN 712403
// Post offices: Haripal S.O., Basuri B.O., Dalapatipur B.O., Mora B.O.
const haripalVillages: VillageEntry[] = [
  // Haripal town area
  { name: "Haripal", postOffice: "Haripal" },
  { name: "Khamar Chandi", postOffice: "Haripal" },
  // From Wikipedia: villages in Haripal CD Block
  { name: "Bargachhia", postOffice: "Haripal" },
  { name: "Jejur", postOffice: "Haripal" },
  { name: "Bandipur", postOffice: "Haripal" },
  { name: "Malia", postOffice: "Haripal" },
  { name: "Shripatipur", postOffice: "Haripal" },
  { name: "Paschim Gopinathpur", postOffice: "Haripal" },
  { name: "Dwarhatta", postOffice: "Haripal" },
  { name: "Nalikul", postOffice: "Haripal" },
  // Adjacent villages mentioned in Wikipedia
  { name: "Chandinagar", postOffice: "Haripal" },
  { name: "Raghubati", postOffice: "Haripal" },
  { name: "Aminpur", postOffice: "Haripal" },
  { name: "Gopinagar", postOffice: "Haripal" },
  { name: "Khamarchandi", postOffice: "Haripal" },
  // From map: nearby locations within radius
  { name: "Barun Napara", postOffice: "Haripal" },
  { name: "Dadpur", postOffice: "Haripal" },
  { name: "Polba", postOffice: "Haripal" },
  { name: "Gurap", postOffice: "Haripal" },
  { name: "Dhaniakhali", postOffice: "Haripal" },
  { name: "Borai", postOffice: "Haripal" },
  { name: "Baruipara", postOffice: "Haripal" },
  { name: "Jagatnagar", postOffice: "Haripal" },
  { name: "Nasibpur", postOffice: "Haripal" },
  { name: "Singur", postOffice: "Haripal" },
  { name: "Balarambati", postOffice: "Haripal" },
  { name: "Bargachhia", postOffice: "Haripal" },
  // Basuri B.O. area
  { name: "Basuri", postOffice: "Basuri" },
  { name: "Mora", postOffice: "Mora" },
  { name: "Dalapatipur", postOffice: "Dalapatipur" },
  // More Haripal CD Block villages
  { name: "Teghari", postOffice: "Haripal" },
  { name: "Rajbalhat", postOffice: "Haripal" },
  { name: "Santoshpur", postOffice: "Haripal" },
  { name: "Deulpur", postOffice: "Haripal" },
  { name: "Basudebpur", postOffice: "Haripal" },
  { name: "Haripur", postOffice: "Haripal" },
  { name: "Bhurkuna", postOffice: "Haripal" },
  { name: "Khasjan", postOffice: "Haripal" },
  { name: "Mongalkote", postOffice: "Haripal" },
  { name: "Panchberia", postOffice: "Haripal" },
  { name: "Shibpur", postOffice: "Haripal" },
  { name: "Kanashar", postOffice: "Haripal" },
  { name: "Banagram", postOffice: "Haripal" },
  { name: "Rustampur", postOffice: "Haripal" },
  { name: "Daspur", postOffice: "Haripal" },
  { name: "Garalgachha", postOffice: "Haripal" },
  { name: "Ghoshpur", postOffice: "Haripal" },
  { name: "Kalyanpur", postOffice: "Haripal" },
  { name: "Majdia", postOffice: "Haripal" },
  { name: "Bhadrakali", postOffice: "Haripal" },
  { name: "Kashpur", postOffice: "Haripal" },
  { name: "Shyampur", postOffice: "Haripal" },
];

// ======== LOCAL PARAS ========
const tarakeswarParas = [
  "Dakshinpara", "Station Para", "Bazar Para", "Shibpur More",
  "Math Para", "Temple Para", "Hospital Para", "School Para",
  "Post Office Para", "Bus Stand Area", "Kali Mandir Para",
  "Shiva Temple Area", "Joykrishna Bazar Area", "Mahammadpur",
  "Talpukur Area", "Bhattanagar Para", "Balidanga Area",
  "Mangalhati More", "Raghunathpur Bazar",
];

const champadangaParas = [
  "Bazar Para", "Hospital Para", "School Para", "Mandir Para",
  "Tala Bazar", "Purba Para", "Paschim Para", "Tank Para",
  "Post Office Para", "College Gate Area", "Kali Bari Para",
  "Durga Mandir Area", "Ghosh Para", "Mukherjee Para",
  "Saha Para", "Das Para", "Pal Para",
];

const arambaghParas = [
  "Natunbazar Area", "Court Road Para", "Municipal Area",
  "Bus Stand Para", "Dwarakeswar Ghat Para", "Kali Mandir Para",
  "Post Office Para", "Hospital Road", "Bhangor More",
  "Kolkata Road Area", "Bardhaman Road Para", "Shib Bazar Area",
  "Shantinagar", "Netaji Para", "Dey Para", "Saha Para",
  "Gopalpur Road", "Jamindar Para", "Uttarpara Area",
];

const haripalParas = [
  "Boro Bazar Area", "College Road Para", "Station Road Area",
  "Khamarchandi More", "Post Office Para", "Dwarhatta Road",
  "Polba Road Para", "Basuri More", "Gurap Road Area",
  "Kali Mandir Para", "Hospital Para", "Tala Bazar",
  "Netaji Para", "Dadpur More", "Shibpur Area",
  "Gopinagar Para", "Jagatnagar More", "Santoshpur Road",
];

// ======== LANDMARKS for address enrichment ========
const tarakeswarLandmarks = [
  "Near Tarakeswar Temple", "Near Bus Stand", "Near Railway Station",
  "Near Post Office", "Near Kali Mandir", "Near Bhattanagar Market",
  "Opposite Joykrishna Bazar", "Near Shibpur More", "Near School",
];

const champadangaLandmarks = [
  "Near Champadanga Bazar", "Near Post Office", "Near College",
  "Near Hospital", "Near Kali Mandir", "Near Tala Bazar",
  "Near Tank Para", "Near Durga Mandir",
];

const arambaghLandmarks = [
  "Near Arambagh Court", "Near Bus Stand", "Near Dwarakeswar River Ghat",
  "Near Post Office", "Near Natunbazar", "Near Municipality Office",
  "Near Kali Mandir", "Near Railway Station", "Near Bhangor More",
];

const haripalLandmarks = [
  "Near Haripal Bazar", "Near College", "Near Railway Station",
  "Near Post Office", "Near Dwarhatta Temple", "Near Khamarchandi More",
  "Near Kali Mandir", "Near Hospital", "Near Gurap Road Crossing",
];

// ======== EXPORTED CITY DATA ========
export const cityData: Record<string, CityAddressData> = {
  tarakeswar: {
    name: "Tarakeswar",
    emoji: "\u{1F6D4}",
    description: "Tarakeswar & nearby villages within 5-6 km radius",
    district: "Hooghly",
    policeStation: "Tarakeswar",
    subDivision: "Chinsurah",
    state: "West Bengal",
    pin: 712410,
    radius: "5-6 km",
    villages: tarakeswarVillages,
    localParas: tarakeswarParas,
  },
  champadanga: {
    name: "Champadanga",
    emoji: "\u{1F3D8}\uFE0F",
    description: "Champadanga & surrounding villages within 4 km radius",
    district: "Hooghly",
    policeStation: "Tarakeswar",
    subDivision: "Chinsurah",
    state: "West Bengal",
    pin: 712401,
    radius: "4 km",
    villages: champadangaVillages,
    localParas: champadangaParas,
  },
  arambagh: {
    name: "Arambagh",
    emoji: "\u{1F3DB}\uFE0F",
    description: "Arambagh & nearby villages within 5-6 km radius",
    district: "Hooghly",
    policeStation: "Arambagh",
    subDivision: "Arambagh",
    state: "West Bengal",
    pin: 712601,
    radius: "5-6 km",
    villages: arambaghVillages,
    localParas: arambaghParas,
  },
  haripal: {
    name: "Haripal",
    emoji: "\u{1F3EF}",
    description: "Haripal & surrounding villages within 4 km radius",
    district: "Hooghly",
    policeStation: "Haripal",
    subDivision: "Chandannagore",
    state: "West Bengal",
    pin: 712403,
    radius: "4 km",
    villages: haripalVillages,
    localParas: haripalParas,
  },
};

// ======== UTILITY FUNCTIONS ========
function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomHouseNumber(): string {
  const types = [
    () => `${Math.floor(Math.random() * 200) + 1}`,
    () => `${Math.floor(Math.random() * 50) + 1}/${Math.floor(Math.random() * 10) + 1}`,
    () => `${Math.floor(Math.random() * 20) + 1}, ${Math.floor(Math.random() * 10) + 1}`,
  ];
  return randomItem(types)();
}

function randomWardNumber(): string {
  return `Ward No. ${Math.floor(Math.random() * 15) + 1}`;
}

const landmarksMap: Record<string, string[]> = {
  tarakeswar: tarakeswarLandmarks,
  champadanga: champadangaLandmarks,
  arambagh: arambaghLandmarks,
  haripal: haripalLandmarks,
};

// ======== BENGALI NAMES ========
export const bengaliSurnames: string[] = [
  "Sarkar", "Mondal", "Ghosh", "Das", "Mukherjee", "Banerjee", "Chatterjee",
  "Bhattacharjee", "Samanta", "Das Gupta", "Gupta", "Sen", "Dutta", "Roy",
  "Manna", "Shaw", "Karmakar", "Singha", "Mandal", "Jana", "Maji", "Pal",
  "Saha", "Haldar", "Adhikari", "Pramanik", "Ghosh", "Sardar", "Biswas",
  "Khan", "Barman", "Kundu", "Giri", "Naskar", "Bera", "Pai", "Dey",
  "Mishra", "Chakraborty", "Dhar", "Chakrabarti", "De", "Chakraborty",
  "Purohit", "Bhattacharya", "Mukhopadhyay", "Chattopadhyay", "Bandyopadhyay",
  "Gangopadhyay", "Mukherji", "Banerji", "Sengupta", "Konar", "Som",
  "Laha", "Sinha", "Bose", "Nag", "Bag", "Goswami", "Rakshit", "Datta",
  "Hait", "Nayak", "Mukherji", "Palit", "Lahiri", "Sanyal", "Ganguly",
  "Thakur", "Choudhury", "Maiti", "Patra", "Bhakat", "Aich", "Mallik",
  "Podder", "Koley", "Dolui", "Sutar", "Dhibar", "Mondol", "Sikdar",
];

const bengaliBoyFirstNames: string[] = [
  "Arjun", "Rohan", "Rahul", "Soumya", "Sourav", "Anik", "Anupam", "Anindya",
  "Arnab", "Avik", "Bikram", "Bappi", "Bodhisattva", "Biswajit", "Chandranath",
  "Debashis", "Debjyoti", "Deepak", "Dipak", "Gautam", "Gourab", "Himanshu",
  "Indranil", "Jishu", "Kaushik", "Krishnendu", "Mainak", "Mithun", "Nikhil",
  "Pijush", "Pradipta", "Pranab", "Prasanta", "Pritam", "Rajdeep", "Rajarshi",
  "Ranojit", "Ritam", "Rupak", "Sagar", "Sanjay", "Santu", "Saswata",
  "Shantanu", "Shouvik", "Sourin", "Subhajit", "Subham", "Sudip", "Sujay",
  "Sujit", "Suman", "Sunil", "Supratim", "Suraj", "Tapan", "Tanmoy",
  "Utpal", "Vikas", "Abhishek", "Aditya", "Akash", "Amit", "Ambarish",
  "Anirban", "Ankush", "Arup", "Bharat", "Bhaskar", "Debabrata", "Dhrubajyoti",
  "Gargi", "Joydeep", "Kalyan", "Lakshman", "Madhab", "Nabin", "Partha",
  "Phalguni", "Rabi", "Raju", "Rana", "Rathin", "Sabyasachi", "Sanat",
  "Siddharth", "Somnath", "Srijan", "Tarun", "Tridib", "Uttam", "Bulu",
  "Chhoton", "Tuhin", "Ronti", "Jhilik", "Khokan", "Mantu", "Babu",
  "Swapan", "Tapan", "Nirmal", "Gopal", "Shyamal", "Amal", "Niranjan",
];

const bengaliGirlFirstNames: string[] = [
  "Anushka", "Anwesha", "Ankita", "Aparajita", "Bidisha", "Chandrima",
  "Debasmita", "Deboshree", "Dipanwita", "Disha", "Gargi", "Isha",
  "Indrani", "Jaya", "Koyel", "Laboni", "Moumita", "Mousumi",
  "Nandini", "Oishiki", "Piu", "Poushali", "Priya", "Rimpa",
  "Riya", "Rupam", "Saheli", "Sanchita", "Sandipta", "Shreya",
  "Sneha", "Somiya", "Soumi", "Srabanti", "Subhra", "Suchismita",
  "Sujata", "Tanushree", "Titas", "Titir", "Tulika", "Uma",
  "Ananya", "Aparna", "Barsha", "Chhaya", "Dola", "Gitanjali",
  "Jayanti", "Kamala", "Lata", "Mala", "Mamata", "Nilima",
  "Pallabi", "Parna", "Ruma", "Sabita", "Sharmila", "Shikha",
  "Shruti", "Sumitra", "Sunita", "Swapna", "Trina", "Keya",
  "Banani", "Chaitali", "Dipali", "Karabi", "Mandakranta", "Ratna",
  "Lipi", "Bhaswati", "Mrittika", "Anindita", "Piyali", "Pallavi",
  "Chandrani", "Mohan", "Runu", "Buni", "Bhabani", "Tushi",
  "Shimul", "Minati", "Kanak", "Alpana", "Kalyani", "Sabarna",
];

export function generateBengaliName(gender: 'boy' | 'girl'): string {
  const surname = randomItem(bengaliSurnames);
  const firstName = gender === 'boy'
    ? randomItem(bengaliBoyFirstNames)
    : randomItem(bengaliGirlFirstNames);
  return `${firstName} ${surname}`;
}

export interface GeneratedAddress {
  fullAddress: string;
  city: string;
  state: string;
  pin: number;
  postOffice: string;
  village: string;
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
 * 4. Para/Area + Near Landmark + Village + P.O. + Dist. + State - PIN
 * 5. H.No. + Near Landmark + Town + P.O. + Dist. + State - PIN
 */
export function generateAddress(cityKey: string): GeneratedAddress {
  const city = cityData[cityKey];
  if (!city) {
    return { fullAddress: "Unknown city", city: "Unknown", state: "", pin: 0, postOffice: "", village: "" };
  }

  const village = randomItem(city.villages);
  const landmarks = landmarksMap[cityKey] || [];
  const formatRoll = Math.random();
  let fullAddress: string;

  if (formatRoll < 0.25) {
    // Format 1: Standard village postal format
    fullAddress = `Vill. ${village.name}, P.O. ${village.postOffice}, P.S. ${city.policeStation}, Dist. ${city.district}, ${city.state} - ${city.pin}`;
  } else if (formatRoll < 0.45) {
    // Format 2: House number + para + village
    const houseNo = randomHouseNumber();
    const para = randomItem(city.localParas);
    fullAddress = `H.No. ${houseNo}, ${para}, ${village.name}, P.O. ${village.postOffice}, Dist. ${city.district}, ${city.state} - ${city.pin}`;
  } else if (formatRoll < 0.60) {
    // Format 3: Ward-based (town municipal area)
    const ward = randomWardNumber();
    fullAddress = `${ward}, ${city.name}, P.O. ${city.name}, P.S. ${city.policeStation}, Dist. ${city.district}, ${city.state} - ${city.pin}`;
  } else if (formatRoll < 0.78) {
    // Format 4: Para + Near Landmark + Village
    const para = randomItem(city.localParas);
    const landmark = randomItem(landmarks);
    fullAddress = `${para}, ${landmark}, ${village.name}, P.O. ${village.postOffice}, Dist. ${city.district}, ${city.state} - ${city.pin}`;
  } else {
    // Format 5: House No + Near Landmark + Town
    const houseNo = randomHouseNumber();
    const landmark = randomItem(landmarks);
    fullAddress = `H.No. ${houseNo}, ${landmark}, ${city.name}, P.O. ${city.name}, Dist. ${city.district}, ${city.state} - ${city.pin}`;
  }

  return {
    fullAddress,
    city: city.name,
    state: city.state,
    pin: city.pin,
    postOffice: village.postOffice,
    village: village.name,
  };
}

export function generateMultipleAddresses(cityKey: string, count: number): GeneratedAddress[] {
  const addresses: GeneratedAddress[] = [];
  for (let i = 0; i < count; i++) {
    addresses.push(generateAddress(cityKey));
  }
  return addresses;
}
