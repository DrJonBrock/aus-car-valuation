#!/usr/bin/env tsx
import { sampleCars } from './src/data/sampleCars'

const headers = [
  'make',
  'model',
  'year',
  'variant',
  'transmission',
  'fuelType',
  'minKms',
  'maxKms',
  'minPrice',
  'maxPrice',
  'source',
  'lastUpdated'
]

const rows = sampleCars.map(car => [
  car.make,
  car.model,
  car.year.toString(),
  car.variant || '',
  car.transmission,
  car.fuelType,
  car.minKms.toString(),
  car.maxKms.toString(),
  car.minPrice.toString(),
  car.maxPrice.toString(),
  car.source,
  car.lastUpdated
])

const csv = [headers, ...rows]
  .map(row => row.map(field => `"${field}"`).join(','))
  .join('\n')

console.log(csv)
