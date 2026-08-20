import { University, Vendor, Product, PriceComparisonItem, SecondHandListing, FoodItem, FoodVendorLocation } from '../types';

export const UNIVERSITIES: University[] = [
  // ================= GHANA TOP 10 UNIVERSITIES =================
  {
    id: 'ug',
    name: 'University of Ghana (UG Legon)',
    location: 'Accra, Greater Accra',
    country: 'Ghana',
    currency: 'GHS',
    symbol: '₵',
    flag: '🇬🇭',
    activeStudents: 38000,
    rateVsUSD: 15.5,
    region: 'Africa',
    isGhanaTop10: true,
    localHubName: 'Night Market & Bush Canteen'
  },
  {
    id: 'knust',
    name: 'Kwame Nkrumah University of Science and Technology (KNUST)',
    location: 'Kumasi, Ashanti Region',
    country: 'Ghana',
    currency: 'GHS',
    symbol: '₵',
    flag: '🇬🇭',
    activeStudents: 85000,
    rateVsUSD: 15.5,
    region: 'Africa',
    isGhanaTop10: true,
    localHubName: 'Commercial Area & Brunei Complex'
  },
  {
    id: 'ucc',
    name: 'University of Cape Coast (UCC)',
    location: 'Cape Coast, Central Region',
    country: 'Ghana',
    currency: 'GHS',
    symbol: '₵',
    flag: '🇬🇭',
    activeStudents: 74000,
    rateVsUSD: 15.5,
    region: 'Africa',
    isGhanaTop10: true,
    localHubName: 'Science Bus Stop & Ayensu'
  },
  {
    id: 'ashesi',
    name: 'Ashesi University',
    location: 'Berekuso, Eastern Region',
    country: 'Ghana',
    currency: 'GHS',
    symbol: '₵',
    flag: '🇬🇭',
    activeStudents: 1500,
    rateVsUSD: 15.5,
    region: 'Africa',
    isGhanaTop10: true,
    localHubName: 'Ashesi Hive & Quad'
  },
  {
    id: 'umat',
    name: 'University of Mines and Technology (UMaT)',
    location: 'Tarkwa, Western Region',
    country: 'Ghana',
    currency: 'GHS',
    symbol: '₵',
    flag: '🇬🇭',
    activeStudents: 11000,
    rateVsUSD: 15.5,
    region: 'Africa',
    isGhanaTop10: true,
    localHubName: 'Gold Mining Hub & Quad'
  },
  {
    id: 'uew',
    name: 'University of Education, Winneba (UEW)',
    location: 'Winneba, Central Region',
    country: 'Ghana',
    currency: 'GHS',
    symbol: '₵',
    flag: '🇬🇭',
    activeStudents: 60000,
    rateVsUSD: 15.5,
    region: 'Africa',
    isGhanaTop10: true,
    localHubName: 'North Campus Plaza'
  },
  {
    id: 'uds',
    name: 'University for Development Studies (UDS)',
    location: 'Tamale, Northern Region',
    country: 'Ghana',
    currency: 'GHS',
    symbol: '₵',
    flag: '🇬🇭',
    activeStudents: 30000,
    rateVsUSD: 15.5,
    region: 'Africa',
    isGhanaTop10: true,
    localHubName: 'Dungu Campus Center'
  },
  {
    id: 'gctu',
    name: 'Ghana Communication Technology University (GCTU)',
    location: 'Tesano, Accra',
    country: 'Ghana',
    currency: 'GHS',
    symbol: '₵',
    flag: '🇬🇭',
    activeStudents: 10000,
    rateVsUSD: 15.5,
    region: 'Africa',
    isGhanaTop10: true,
    localHubName: 'Tesano Tech Hub'
  },
  {
    id: 'acity',
    name: 'Academic City University College',
    location: 'Haatso, Accra',
    country: 'Ghana',
    currency: 'GHS',
    symbol: '₵',
    flag: '🇬🇭',
    activeStudents: 2000,
    rateVsUSD: 15.5,
    region: 'Africa',
    isGhanaTop10: true,
    localHubName: 'Haatso Innovation Park'
  },
  {
    id: 'uhas',
    name: 'University of Health and Allied Sciences (UHAS)',
    location: 'Ho, Volta Region',
    country: 'Ghana',
    currency: 'GHS',
    symbol: '₵',
    flag: '🇬🇭',
    activeStudents: 12000,
    rateVsUSD: 15.5,
    region: 'Africa',
    isGhanaTop10: true,
    localHubName: 'Sokode Medical Plaza'
  },

  // ================= GLOBAL 100 TOP COUNTRIES =================
  // North America
  { id: 'stanford', name: 'Stanford University', location: 'Stanford, CA', country: 'United States', currency: 'USD', symbol: '$', flag: '🇺🇸', activeStudents: 17249, rateVsUSD: 1, region: 'Americas' },
  { id: 'utoronto', name: 'University of Toronto', location: 'Toronto, ON', country: 'Canada', currency: 'CAD', symbol: 'CA$', flag: '🇨🇦', activeStudents: 64000, rateVsUSD: 1.36, region: 'Americas' },
  { id: 'unam', name: 'National Autonomous University of Mexico (UNAM)', location: 'Mexico City', country: 'Mexico', currency: 'MXN', symbol: 'Mex$', flag: '🇲🇽', activeStudents: 360000, rateVsUSD: 18.2, region: 'Americas' },
  { id: 'uwi_mona', name: 'University of the West Indies', location: 'Mona, Kingston', country: 'Jamaica', currency: 'JMD', symbol: 'J$', flag: '🇯🇲', activeStudents: 18000, rateVsUSD: 156, region: 'Americas' },
  { id: 'uwi_staugustine', name: 'UWI St. Augustine', location: 'St. Augustine', country: 'Trinidad & Tobago', currency: 'TTD', symbol: 'TT$', flag: '🇹🇹', activeStudents: 16000, rateVsUSD: 6.78, region: 'Americas' },
  { id: 'ucr', name: 'Universidad de Costa Rica', location: 'San José', country: 'Costa Rica', currency: 'CRC', symbol: '₡', flag: '🇨🇷', activeStudents: 40000, rateVsUSD: 520, region: 'Americas' },
  { id: 'up_panama', name: 'Universidad de Panamá', location: 'Panama City', country: 'Panama', currency: 'PAB', symbol: 'B/.', flag: '🇵🇦', activeStudents: 75000, rateVsUSD: 1, region: 'Americas' },

  // South America
  { id: 'usp', name: 'University of São Paulo', location: 'São Paulo', country: 'Brazil', currency: 'BRL', symbol: 'R$', flag: '🇧🇷', activeStudents: 95000, rateVsUSD: 5.45, region: 'Americas' },
  { id: 'uba', name: 'University of Buenos Aires', location: 'Buenos Aires', country: 'Argentina', currency: 'ARS', symbol: '$', flag: '🇦🇷', activeStudents: 300000, rateVsUSD: 940, region: 'Americas' },
  { id: 'puc_chile', name: 'Pontificia Universidad Católica de Chile', location: 'Santiago', country: 'Chile', currency: 'CLP', symbol: 'CLP$', flag: '🇨🇱', activeStudents: 32000, rateVsUSD: 930, region: 'Americas' },
  { id: 'uniandes', name: 'Universidad de los Andes', location: 'Bogotá', country: 'Colombia', currency: 'COP', symbol: 'COL$', flag: '🇨🇴', activeStudents: 25000, rateVsUSD: 4050, region: 'Americas' },
  { id: 'pucp', name: 'Pontificia Universidad Católica del Perú', location: 'Lima', country: 'Peru', currency: 'PEN', symbol: 'S/', flag: '🇵🇪', activeStudents: 29000, rateVsUSD: 3.75, region: 'Americas' },
  { id: 'udelar', name: 'Universidad de la República', location: 'Montevideo', country: 'Uruguay', currency: 'UYU', symbol: '$U', flag: '🇺🇾', activeStudents: 140000, rateVsUSD: 40.2, region: 'Americas' },
  { id: 'usfq', name: 'Universidad San Francisco de Quito', location: 'Quito', country: 'Ecuador', currency: 'USD', symbol: '$', flag: '🇪🇨', activeStudents: 9500, rateVsUSD: 1, region: 'Americas' },

  // Europe
  { id: 'oxford', name: 'University of Oxford', location: 'Oxford', country: 'United Kingdom', currency: 'GBP', symbol: '£', flag: '🇬🇧', activeStudents: 26000, rateVsUSD: 0.78, region: 'Europe' },
  { id: 'tum', name: 'Technical University of Munich', location: 'Munich', country: 'Germany', currency: 'EUR', symbol: '€', flag: '🇩🇪', activeStudents: 50000, rateVsUSD: 0.92, region: 'Europe' },
  { id: 'sorbonne', name: 'Sorbonne University', location: 'Paris', country: 'France', currency: 'EUR', symbol: '€', flag: '🇫🇷', activeStudents: 55000, rateVsUSD: 0.92, region: 'Europe' },
  { id: 'tudelft', name: 'Delft University of Technology', location: 'Delft', country: 'Netherlands', currency: 'EUR', symbol: '€', flag: '🇳🇱', activeStudents: 27000, rateVsUSD: 0.92, region: 'Europe' },
  { id: 'ethzurich', name: 'ETH Zurich', location: 'Zurich', country: 'Switzerland', currency: 'CHF', symbol: 'CHF', flag: '🇨🇭', activeStudents: 24500, rateVsUSD: 0.88, region: 'Europe' },
  { id: 'kth', name: 'KTH Royal Institute of Technology', location: 'Stockholm', country: 'Sweden', currency: 'SEK', symbol: 'kr', flag: '🇸🇪', activeStudents: 18000, rateVsUSD: 10.5, region: 'Europe' },
  { id: 'polimi', name: 'Politecnico di Milano', location: 'Milan', country: 'Italy', currency: 'EUR', symbol: '€', flag: '🇮🇹', activeStudents: 47000, rateVsUSD: 0.92, region: 'Europe' },
  { id: 'ub_spain', name: 'University of Barcelona', location: 'Barcelona', country: 'Spain', currency: 'EUR', symbol: '€', flag: '🇪🇸', activeStudents: 63000, rateVsUSD: 0.92, region: 'Europe' },
  { id: 'trinity', name: 'Trinity College Dublin', location: 'Dublin', country: 'Ireland', currency: 'EUR', symbol: '€', flag: '🇮🇪', activeStudents: 18000, rateVsUSD: 0.92, region: 'Europe' },
  { id: 'kuleuven', name: 'KU Leuven', location: 'Leuven', country: 'Belgium', currency: 'EUR', symbol: '€', flag: '🇧🇪', activeStudents: 60000, rateVsUSD: 0.92, region: 'Europe' },
  { id: 'univie', name: 'University of Vienna', location: 'Vienna', country: 'Austria', currency: 'EUR', symbol: '€', flag: '🇦🇹', activeStudents: 88000, rateVsUSD: 0.92, region: 'Europe' },
  { id: 'ku_denmark', name: 'University of Copenhagen', location: 'Copenhagen', country: 'Denmark', currency: 'DKK', symbol: 'kr.', flag: '🇩🇰', activeStudents: 37000, rateVsUSD: 6.85, region: 'Europe' },
  { id: 'uio', name: 'University of Oslo', location: 'Oslo', country: 'Norway', currency: 'NOK', symbol: 'kr', flag: '🇳🇴', activeStudents: 27000, rateVsUSD: 10.8, region: 'Europe' },
  { id: 'aalto', name: 'Aalto University', location: 'Espoo', country: 'Finland', currency: 'EUR', symbol: '€', flag: '🇫🇮', activeStudents: 13000, rateVsUSD: 0.92, region: 'Europe' },
  { id: 'uw_poland', name: 'University of Warsaw', location: 'Warsaw', country: 'Poland', currency: 'PLN', symbol: 'zł', flag: '🇵🇱', activeStudents: 40000, rateVsUSD: 3.95, region: 'Europe' },
  { id: 'charles_uni', name: 'Charles University', location: 'Prague', country: 'Czechia', currency: 'CZK', symbol: 'Kč', flag: '🇨🇿', activeStudents: 49000, rateVsUSD: 23.1, region: 'Europe' },
  { id: 'elte', name: 'Eötvös Loránd University', location: 'Budapest', country: 'Hungary', currency: 'HUF', symbol: 'Ft', flag: '🇭🇺', activeStudents: 38000, rateVsUSD: 360, region: 'Europe' },
  { id: 'unibuc', name: 'University of Bucharest', location: 'Bucharest', country: 'Romania', currency: 'RON', symbol: 'lei', flag: '🇷🇴', activeStudents: 32000, rateVsUSD: 4.55, region: 'Europe' },
  { id: 'uoa_greece', name: 'National University of Athens', location: 'Athens', country: 'Greece', currency: 'EUR', symbol: '€', flag: '🇬🇷', activeStudents: 68000, rateVsUSD: 0.92, region: 'Europe' },
  { id: 'ulisboa', name: 'University of Lisbon', location: 'Lisbon', country: 'Portugal', currency: 'EUR', symbol: '€', flag: '🇵🇹', activeStudents: 50000, rateVsUSD: 0.92, region: 'Europe' },
  { id: 'unilux', name: 'University of Luxembourg', location: 'Belval', country: 'Luxembourg', currency: 'EUR', symbol: '€', flag: '🇱🇺', activeStudents: 7000, rateVsUSD: 0.92, region: 'Europe' },
  { id: 'hi_iceland', name: 'University of Iceland', location: 'Reykjavik', country: 'Iceland', currency: 'ISK', symbol: 'kr', flag: '🇮🇸', activeStudents: 13000, rateVsUSD: 138, region: 'Europe' },
  { id: 'unizg', name: 'University of Zagreb', location: 'Zagreb', country: 'Croatia', currency: 'EUR', symbol: '€', flag: '🇭🇷', activeStudents: 70000, rateVsUSD: 0.92, region: 'Europe' },
  { id: 'bg_serbia', name: 'University of Belgrade', location: 'Belgrade', country: 'Serbia', currency: 'RSD', symbol: 'din.', flag: '🇷🇸', activeStudents: 90000, rateVsUSD: 108, region: 'Europe' },
  { id: 'comenius', name: 'Comenius University', location: 'Bratislava', country: 'Slovakia', currency: 'EUR', symbol: '€', flag: '🇸🇰', activeStudents: 22000, rateVsUSD: 0.92, region: 'Europe' },
  { id: 'uni_lj', name: 'University of Ljubljana', location: 'Ljubljana', country: 'Slovenia', currency: 'EUR', symbol: '€', flag: '🇸🇮', activeStudents: 38000, rateVsUSD: 0.92, region: 'Europe' },
  { id: 'ut_estonia', name: 'University of Tartu', location: 'Tartu', country: 'Estonia', currency: 'EUR', symbol: '€', flag: '🇪🇪', activeStudents: 14000, rateVsUSD: 0.92, region: 'Europe' },
  { id: 'lu_latvia', name: 'University of Latvia', location: 'Riga', country: 'Latvia', currency: 'EUR', symbol: '€', flag: '🇱🇻', activeStudents: 15000, rateVsUSD: 0.92, region: 'Europe' },
  { id: 'vu_lithuania', name: 'Vilnius University', location: 'Vilnius', country: 'Lithuania', currency: 'EUR', symbol: '€', flag: '🇱🇹', activeStudents: 24000, rateVsUSD: 0.92, region: 'Europe' },
  { id: 'knu_ukraine', name: 'Taras Shevchenko National University', location: 'Kyiv', country: 'Ukraine', currency: 'UAH', symbol: '₴', flag: '🇺🇦', activeStudents: 26000, rateVsUSD: 41.2, region: 'Europe' },
  { id: 'ucy_cyprus', name: 'University of Cyprus', location: 'Nicosia', country: 'Cyprus', currency: 'EUR', symbol: '€', flag: '🇨🇾', activeStudents: 7000, rateVsUSD: 0.92, region: 'Europe' },
  { id: 'um_malta', name: 'University of Malta', location: 'Msida', country: 'Malta', currency: 'EUR', symbol: '€', flag: '🇲🇹', activeStudents: 11500, rateVsUSD: 0.92, region: 'Europe' },

  // Asia-Pacific
  { id: 'todai', name: 'University of Tokyo', location: 'Tokyo', country: 'Japan', currency: 'JPY', symbol: '¥', flag: '🇯🇵', activeStudents: 28000, rateVsUSD: 154, region: 'Asia-Pacific' },
  { id: 'tsinghua', name: 'Tsinghua University', location: 'Beijing', country: 'China', currency: 'CNY', symbol: '¥', flag: '🇨🇳', activeStudents: 36000, rateVsUSD: 7.25, region: 'Asia-Pacific' },
  { id: 'nus', name: 'National University of Singapore', location: 'Singapore', country: 'Singapore', currency: 'SGD', symbol: 'S$', flag: '🇸🇬', activeStudents: 32000, rateVsUSD: 1.35, region: 'Asia-Pacific' },
  { id: 'iit_bombay', name: 'IIT Bombay', location: 'Mumbai', country: 'India', currency: 'INR', symbol: '₹', flag: '🇮🇳', activeStudents: 13000, rateVsUSD: 83.5, region: 'Asia-Pacific' },
  { id: 'unimelb', name: 'University of Melbourne', location: 'Melbourne', country: 'Australia', currency: 'AUD', symbol: 'A$', flag: '🇦🇺', activeStudents: 52000, rateVsUSD: 1.52, region: 'Asia-Pacific' },
  { id: 'snu', name: 'Seoul National University', location: 'Seoul', country: 'South Korea', currency: 'KRW', symbol: '₩', flag: '🇰🇷', activeStudents: 28000, rateVsUSD: 1380, region: 'Asia-Pacific' },
  { id: 'um_malaysia', name: 'Universiti Malaya', location: 'Kuala Lumpur', country: 'Malaysia', currency: 'MYR', symbol: 'RM', flag: '🇲🇾', activeStudents: 27000, rateVsUSD: 4.70, region: 'Asia-Pacific' },
  { id: 'ui_indonesia', name: 'Universitas Indonesia', location: 'Depok / Jakarta', country: 'Indonesia', currency: 'IDR', symbol: 'Rp', flag: '🇮🇩', activeStudents: 47000, rateVsUSD: 16200, region: 'Asia-Pacific' },
  { id: 'chula', name: 'Chulalongkorn University', location: 'Bangkok', country: 'Thailand', currency: 'THB', symbol: '฿', flag: '🇹🇭', activeStudents: 37000, rateVsUSD: 36.5, region: 'Asia-Pacific' },
  { id: 'vnu_vietnam', name: 'Vietnam National University', location: 'Hanoi', country: 'Vietnam', currency: 'VND', symbol: '₫', flag: '🇻🇳', activeStudents: 35000, rateVsUSD: 25400, region: 'Asia-Pacific' },
  { id: 'up_diliman', name: 'University of the Philippines Diliman', location: 'Quezon City', country: 'Philippines', currency: 'PHP', symbol: '₱', flag: '🇵🇭', activeStudents: 24000, rateVsUSD: 58.5, region: 'Asia-Pacific' },
  { id: 'qau_pakistan', name: 'Quaid-i-Azam University', location: 'Islamabad', country: 'Pakistan', currency: 'PKR', symbol: 'Rs', flag: '🇵🇰', activeStudents: 13000, rateVsUSD: 278, region: 'Asia-Pacific' },
  { id: 'du_bangladesh', name: 'University of Dhaka', location: 'Dhaka', country: 'Bangladesh', currency: 'BDT', symbol: '৳', flag: '🇧🇩', activeStudents: 37000, rateVsUSD: 117, region: 'Asia-Pacific' },
  { id: 'colombo_sl', name: 'University of Colombo', location: 'Colombo', country: 'Sri Lanka', currency: 'LKR', symbol: 'Rs', flag: '🇱🇰', activeStudents: 12000, rateVsUSD: 304, region: 'Asia-Pacific' },
  { id: 'uoa_nz', name: 'University of Auckland', location: 'Auckland', country: 'New Zealand', currency: 'NZD', symbol: 'NZ$', flag: '🇳🇿', activeStudents: 44000, rateVsUSD: 1.65, region: 'Asia-Pacific' },
  { id: 'ntu_taiwan', name: 'National Taiwan University', location: 'Taipei', country: 'Taiwan', currency: 'TWD', symbol: 'NT$', flag: '🇹🇼', activeStudents: 33000, rateVsUSD: 32.4, region: 'Asia-Pacific' },
  { id: 'hku', name: 'University of Hong Kong', location: 'Hong Kong', country: 'Hong Kong', currency: 'HKD', symbol: 'HK$', flag: '🇭🇰', activeStudents: 31000, rateVsUSD: 7.82, region: 'Asia-Pacific' },
  { id: 'umac', name: 'University of Macau', location: 'Macau', country: 'Macao', currency: 'MOP', symbol: 'MOP$', flag: '🇲🇴', activeStudents: 12500, rateVsUSD: 8.05, region: 'Asia-Pacific' },
  { id: 'num_mongolia', name: 'National University of Mongolia', location: 'Ulaanbaatar', country: 'Mongolia', currency: 'MNT', symbol: '₮', flag: '🇲🇳', activeStudents: 20000, rateVsUSD: 3450, region: 'Asia-Pacific' },
  { id: 'usp_fiji', name: 'University of the South Pacific', location: 'Suva', country: 'Fiji', currency: 'FJD', symbol: 'FJ$', flag: '🇫🇯', activeStudents: 30000, rateVsUSD: 2.25, region: 'Asia-Pacific' },
  { id: 'tu_nepal', name: 'Tribhuvan University', location: 'Kathmandu', country: 'Nepal', currency: 'NPR', symbol: 'Rs', flag: '🇳🇵', activeStudents: 400000, rateVsUSD: 133, region: 'Asia-Pacific' },

  // Middle East & Caucasus
  { id: 'uaeu', name: 'United Arab Emirates University', location: 'Al Ain', country: 'United Arab Emirates', currency: 'AED', symbol: 'AED', flag: '🇦🇪', activeStudents: 15000, rateVsUSD: 3.67, region: 'Middle East' },
  { id: 'ksu', name: 'King Saud University', location: 'Riyadh', country: 'Saudi Arabia', currency: 'SAR', symbol: 'SR', flag: '🇸🇦', activeStudents: 60000, rateVsUSD: 3.75, region: 'Middle East' },
  { id: 'qu_qatar', name: 'Qatar University', location: 'Doha', country: 'Qatar', currency: 'QAR', symbol: 'QR', flag: '🇶🇦', activeStudents: 20000, rateVsUSD: 3.64, region: 'Middle East' },
  { id: 'metu', name: 'Middle East Technical University', location: 'Ankara', country: 'Turkey', currency: 'TRY', symbol: '₺', flag: '🇹🇷', activeStudents: 27000, rateVsUSD: 32.8, region: 'Middle East' },
  { id: 'huji', name: 'Hebrew University of Jerusalem', location: 'Jerusalem', country: 'Israel', currency: 'ILS', symbol: '₪', flag: '🇮🇱', activeStudents: 23000, rateVsUSD: 3.70, region: 'Middle East' },
  { id: 'ku_kuwait', name: 'Kuwait University', location: 'Kuwait City', country: 'Kuwait', currency: 'KWD', symbol: 'KD', flag: '🇰🇼', activeStudents: 38000, rateVsUSD: 0.31, region: 'Middle East' },
  { id: 'squ_oman', name: 'Sultan Qaboos University', location: 'Muscat', country: 'Oman', currency: 'OMR', symbol: 'RO', flag: '🇴🇲', activeStudents: 18000, rateVsUSD: 0.38, region: 'Middle East' },
  { id: 'uob_bahrain', name: 'University of Bahrain', location: 'Sakhir', country: 'Bahrain', currency: 'BHD', symbol: 'BD', flag: '🇧🇭', activeStudents: 20000, rateVsUSD: 0.38, region: 'Middle East' },
  { id: 'uj_jordan', name: 'University of Jordan', location: 'Amman', country: 'Jordan', currency: 'JOD', symbol: 'JD', flag: '🇯🇴', activeStudents: 45000, rateVsUSD: 0.71, region: 'Middle East' },
  { id: 'aub_lebanon', name: 'American University of Beirut', location: 'Beirut', country: 'Lebanon', currency: 'USD', symbol: '$', flag: '🇱🇧', activeStudents: 9000, rateVsUSD: 1, region: 'Middle East' },
  { id: 'nu_kazakhstan', name: 'Nazarbayev University', location: 'Astana', country: 'Kazakhstan', currency: 'KZT', symbol: '₸', flag: '🇰🇿', activeStudents: 6500, rateVsUSD: 465, region: 'Middle East' },
  { id: 'nuu_uzbekistan', name: 'National University of Uzbekistan', location: 'Tashkent', country: 'Uzbekistan', currency: 'UZS', symbol: 'soʻm', flag: '🇺🇿', activeStudents: 25000, rateVsUSD: 12600, region: 'Middle East' },
  { id: 'tsu_georgia', name: 'Tbilisi State University', location: 'Tbilisi', country: 'Georgia', currency: 'GEL', symbol: '₾', flag: '🇬🇪', activeStudents: 22000, rateVsUSD: 2.70, region: 'Middle East' },
  { id: 'ysu_armenia', name: 'Yerevan State University', location: 'Yerevan', country: 'Armenia', currency: 'AMD', symbol: '֏', flag: '🇦🇲', activeStudents: 19000, rateVsUSD: 388, region: 'Middle East' },
  { id: 'bsu_azerbaijan', name: 'Baku State University', location: 'Baku', country: 'Azerbaijan', currency: 'AZN', symbol: '₼', flag: '🇦🇿', activeStudents: 24000, rateVsUSD: 1.70, region: 'Middle East' },

  // Africa
  { id: 'unilag', name: 'University of Lagos', location: 'Lagos', country: 'Nigeria', currency: 'NGN', symbol: '₦', flag: '🇳🇬', activeStudents: 55000, rateVsUSD: 1480, region: 'Africa' },
  { id: 'uct', name: 'University of Cape Town', location: 'Cape Town', country: 'South Africa', currency: 'ZAR', symbol: 'R', flag: '🇿🇦', activeStudents: 29000, rateVsUSD: 18.2, region: 'Africa' },
  { id: 'uon_kenya', name: 'University of Nairobi', location: 'Nairobi', country: 'Kenya', currency: 'KES', symbol: 'KSh', flag: '🇰🇪', activeStudents: 84000, rateVsUSD: 130, region: 'Africa' },
  { id: 'cairo_uni', name: 'Cairo University', location: 'Giza / Cairo', country: 'Egypt', currency: 'EGP', symbol: 'E£', flag: '🇪🇬', activeStudents: 230000, rateVsUSD: 48.5, region: 'Africa' },
  { id: 'um5_morocco', name: 'Mohammed V University', location: 'Rabat', country: 'Morocco', currency: 'MAD', symbol: 'MAD', flag: '🇲🇦', activeStudents: 88000, rateVsUSD: 10.0, region: 'Africa' },
  { id: 'utinis_tunisia', name: 'University of Tunis', location: 'Tunis', country: 'Tunisia', currency: 'TND', symbol: 'DT', flag: '🇹🇳', activeStudents: 28000, rateVsUSD: 3.12, region: 'Africa' },
  { id: 'univ_algiers', name: 'University of Algiers', location: 'Algiers', country: 'Algeria', currency: 'DZD', symbol: 'DA', flag: '🇩🇿', activeStudents: 110000, rateVsUSD: 134, region: 'Africa' },
  { id: 'aau_ethiopia', name: 'Addis Ababa University', location: 'Addis Ababa', country: 'Ethiopia', currency: 'ETB', symbol: 'Br', flag: '🇪🇹', activeStudents: 48000, rateVsUSD: 57.5, region: 'Africa' },
  { id: 'makerere', name: 'Makerere University', location: 'Kampala', country: 'Uganda', currency: 'UGX', symbol: 'USh', flag: '🇺🇬', activeStudents: 38000, rateVsUSD: 3750, region: 'Africa' },
  { id: 'ur_rwanda', name: 'University of Rwanda', location: 'Kigali', country: 'Rwanda', currency: 'RWF', symbol: 'FRw', flag: '🇷🇼', activeStudents: 31000, rateVsUSD: 1310, region: 'Africa' },
  { id: 'udsm_tanzania', name: 'University of Dar es Salaam', location: 'Dar es Salaam', country: 'Tanzania', currency: 'TZS', symbol: 'TSh', flag: '🇹🇿', activeStudents: 40000, rateVsUSD: 2620, region: 'Africa' },
  { id: 'unza_zambia', name: 'University of Zambia', location: 'Lusaka', country: 'Zambia', currency: 'ZMW', symbol: 'ZK', flag: '🇿🇲', activeStudents: 24000, rateVsUSD: 25.5, region: 'Africa' },
  { id: 'uz_zimbabwe', name: 'University of Zimbabwe', location: 'Harare', country: 'Zimbabwe', currency: 'USD', symbol: '$', flag: '🇿🇼', activeStudents: 20000, rateVsUSD: 1, region: 'Africa' },
  { id: 'ucad_senegal', name: 'Cheikh Anta Diop University', location: 'Dakar', country: 'Senegal', currency: 'XOF', symbol: 'CFA', flag: '🇸🇳', activeStudents: 75000, rateVsUSD: 605, region: 'Africa' },
  { id: 'ufhb_ivorycoast', name: 'Félix Houphouët-Boigny University', location: 'Abidjan', country: 'Ivory Coast', currency: 'XOF', symbol: 'CFA', flag: '🇨🇮', activeStudents: 60000, rateVsUSD: 605, region: 'Africa' },
  { id: 'uyaounde_cameroon', name: 'University of Yaoundé I', location: 'Yaoundé', country: 'Cameroon', currency: 'XAF', symbol: 'FCFA', flag: '🇨🇲', activeStudents: 65000, rateVsUSD: 605, region: 'Africa' },
  { id: 'uom_mauritius', name: 'University of Mauritius', location: 'Réduit', country: 'Mauritius', currency: 'MUR', symbol: 'Rs', flag: '🇲🇺', activeStudents: 12000, rateVsUSD: 46.5, region: 'Africa' }
];

