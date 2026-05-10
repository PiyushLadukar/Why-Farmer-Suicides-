export interface District {
  district: string
  suicides: number
  year: number
  rainfall_mm: number
  debt_avg_inr: number
  crop_failure_pct: number
  irrigation_pct: number
  income_avg: number
  lat: number
  lng: number
  risk_score: number
}

export const DISTRICTS: District[] = [
  { district: "Amravati",      suicides: 412, year: 2022, rainfall_mm: 789,  debt_avg_inr: 185000, crop_failure_pct: 42, irrigation_pct: 28, income_avg: 62000,  lat: 20.93, lng: 77.75, risk_score: 8.7 },
  { district: "Yavatmal",      suicides: 398, year: 2022, rainfall_mm: 843,  debt_avg_inr: 210000, crop_failure_pct: 47, irrigation_pct: 22, income_avg: 58000,  lat: 20.39, lng: 78.12, risk_score: 9.1 },
  { district: "Washim",        suicides: 187, year: 2022, rainfall_mm: 721,  debt_avg_inr: 162000, crop_failure_pct: 38, irrigation_pct: 31, income_avg: 67000,  lat: 20.11, lng: 77.13, risk_score: 7.4 },
  { district: "Akola",         suicides: 224, year: 2022, rainfall_mm: 698,  debt_avg_inr: 145000, crop_failure_pct: 35, irrigation_pct: 34, income_avg: 71000,  lat: 20.71, lng: 77.00, risk_score: 6.9 },
  { district: "Buldhana",      suicides: 198, year: 2022, rainfall_mm: 742,  debt_avg_inr: 172000, crop_failure_pct: 40, irrigation_pct: 29, income_avg: 64000,  lat: 20.53, lng: 76.18, risk_score: 7.2 },
  { district: "Nanded",        suicides: 276, year: 2022, rainfall_mm: 923,  debt_avg_inr: 198000, crop_failure_pct: 44, irrigation_pct: 25, income_avg: 59000,  lat: 19.15, lng: 77.32, risk_score: 8.3 },
  { district: "Osmanabad",     suicides: 156, year: 2022, rainfall_mm: 812,  debt_avg_inr: 134000, crop_failure_pct: 36, irrigation_pct: 33, income_avg: 69000,  lat: 18.19, lng: 76.04, risk_score: 6.5 },
  { district: "Latur",         suicides: 189, year: 2022, rainfall_mm: 768,  debt_avg_inr: 156000, crop_failure_pct: 39, irrigation_pct: 30, income_avg: 66000,  lat: 18.41, lng: 76.56, risk_score: 7.1 },
  { district: "Beed",          suicides: 243, year: 2022, rainfall_mm: 678,  debt_avg_inr: 189000, crop_failure_pct: 46, irrigation_pct: 21, income_avg: 57000,  lat: 18.99, lng: 75.76, risk_score: 8.5 },
  { district: "Jalgaon",       suicides: 167, year: 2022, rainfall_mm: 634,  debt_avg_inr: 142000, crop_failure_pct: 33, irrigation_pct: 36, income_avg: 74000,  lat: 21.01, lng: 75.56, risk_score: 6.2 },
  { district: "Aurangabad",    suicides: 134, year: 2022, rainfall_mm: 712,  debt_avg_inr: 128000, crop_failure_pct: 30, irrigation_pct: 38, income_avg: 79000,  lat: 19.88, lng: 75.32, risk_score: 5.8 },
  { district: "Nashik",        suicides: 145, year: 2022, rainfall_mm: 1234, debt_avg_inr: 118000, crop_failure_pct: 27, irrigation_pct: 45, income_avg: 88000,  lat: 20.01, lng: 73.79, risk_score: 5.2 },
  { district: "Pune",          suicides: 112, year: 2022, rainfall_mm: 1456, debt_avg_inr: 98000,  crop_failure_pct: 22, irrigation_pct: 52, income_avg: 98000,  lat: 18.52, lng: 73.86, risk_score: 4.1 },
  { district: "Satara",        suicides: 98,  year: 2022, rainfall_mm: 1678, debt_avg_inr: 87000,  crop_failure_pct: 19, irrigation_pct: 58, income_avg: 108000, lat: 17.68, lng: 74.00, risk_score: 3.7 },
  { district: "Sangli",        suicides: 89,  year: 2022, rainfall_mm: 1345, debt_avg_inr: 92000,  crop_failure_pct: 21, irrigation_pct: 55, income_avg: 105000, lat: 16.86, lng: 74.57, risk_score: 3.9 },
  { district: "Kolhapur",      suicides: 78,  year: 2022, rainfall_mm: 1890, debt_avg_inr: 82000,  crop_failure_pct: 16, irrigation_pct: 63, income_avg: 115000, lat: 16.70, lng: 74.24, risk_score: 3.2 },
  { district: "Solapur",       suicides: 167, year: 2022, rainfall_mm: 589,  debt_avg_inr: 165000, crop_failure_pct: 43, irrigation_pct: 27, income_avg: 61000,  lat: 17.69, lng: 75.90, risk_score: 7.8 },
  { district: "Wardha",        suicides: 178, year: 2022, rainfall_mm: 967,  debt_avg_inr: 176000, crop_failure_pct: 41, irrigation_pct: 26, income_avg: 60000,  lat: 20.74, lng: 78.60, risk_score: 7.9 },
  { district: "Nagpur",        suicides: 112, year: 2022, rainfall_mm: 1123, debt_avg_inr: 112000, crop_failure_pct: 25, irrigation_pct: 48, income_avg: 91000,  lat: 21.15, lng: 79.09, risk_score: 4.8 },
  { district: "Parbhani",      suicides: 198, year: 2022, rainfall_mm: 798,  debt_avg_inr: 178000, crop_failure_pct: 42, irrigation_pct: 28, income_avg: 63000,  lat: 19.27, lng: 76.77, risk_score: 7.6 },
  { district: "Jalna",         suicides: 156, year: 2022, rainfall_mm: 723,  debt_avg_inr: 148000, crop_failure_pct: 36, irrigation_pct: 33, income_avg: 68000,  lat: 19.84, lng: 75.88, risk_score: 6.6 },
  { district: "Chandrapur",    suicides: 145, year: 2022, rainfall_mm: 1345, debt_avg_inr: 134000, crop_failure_pct: 29, irrigation_pct: 40, income_avg: 81000,  lat: 19.96, lng: 79.30, risk_score: 5.6 },
  { district: "Ahmednagar",    suicides: 134, year: 2022, rainfall_mm: 623,  debt_avg_inr: 139000, crop_failure_pct: 34, irrigation_pct: 35, income_avg: 72000,  lat: 19.09, lng: 74.74, risk_score: 6.1 },
  { district: "Dhule",         suicides: 89,  year: 2022, rainfall_mm: 567,  debt_avg_inr: 127000, crop_failure_pct: 31, irrigation_pct: 37, income_avg: 76000,  lat: 20.90, lng: 74.78, risk_score: 5.5 },
  { district: "Hingoli",       suicides: 134, year: 2022, rainfall_mm: 834,  debt_avg_inr: 158000, crop_failure_pct: 37, irrigation_pct: 32, income_avg: 65000,  lat: 19.72, lng: 77.15, risk_score: 6.8 },
  { district: "Nandurbar",     suicides: 78,  year: 2022, rainfall_mm: 1123, debt_avg_inr: 98000,  crop_failure_pct: 24, irrigation_pct: 50, income_avg: 89000,  lat: 21.37, lng: 74.24, risk_score: 4.3 },
  { district: "Raigad",        suicides: 45,  year: 2022, rainfall_mm: 2345, debt_avg_inr: 67000,  crop_failure_pct: 12, irrigation_pct: 71, income_avg: 132000, lat: 18.52, lng: 73.18, risk_score: 2.1 },
  { district: "Thane",         suicides: 56,  year: 2022, rainfall_mm: 2456, debt_avg_inr: 72000,  crop_failure_pct: 14, irrigation_pct: 68, income_avg: 125000, lat: 19.22, lng: 72.97, risk_score: 2.6 },
  { district: "Palghar",       suicides: 67,  year: 2022, rainfall_mm: 2234, debt_avg_inr: 78000,  crop_failure_pct: 16, irrigation_pct: 65, income_avg: 119000, lat: 19.70, lng: 72.77, risk_score: 2.9 },
  { district: "Gadchiroli",    suicides: 67,  year: 2022, rainfall_mm: 1678, debt_avg_inr: 89000,  crop_failure_pct: 18, irrigation_pct: 61, income_avg: 112000, lat: 20.18, lng: 80.00, risk_score: 3.4 },
  { district: "Ratnagiri",     suicides: 34,  year: 2022, rainfall_mm: 2890, debt_avg_inr: 58000,  crop_failure_pct: 10, irrigation_pct: 75, income_avg: 141000, lat: 16.99, lng: 73.31, risk_score: 1.8 },
  { district: "Sindhudurg",    suicides: 28,  year: 2022, rainfall_mm: 3120, debt_avg_inr: 52000,  crop_failure_pct: 9,  irrigation_pct: 78, income_avg: 148000, lat: 16.35, lng: 73.57, risk_score: 1.5 },
  { district: "Mumbai",        suicides: 23,  year: 2022, rainfall_mm: 2100, debt_avg_inr: 48000,  crop_failure_pct: 8,  irrigation_pct: 82, income_avg: 165000, lat: 19.08, lng: 72.88, risk_score: 1.2 },
]

export const YEARLY_TREND = [
  { year: 2014, suicides: 4004, rainfall_deviation: -12 },
  { year: 2015, suicides: 4291, rainfall_deviation: -21 },
  { year: 2016, suicides: 3661, rainfall_deviation: 8  },
  { year: 2017, suicides: 2426, rainfall_deviation: 15 },
  { year: 2018, suicides: 2239, rainfall_deviation: 4  },
  { year: 2019, suicides: 3927, rainfall_deviation: -18 },
  { year: 2020, suicides: 2567, rainfall_deviation: 2  },
  { year: 2021, suicides: 3474, rainfall_deviation: -8 },
  { year: 2022, suicides: 2942, rainfall_deviation: -3 },
  { year: 2023, suicides: 2776, rainfall_deviation: 6  },
]
