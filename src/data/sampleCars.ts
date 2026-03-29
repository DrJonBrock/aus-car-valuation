import { DatabaseCar } from '../types'

// Sample data from research - expand this with more real listings
export const sampleCars: DatabaseCar[] = [
  // Mazda CX-3 (your car's category)
  {
    make: 'Mazda',
    model: 'CX-3',
    year: 2018,
    variant: 'Maxx Sport Auto',
    transmission: 'auto',
    fuelType: 'petrol',
    minKms: 40000,
    maxKms: 70000,
    minPrice: 22000,
    maxPrice: 25000,
    source: 'CarsGuide/carsales',
    lastUpdated: '2025-03-29'
  },
  {
    make: 'Mazda',
    model: 'CX-3',
    year: 2018,
    variant: 'sTouring Auto',
    transmission: 'auto',
    fuelType: 'petrol',
    minKms: 60000,
    maxKms: 100000,
    minPrice: 20000,
    maxPrice: 24000,
    source: 'CarsGuide',
    lastUpdated: '2025-03-29'
  },
  {
    make: 'Mazda',
    model: 'CX-3',
    year: 2017,
    variant: 'Maxx Auto',
    transmission: 'auto',
    fuelType: 'petrol',
    minKms: 80000,
    maxKms: 120000,
    minPrice: 16000,
    maxPrice: 19000,
    source: 'carsales',
    lastUpdated: '2025-03-29'
  },
  {
    make: 'Mazda',
    model: 'CX-3',
    year: 2016,
    variant: 'Maxx Auto',
    transmission: 'auto',
    fuelType: 'petrol',
    minKms: 120000,
    maxKms: 150000,
    minPrice: 14000,
    maxPrice: 17000,
    source: 'CarsGuide',
    lastUpdated: '2025-03-29'
  },
  // Add more models as we research them...
  // Electric vehicles for reference
  {
    make: 'BYD',
    model: 'Dolphin',
    year: 2024,
    variant: 'Premium',
    transmission: 'auto',
    fuelType: 'electric',
    minKms: 0,
    maxKms: 10000,
    minPrice: 44000,
    maxPrice: 45000,
    source: 'WhichCar',
    lastUpdated: '2025-03-29'
  },
  {
    make: 'MG',
    model: '4',
    year: 2024,
    variant: 'Excite 64',
    transmission: 'auto',
    fuelType: 'electric',
    minKms: 0,
    maxKms: 10000,
    minPrice: 44000,
    maxPrice: 48000,
    source: 'WhichCar',
    lastUpdated: '2025-03-29'
  }
]