export const VENDORS: Vendor[] = [
  // GHANA LOCAL VENDORS
  {
    id: 'v_nightmarket_legon',
    name: 'Legon Night Market & Bush Canteen',
    category: 'food',
    rating: 4.9,
    reviewCount: 1240,
    deliveryTime: '10-20 min',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80',
    logo: '🥘',
    verified: true,
    universityIds: ['ug', 'knust', 'ucc', 'ashesi', 'umat', 'uew', 'uds', 'gctu', 'acity', 'uhas'],
    location: 'Night Market / Bush Canteen, Legon',
    studentDiscountPercent: 10
  },
  {
    id: 'v_knust_comm_hub',
    name: 'KNUST Commercial Tech & Books',
    category: 'electronics',
    rating: 4.9,
    reviewCount: 890,
    deliveryTime: '15-30 min Express',
    image: 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&w=600&q=80',
    logo: '💻',
    verified: true,
    universityIds: ['ug', 'knust', 'ucc', 'ashesi', 'umat', 'uew', 'uds', 'gctu', 'acity', 'uhas'],
    location: 'Commercial Area & Brunei Complex, Kumasi',
    studentDiscountPercent: 15
  },
  {
    id: 'v_ashesi_hive',
    name: 'Ashesi Quad Hive & Express Mart',
    category: 'groceries',
    rating: 4.8,
    reviewCount: 340,
    deliveryTime: '10 min Dorm Doorstep',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80',
    logo: '🛒',
    verified: true,
    universityIds: ['ug', 'knust', 'ucc', 'ashesi', 'umat', 'uew', 'uds', 'gctu', 'acity', 'uhas'],
    location: 'Ashesi Student Union Building'
  },
  {
    id: 'v_ucc_science_mart',
    name: 'UCC Science Bus Stop Mart',
    category: 'books',
    rating: 4.7,
    reviewCount: 520,
    deliveryTime: 'Same Day Campus Courier',
    image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=600&q=80',
    logo: '📚',
    verified: true,
    universityIds: ['ug', 'knust', 'ucc', 'ashesi', 'umat', 'uew', 'uds', 'gctu', 'acity', 'uhas'],
    location: 'Science Quad & Ayensu Gate'
  },
  // GLOBAL TECH & LIVING
  {
    id: 'v_campustech',
    name: 'CampusTech Direct Global',
    category: 'electronics',
    rating: 4.9,
    reviewCount: 3420,
    deliveryTime: 'Same Day / 2 hrs',
    image: 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&w=600&q=80',
    logo: '⚡',
    verified: true,
    universityIds: ['stanford', 'oxford', 'nus', 'unilag', 'uct', 'ug', 'knust', 'ashesi'],
    location: 'Student Union Innovation Plaza',
    studentDiscountPercent: 15
  },
  {
    id: 'v_gearshare',
    name: 'GearShare Campus Rentals',
    category: 'rentals',
    rating: 4.9,
    reviewCount: 1450,
    deliveryTime: 'Instant Locker Pickup',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80',
    logo: '📸',
    verified: true,
    universityIds: ['stanford', 'oxford', 'nus', 'unilag', 'uct', 'ug', 'knust', 'ashesi', 'ucc'],
    location: 'Digital Innovation Locker Hub'
  }
];

