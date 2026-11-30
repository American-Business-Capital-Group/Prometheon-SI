// The 57-location footprint, recovered 2026-11-27 from the live
// averruncus.ai/data-centers page ("Explore all 57 locations" list,
// "57 of 57 records mapped"). Names are verbatim from that page.
// Coordinates are approximate city/regional locations, matching the
// source page's own framing: "Markers show approximate city and
// regional locations." State- and country-level records sit at
// regional centroids, with small offsets between duplicate records
// so every record renders as its own marker.
export interface DataCenterLocation {
  name: string;
  lng: number;
  lat: number;
}

export const DATACENTERS: DataCenterLocation[] = [
  { name: "New York City, New York, United States", lng: -74.006, lat: 40.713 },
  { name: "Orlando, Florida, United States", lng: -81.379, lat: 28.538 },
  { name: "Vancouver, British Columbia, Canada", lng: -123.121, lat: 49.283 },
  { name: "Dallas, Texas, United States", lng: -96.797, lat: 32.777 },
  { name: "Texas, United States", lng: -99.901, lat: 31.969 },
  { name: "Southfield, Michigan, United States", lng: -83.246, lat: 42.473 },
  { name: "Winnipeg, Manitoba, Canada", lng: -97.139, lat: 49.895 },
  { name: "Ottawa, Ontario, Canada", lng: -75.697, lat: 45.421 },
  { name: "Tallinn, Harjumaa, Estonia", lng: 24.754, lat: 59.437 },
  { name: "Wolverhampton, West Midlands, England, United Kingdom", lng: -2.128, lat: 52.587 },
  { name: "Manassas, Virginia, United States", lng: -77.475, lat: 38.751 },
  { name: "Sweden", lng: 18.643, lat: 60.128 },
  { name: "Calumet, Oklahoma, United States", lng: -98.118, lat: 35.495 },
  { name: "United States", lng: -98.579, lat: 39.828 },
  { name: "Texas, United States", lng: -101.4, lat: 33.1 },
  { name: "Maryland, United States", lng: -76.79, lat: 39.045 },
  { name: "Quebec, Canada", lng: -71.208, lat: 46.813 },
  { name: "United Kingdom", lng: -3.436, lat: 55.378 },
  { name: "Germany", lng: 10.451, lat: 51.165 },
  { name: "Czechia", lng: 15.473, lat: 49.817 },
  { name: "Hungary", lng: 19.506, lat: 47.162 },
  { name: "Iceland", lng: -19.021, lat: 64.963 },
  { name: "Sweden", lng: 15.981, lat: 58.6 },
  { name: "South Korea", lng: 127.766, lat: 36.5 },
  { name: "Romania", lng: 24.966, lat: 45.943 },
  { name: "Lefdal, Vestland, Norway", lng: 5.978, lat: 61.777 },
  { name: "India", lng: 78.962, lat: 20.593 },
  { name: "Japan", lng: 138.252, lat: 36.204 },
  { name: "Montréal, Quebec, Canada", lng: -73.567, lat: 45.501 },
  { name: "Canada", lng: -106.346, lat: 56.13 },
  { name: "Canada", lng: -102.5, lat: 52.9 },
  { name: "Czechia", lng: 17.6, lat: 49.2 },
  { name: "France", lng: 2.213, lat: 46.227 },
  { name: "Netherlands", lng: 5.291, lat: 52.132 },
  { name: "Romania", lng: 26.1, lat: 44.43 },
  { name: "Sweden", lng: 20.2, lat: 62.4 },
  { name: "Iceland", lng: -21.9, lat: 64.15 },
  { name: "Iceland", lng: -18.1, lat: 65.7 },
  { name: "Iceland", lng: -16.8, lat: 64.4 },
  { name: "Iceland", lng: -20.5, lat: 63.6 },
  { name: "Norway", lng: 8.468, lat: 60.472 },
  { name: "Australia", lng: 133.775, lat: -25.274 },
  { name: "Rancho Cordova, California, United States", lng: -121.303, lat: 38.589 },
  { name: "Georgia, United States", lng: -83.643, lat: 32.157 },
  { name: "Illinois, United States", lng: -89.398, lat: 40.633 },
  { name: "Kansas, United States", lng: -98.484, lat: 39.011 },
  { name: "Maryland, United States", lng: -75.9, lat: 38.6 },
  { name: "Missouri, United States", lng: -91.831, lat: 37.964 },
  { name: "Missouri, United States", lng: -93.3, lat: 38.5 },
  { name: "North Carolina, United States", lng: -79.019, lat: 35.759 },
  { name: "North Carolina, United States", lng: -80.8, lat: 35.2 },
  { name: "Nebraska, United States", lng: -99.795, lat: 41.537 },
  { name: "Texas, United States", lng: -97.743, lat: 30.267 },
  { name: "Texas, United States", lng: -95.369, lat: 29.76 },
  { name: "Texas, United States", lng: -98.493, lat: 29.425 },
  { name: "Washington, United States", lng: -120.447, lat: 47.382 },
  { name: "Pennsylvania, United States", lng: -77.799, lat: 40.877 },
];
