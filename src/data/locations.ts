export interface Location {
    id: string
    name: string
    lat: number
    lng: number
}

export const locations: Location[] = [
    { id: 'home', name: 'Home (San Francisco)', lat: 37.7749, lng: -122.4194 },
    { id: 'paris', name: 'Paris', lat: 48.8566, lng: 2.3522 },
    { id: 'ny', name: 'New York', lat: 40.7128, lng: -74.0060 },
    { id: 'tokyo', name: 'Tokyo', lat: 35.6762, lng: 139.6503 },
    { id: 'london', name: 'London', lat: 51.5074, lng: -0.1278 },
]