export const PRODUCTS: Product[] = [
  // GHANA SPECIAL & UNIVERSAL STUDENT PRODUCTS
  {
    id: 'p_powerbank_dumsor',
    vendorId: 'v_knust_comm_hub',
    vendorName: 'KNUST Commercial Tech & Books',
    title: '30,000mAh Solar Power Bank with Fast Charging & Dual LED Torch',
    description: 'Essential for uninterrupted campus studying during unexpected power outages (Dumsor). Powers laptops, iPads, and phones.',
    category: 'ecommerce',
    price: 35, // USD base rate ~$35 = ~540 GHS
    originalPrice: 48,
    rating: 4.9,
    reviewsCount: 420,
    image: 'https://images.unsplash.com/photo-1609592424082-12792621f3d6?auto=format&fit=crop&w=800&q=80',
    tags: ['Hostel Essential', 'Fast Solar Charge', 'Exam Savior'],
    inStock: true,
    condition: 'new',
    isStudentDiscount: true,
    discountPercent: 20,
    location: 'Commercial Area / Legon Tech Hub'
  },
  {
    id: 'p_rechargeable_fan',
    vendorId: 'v_ashesi_hive',
    vendorName: 'Ashesi Quad Hive & Express Mart',
    title: 'Rechargeable Silent Hostel Desk Fan with LED Night Light',
    description: 'Quiet 4-speed USB desk fan with 12-hour rechargeable battery life. Perfect for hot exam study nights in dorm rooms.',
    category: 'ecommerce',
    price: 24,
    originalPrice: 32,
    rating: 4.8,
    reviewsCount: 310,
    image: 'https://images.unsplash.com/photo-1618941723628-e27e14c88b9a?auto=format&fit=crop&w=800&q=80',
    tags: ['Dorm Cooling', '12hr Battery', 'Silent Motor'],
    inStock: true,
    condition: 'new',
    isStudentDiscount: true,
    discountPercent: 15
  },
  {
    id: 'p_macbook_m3',
    vendorId: 'v_campustech',
    vendorName: 'CampusTech Direct Global',
    title: 'Apple MacBook Air M3 (13-inch, 16GB RAM, 512GB SSD)',
    description: 'Ultra-thin, whisper-quiet laptop engineered for coding, video rendering, and all-day student productivity.',
    category: 'ecommerce',
    price: 1099,
    originalPrice: 1299,
    rating: 4.9,
    reviewsCount: 1840,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
    tags: ['Student Verified', '15% Off', 'Fast Shipping', 'Coding Essential'],
    inStock: true,
    condition: 'new',
    isStudentDiscount: true,
    discountPercent: 15,
    location: 'Campus Tech Hub'
  },
  {
    id: 'p_sony_headphones',
    vendorId: 'v_campustech',
    vendorName: 'CampusTech Direct Global',
    title: 'Sony WH-1000XM5 Wireless Noise-Canceling Headphones',
    description: 'Industry-leading noise cancellation perfect for studying in noisy libraries or campus dining halls.',
    category: 'ecommerce',
    price: 329,
    originalPrice: 399,
    rating: 4.8,
    reviewsCount: 910,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    tags: ['Best Quiet Study', 'Fast Battery', 'Active Noise-Cancel'],
    inStock: true,
    condition: 'new',
    isStudentDiscount: true,
    discountPercent: 18
  },
  {
    id: 'p_wifi_router',
    vendorId: 'v_knust_comm_hub',
    vendorName: 'KNUST Commercial Tech & Books',
    title: 'Unlocked 4G/5G Pocket Wi-Fi Hotspot Router (All-Network)',
    description: 'Connect up to 16 devices with ultra-fast data speeds. Supports MTN, Vodafone/Telecel, and AirtelTigo SIM cards.',
    category: 'ecommerce',
    price: 45,
    originalPrice: 60,
    rating: 4.9,
    reviewsCount: 520,
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80',
    tags: ['Hostel Wi-Fi', 'MTN/Telecel Ready', 'High Speed'],
    inStock: true,
    condition: 'new',
    isStudentDiscount: true,
    discountPercent: 25
  },
  {
    id: 'p_rental_camera',
    vendorId: 'v_gearshare',
    vendorName: 'GearShare Campus Rentals',
    title: 'Sony Alpha A7 IV Mirrorless Camera Kit + 24-70mm Lens',
    description: 'Pro camera kit for campus media projects, student film shoots, or weekend trips. Includes memory card and extra batteries.',
    category: 'rentals',
    price: 25,
    rating: 4.9,
    reviewsCount: 680,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
    tags: ['Per Day', 'Instant Locker Access', 'Insurance Included'],
    inStock: true,
    condition: 'rental_daily',
    rentalPeriod: 'day',
    isStudentDiscount: true
  },
  {
    id: 'p_gift_care_box',
    vendorId: 'v_nightmarket_legon',
    vendorName: 'Legon Night Market & Bush Canteen',
    title: 'Ultimate Semester Exam Survival & Celebration Care Package',
    description: 'Handpicked local chocolates, energy treats, fruit juices, study note pads, and a custom encouraging greeting card.',
    category: 'gifts',
    price: 28,
    originalPrice: 38,
    rating: 4.9,
    reviewsCount: 410,
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80',
    tags: ['Dorm Express Gift', 'Custom Ribbon & Card', 'Exam Booster'],
    inStock: true,
    condition: 'new',
    isStudentDiscount: true
  }
];

