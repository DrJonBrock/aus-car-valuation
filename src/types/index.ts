export interface CarValuationInput {
  make: string
  model: string
  year: number
  odometer: number
  transmission: 'auto' | 'manual'
  fuelType: 'petrol' | 'diesel' | 'electric' | 'hybrid'
  condition: 'excellent' | 'good' | 'average' | 'below-average'
}

export interface CarValuationResult {
  estimatedValue: number
  priceRange: { low: number; high: number }
  confidence: 'high' | 'medium' | 'low'
  notes: string[]
  comparableSales: Array<{
    make: string
    model: string
    year: number
    price: number
    km: number
    source: string
  }>
}

export interface DatabaseCar {
  make: string
  model: string
  year: number
  variant?: string
  transmission: string
  fuelType: string
  minKms: number
  maxKms: number
  minPrice: number
  maxPrice: number
  source: string
  lastUpdated: string
}