export const FOOD_ITEMS: FoodItem[] = [
  // GHANA SPECIALTIES & INTERNATIONAL EATS
  {
    id: 'f_legon_waakye',
    vendorId: 'v_nightmarket_legon',
    vendorName: 'Legon Night Market & Bush Canteen',
    name: 'Special Night Market Waakye Supreme',
    description: 'Authentic rice and beans cooked with millet leaves, served with hot spicy Shito, fried plantain, boiled egg, fish, and tender Wele.',
    price: 4.50, // ~$4.50 USD = ~70 GHS
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    dietaryTags: ['Top Campus Pick', 'Fresh & Hot', 'Night Market Special'],
    prepTime: '10-15 min',
    isPopular: true,
    calories: 680
  },
  {
    id: 'f_ashesi_jollof',
    vendorId: 'v_ashesi_hive',
    vendorName: 'Ashesi Quad Hive & Express Mart',
    name: 'Smokey Ghanaian Jollof Rice with Grilled Chicken & Kelewele',
    description: 'Rich tomato-spiced aromatic long grain rice served with flame-grilled seasoned chicken drumstick and spicy fried kelewele plantains.',
    price: 5.20,
    image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    dietaryTags: ['Best Ghanaian Jollof', 'Student Deal', 'Spicy'],
    prepTime: '12-18 min',
    isPopular: true,
    calories: 740
  },
  {
    id: 'f_brunei_gobe',
    vendorId: 'v_knust_comm_hub',
    vendorName: 'KNUST Commercial Tech & Books',
    name: 'KNUST Brunei Gob3 (Red Red - Beans, Zomi Oil & Ripe Plantain)',
    description: 'Hearty slow-cooked black-eyed beans in aromatic red palm oil (Zomi), topped with sweet golden fried ripe plantains and gari.',
    price: 3.20,
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    dietaryTags: ['High Protein', 'KNUST Legend', 'Budget Friendly'],
    prepTime: '8-10 min',
    isPopular: true,
    calories: 620
  },
  {
    id: 'f_ucc_banku_tilapia',
    vendorId: 'v_ucc_science_mart',
    vendorName: 'UCC Science Bus Stop Mart',
    name: 'UCC Cape Coast Grilled Tilapia & Banku with Fresh Pepper',
    description: 'Fresh Coast grilled whole tilapia seasoned with ginger and garlic, served with two hot corn/cassava banku balls and red/green pepper salsa.',
    price: 7.50,
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    dietaryTags: ['Fresh Seafood', 'UCC Special', 'Made to Order'],
    prepTime: '20-25 min',
    isPopular: true,
    calories: 810
  },
  {
    id: 'f_bush_fufu',
    vendorId: 'v_nightmarket_legon',
    vendorName: 'Legon Night Market & Bush Canteen',
    name: 'Bush Canteen Pound Fufu with Goat Meat Light Soup',
    description: 'Smooth pounded cassava and green plantain fufu served with rich aromatic goat meat light soup and local herbs.',
    price: 6.00,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    dietaryTags: ['Traditional Feast', 'Bush Canteen Classic', 'Comfort Food'],
    prepTime: '15 min',
    isPopular: true,
    calories: 890
  },
  {
    id: 'f_sobolo_springrolls',
    vendorId: 'v_ashesi_hive',
    vendorName: 'Ashesi Quad Hive & Express Mart',
    name: 'Chilled Hibiscus Sobolo Juice & Vegetable Spring Rolls',
    description: 'Ice-cold organic hibiscus drink spiced with ginger, pineapple, and cloves, paired with 3 crispy fried vegetable spring rolls.',
    price: 2.80,
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    dietaryTags: ['Refreshing Drink', 'Organic', 'Snack Combo'],
    prepTime: '5 min',
    isPopular: false,
    calories: 290
  }
];

export const PRICE_COMPARISONS: PriceComparisonItem[] = [
  {
    id: 'cmp_powerbank',
    title: '30,000mAh Fast Charging Solar Power Bank',
    category: 'Electronics & Hostel Tech',
    image: 'https://images.unsplash.com/photo-1609592424082-12792621f3d6?auto=format&fit=crop&w=800&q=80',
    description: 'High capacity battery bank with solar charging backup, dual USB-C output, and built-in LED emergency study torch.',
    specs: ['30,000mAh Capacity', '22.5W Fast Charge', 'Solar Recharging Panel', 'Dual Torch LED', 'Multi-Device Support'],
    vendors: [
      {
        vendorId: 'v_knust_comm_hub',
        vendorName: 'KNUST Commercial Tech Hub (On-Campus)',
        price: 35,
        rating: 4.9,
        deliveryTime: '15 min Hostel Courier',
        studentDiscount: 20,
        inStock: true,
        isBestValue: true
      },
      {
        vendorId: 'v_legon_tech',
        vendorName: 'UG Legon Student Mall Store',
        price: 38,
        rating: 4.8,
        deliveryTime: '20 min Delivery',
        studentDiscount: 15,
        inStock: true,
        isBestValue: false
      },
      {
        vendorId: 'v_jumia_gh',
        vendorName: 'Jumia Express Online',
        price: 42,
        rating: 4.5,
        deliveryTime: '2-3 Days Shipping',
        studentDiscount: 5,
        inStock: true,
        isBestValue: false
      }
    ]
  },
  {
    id: 'cmp_macbook',
    title: 'Apple MacBook Air M3 (13", 16GB, 512GB)',
    category: 'Laptops & Computers',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
    description: 'Lightweight M3 chip laptop with 18-hour battery life, 13.6-inch Liquid Retina display, and MagSafe charging.',
    specs: ['Apple M3 Chip', '16GB Unified Memory', '512GB High-Speed SSD', '18hr Battery Life', '1.24 kg Weight'],
    vendors: [
      {
        vendorId: 'v_campustech',
        vendorName: 'CampusTech Direct (Authorized Student Store)',
        price: 1099,
        rating: 4.9,
        deliveryTime: '2 hrs / Free Campus Locker Pickup',
        studentDiscount: 15,
        inStock: true,
        isBestValue: true
      },
      {
        vendorId: 'v_apple_official',
        vendorName: 'Apple Official Store',
        price: 1199,
        rating: 4.9,
        deliveryTime: '2-3 Days Shipping',
        studentDiscount: 8,
        inStock: true,
        isBestValue: false
      },
      {
        vendorId: 'v_iplace_ghana',
        vendorName: 'iPlace Authorized Reseller Ghana',
        price: 1150,
        rating: 4.7,
        deliveryTime: 'Same Day Delivery',
        studentDiscount: 10,
        inStock: true,
        isBestValue: false
      }
    ]
  }
];

export const SECONDHAND_LISTINGS: SecondHandListing[] = [
  {
    id: 'sh_fridge_legon',
    title: 'Defy 90L Compact Mini-Fridge (Clean & Working)',
    category: 'Hostel Appliances',
    price: 75, // ~$75 USD
    listingType: 'sell',
    sellerName: 'Kwame A. (Senior, UG Legon Limann Hall)',
    sellerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    universityId: 'ug',
    condition: 'Excellent Condition',
    image: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=800&q=80',
    description: 'Graduating senior selling hostel mini-fridge! Freezes ice quickly, silent operation, clean inside. Pickup at Alexander Kwapong / Limann Hall.',
    createdAt: '1 hour ago'
  },
  {
    id: 'sh_passco_knust',
    title: 'Complete KNUST Engineering & CS Past Questions (Passco 2018-2025)',
    category: 'Course Supplies & Textbooks',
    price: 12,
    listingType: 'sell',
    sellerName: 'Esi B. (Level 300, KNUST Conti Hall)',
    sellerAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    universityId: 'knust',
    condition: 'Digital PDF + Printed Softcover',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    description: 'Passed all exams with A grade! Includes fully solved solutions for Math 151, CS 252, and Circuit Analysis. Instant Telegram/WhatsApp delivery + physical copy.',
    createdAt: '3 hours ago'
  },
  {
    id: 'sh_scooter_ashesi',
    title: 'Xiaomi Mi Electric Scooter Pro 2 (Berekuso Campus Commuter)',
    category: 'Campus Transport',
    price: 6,
    listingType: 'rent',
    rentalPeriod: 'day',
    sellerName: 'Kofi M. (Ashesi Computer Engineering)',
    sellerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    universityId: 'ashesi',
    condition: 'Like New',
    image: 'https://images.unsplash.com/photo-1597086884607-b31c9693153f?auto=format&fit=crop&w=800&q=80',
    description: 'Rent per day to navigate the Berekuso hills effortlessly! Fully charged with helmet included.',
    createdAt: 'Yesterday'
  }
];

export const FOOD_VENDOR_LOCATIONS: FoodVendorLocation[] = [
  {
    id: 'fvl_auntie_muni',
    name: 'Auntie Muni Royal Waakye & Wele Joint',
    scale: 'small',
    scaleLabel: 'Small Scale Street Spot / Night Market',
    category: 'Local Ghanaian & Waakye',
    rating: 4.9,
    reviewCount: 342,
    distanceKm: 0.3,
    walkingMinutes: 4,
    deliveryTime: '10-15 mins',
    lat: 5.6515,
    lng: -0.1870,
    address: 'UG Legon Night Market, Junction 3, Accra',
    universityIds: ['ug', 'knust', 'ucc', 'ashesi'],
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
    priceRangeUSD: '$1.50 - $4.00',
    isOpen: true,
    openingHours: '6:30 AM - 11:00 PM',
    description: 'The legendary campus Waakye spot! Famous for rich black shito, tender boiled egg, soft spaghetti (talia), crispy fried plantain, and seasoned wele skin.',
    tags: ['Waakye', 'Night Market', 'Popular', 'Budget Friendly'],
    phone: '+233 24 882 1049',
    popularDishes: [
      {
        name: 'Special Campus Waakye (Beef + Wele + Egg)',
        priceUsd: 2.50,
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Night Market Fried Plantain & Beans (Gob3)',
        priceUsd: 1.80,
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80'
      }
    ],
    reviews: [
      {
        id: 'rev_1',
        reviewerName: 'Kofi Mensah (UG Level 400)',
        rating: 5,
        date: '2 days ago',
        comment: 'Best waakye on campus hands down! The shito is hot and delicious. Always queue is long at 1pm so order through Atlas for fast delivery to Commonwealth Hall.',
        foodOrdered: 'Special Campus Waakye',
        verifiedStudent: true
      },
      {
        id: 'rev_2',
        reviewerName: 'Ama Serwaa (Legon Limann Hall)',
        rating: 4.8,
        date: 'Yesterday',
        comment: 'Auntie Muni never fails. Portions are huge for ₵35! Wele is super soft.',
        foodOrdered: 'Waakye + Fish + Avocado',
        verifiedStudent: true
      }
    ]
  },
  {
    id: 'fvl_bush_canteen',
    name: 'Bush Canteen Fufu & Banku Corner',
    scale: 'small',
    scaleLabel: 'Small Scale Local Joint',
    category: 'Traditional Fufu & Soup',
    rating: 4.8,
    reviewCount: 215,
    distanceKm: 0.6,
    walkingMinutes: 8,
    deliveryTime: '15-20 mins',
    lat: 5.6540,
    lng: -0.1830,
    address: 'Near UG Fire Service Station & Bush Canteen Gate',
    universityIds: ['ug', 'knust'],
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    priceRangeUSD: '$2.00 - $5.50',
    isOpen: true,
    openingHours: '11:00 AM - 8:00 PM',
    description: 'Fresh pounded cassava and plantain fufu served with steaming goat meat light soup, peanut soup, or palm nut soup.',
    tags: ['Fufu', 'Goat Soup', 'Bush Canteen', 'Campus Favorite'],
    phone: '+233 50 119 3320',
    popularDishes: [
      {
        name: 'Pounded Fufu with Goat Meat Light Soup',
        priceUsd: 3.50,
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Hot Banku with Tilapia & Fresh Pepper',
        priceUsd: 4.00,
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=400&q=80'
      }
    ],
    reviews: [
      {
        id: 'rev_3',
        reviewerName: 'Emmanuel Ofori (Computer Engineering)',
        rating: 5,
        date: '3 days ago',
        comment: 'The goat meat is tender and the soup is authentic. Perfect Sunday afternoon meal with hostel roommates.',
        foodOrdered: 'Fufu with Goat Meat Light Soup',
        verifiedStudent: true
      }
    ]
  },
  {
    id: 'fvl_conti_canteen',
    name: 'Unity Hall (Conti) Executive Canteen',
    scale: 'medium',
    scaleLabel: 'Medium Scale Campus Canteen',
    category: 'Fast Food & Rice Dishes',
    rating: 4.7,
    reviewCount: 189,
    distanceKm: 0.4,
    walkingMinutes: 5,
    deliveryTime: '12-18 mins',
    lat: 5.6500,
    lng: -0.1910,
    address: 'KNUST Unity Hall Ground Floor / UG Sarbah Annex',
    universityIds: ['knust', 'ug', 'ucc'],
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80',
    priceRangeUSD: '$2.50 - $6.00',
    isOpen: true,
    openingHours: '7:00 AM - 10:30 PM',
    description: 'Clean, spacious campus canteen serving loaded fried rice, jollof, chicken shawarma, grilled tilapia, and chilled natural fruit smoothies.',
    tags: ['Fried Rice', 'Jollof', 'Canteen', 'Dorm Delivery'],
    phone: '+233 27 554 9011',
    popularDishes: [
      {
        name: 'Special Assorted Meat Jollof + Grilled Chicken',
        priceUsd: 3.20,
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Conti Loaded Beef Shawarma Extra Cheese',
        priceUsd: 2.80,
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=400&q=80'
      }
    ],
    reviews: [
      {
        id: 'rev_4',
        reviewerName: 'Priscilla T. (KNUST Level 300)',
        rating: 5,
        date: '5 hours ago',
        comment: 'Jollof smokiness is unmatched! They deliver straight to Brunei hostel room door.',
        foodOrdered: 'Special Assorted Meat Jollof',
        verifiedStudent: true
      }
    ]
  },
  {
    id: 'fvl_papaye_campus',
    name: 'Papaye Fast Food & Grill (Campus Hub Branch)',
    scale: 'big',
    scaleLabel: 'Big Scale Restaurant & Franchise',
    category: 'Fast Food, Burgers & Fried Chicken',
    rating: 4.9,
    reviewCount: 512,
    distanceKm: 0.8,
    walkingMinutes: 10,
    deliveryTime: '20-25 mins',
    lat: 5.6480,
    lng: -0.1850,
    address: 'Legon Bypass / Commercial Hub Plaza',
    universityIds: ['ug', 'knust', 'ucc', 'ashesi', 'harvard'],
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    priceRangeUSD: '$4.50 - $12.00',
    isOpen: true,
    openingHours: '9:00 AM - Midnight',
    description: 'Ghana’s premier fast food franchise! Crispy fried chicken, golden French fries, grilled barbecue chicken boxes, and signature burgers.',
    tags: ['Burgers', 'Fried Chicken', 'Big Scale', 'Late Night'],
    phone: '+233 30 250 0990',
    popularDishes: [
      {
        name: 'Broasted Chicken & Chips Box + Slaw',
        priceUsd: 5.80,
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Double Patty Flame-Grilled Bacon Burger',
        priceUsd: 6.50,
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80'
      }
    ],
    reviews: [
      {
        id: 'rev_5',
        reviewerName: 'David K. (Ashesi Senior)',
        rating: 5,
        date: '1 day ago',
        comment: 'Consistent quality every single time. Chicken skin is so crunchy and savory.',
        foodOrdered: 'Broasted Chicken & Chips Box',
        verifiedStudent: true
      }
    ]
  },
  {
    id: 'fvl_aboki_suya',
    name: 'Aboki Night Suya & Shawarma Grill',
    scale: 'small',
    scaleLabel: 'Small Scale Late Night Street Grill',
    category: 'Night Suya, Kebab & Street Snacks',
    rating: 4.9,
    reviewCount: 278,
    distanceKm: 0.2,
    walkingMinutes: 3,
    deliveryTime: '10-15 mins',
    lat: 5.6525,
    lng: -0.1885,
    address: 'Near Limann / Kwapong Hall Junction',
    universityIds: ['ug', 'knust', 'ucc', 'ashesi'],
    image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=800&q=80',
    priceRangeUSD: '$1.00 - $3.50',
    isOpen: true,
    openingHours: '5:00 PM - 2:00 AM',
    description: 'Fresh spicy beef and chicken suya roasted over hot charcoal with secret Northern spice blend (yaji pepper), sliced onions, and fresh cucumber.',
    tags: ['Suya', 'Late Night', 'Spicy', 'Street Food'],
    phone: '+233 24 991 0023',
    popularDishes: [
      {
        name: 'Special Spicy Beef Suya (Large Foil Box)',
        priceUsd: 2.50,
        rating: 5.0,
        image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Indomie Special + 2 Eggs & Sausage',
        priceUsd: 1.50,
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=400&q=80'
      }
    ],
    reviews: [
      {
        id: 'rev_6',
        reviewerName: 'Yaw Boateng (UG Commonwealth)',
        rating: 5,
        date: '4 hours ago',
        comment: 'Best study night fuel! Yaji pepper kick keeps you awake during exam prep.',
        foodOrdered: 'Spicy Beef Suya + Extra Onions',
        verifiedStudent: true
      }
    ]
  },
  {
    id: 'fvl_buka_restaurant',
    name: 'Buka Fine Dining & Campus Lounge',
    scale: 'big',
    scaleLabel: 'Big Scale Fine Dining & Lounge',
    category: 'African Gourmet & Seafood',
    rating: 4.9,
    reviewCount: 420,
    distanceKm: 1.2,
    walkingMinutes: 15,
    deliveryTime: '25-35 mins',
    lat: 5.6420,
    lng: -0.1800,
    address: 'East Legon Campus Boundary, Accra',
    universityIds: ['ug', 'ashesi', 'harvard', 'oxford'],
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    priceRangeUSD: '$8.00 - $25.00',
    isOpen: true,
    openingHours: '11:00 AM - 11:00 PM',
    description: 'Upscale African culinary experience featuring grilled jumbo prawns, charcoal-grilled tilapia, fisherman soup, jollof rice, and refreshing hibiscus mocktails.',
    tags: ['Fine Dining', 'Gourmet', 'Seafood', 'Date Night'],
    phone: '+233 30 277 1234',
    popularDishes: [
      {
        name: 'Charcoal Whole Grilled Tilapia + Banku',
        priceUsd: 12.00,
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Gourmet Seafood Jollof Rice Platter',
        priceUsd: 14.50,
        rating: 5.0,
        image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=400&q=80'
      }
    ],
    reviews: [
      {
        id: 'rev_7',
        reviewerName: 'Jessica M. (Exchange Student, Harvard/UG)',
        rating: 5,
        date: '3 days ago',
        comment: 'Incredible atmosphere! Perfect place for dinner with friends or celebrating end of semester exams.',
        foodOrdered: 'Charcoal Whole Grilled Tilapia',
        verifiedStudent: true
      }
    ]
  }
];
