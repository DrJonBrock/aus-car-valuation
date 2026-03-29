import { NextResponse } from 'next/server'
import { sampleCars } from '../data/sampleCars'
import { CarValuationInput, CarValuationResult } from '../types'

// Valuation algorithm (simple version - will improve with ML later)
export function calculateValuation(input: CarValuationInput): CarValuationResult {
  const { make, model, year, odometer, transmission, fuelType, condition } = input

  // Find matching cars from sample data
  const matches = sampleCars.filter(car =>
    car.make.toLowerCase() === make.toLowerCase() &&
    car.model.toLowerCase() === model.toLowerCase() &&
    Math.abs(car.year - year) <= 2 // allow 2 year tolerance
  )

  if (matches.length === 0) {
    return {
      estimatedValue: 0,
      priceRange: { low: 0, high: 0 },
      confidence: 'low',
      notes: ['No comparable data available yet. This model will be added soon.'],
      comparableSales: []
    }
  }

  // Calculate base price from closest year match
  const closestMatch = matches.reduce((best, current) => {
    const currentDiff = Math.abs(current.year - year)
    const bestDiff = Math.abs(best.year - year)
    return currentDiff < bestDiff ? current : best
  })

  let basePrice = (closestMatch.minPrice + closestMatch.maxPrice) / 2

  // Adjust for odometer
  const referenceKms = (closestMatch.minKms + closestMatch.maxKms) / 2
  const kmAdjustment = referenceKms > 0 ? (referenceKms - odometer) / referenceKms : 0
  basePrice = basePrice * (1 + kmAdjustment * 0.15) // 15% sensitivity to km

  // Adjust for condition
  const conditionMultipliers: Record<string, number> = {
    'excellent': 1.08,
    'good': 1.00,
    'average': 0.93,
    'below-average': 0.85
  }
  basePrice = basePrice * (conditionMultipliers[condition] || 1)

  // Transmission adjustment (auto typically worth more)
  if (transmission === 'auto' && closestMatch.transmission === 'manual') {
    basePrice *= 1.05
  } else if (transmission === 'manual' && closestMatch.transmission === 'auto') {
    basePrice *= 0.95
  }

  // Fuel type adjustment (for EVs/petrol differences)
  if (fuelType !== closestMatch.fuelType) {
    // Simple adjustment - will need more sophisticated logic
    if (fuelType === 'electric' && closestMatch.fuelType === 'petrol') {
      basePrice *= 0.95 // EVs might be priced differently, adjust later
    }
  }

  const estimatedValue = Math.round(basePrice)
  const priceRange = {
    low: Math.round(estimatedValue * 0.92),
    high: Math.round(estimatedValue * 1.08)
  }

  // Confidence based on data availability
  const confidence = matches.length >= 5 ? 'high' : matches.length >= 2 ? 'medium' : 'low'

  // Get comparable sales
  const comparableSales = matches.slice(0, 5).map(car => ({
    make: car.make,
    model: car.model,
    year: car.year,
    price: Math.round((car.minPrice + car.maxPrice) / 2),
    km: Math.round((car.minKms + car.maxKms) / 2),
    source: car.source
  }))

  return {
    estimatedValue,
    priceRange,
    confidence,
    notes: [
      `Based on ${matches.length} comparable listing(s) from ${new Set(matches.map(m => m.source)).join(', ')}`,
      `Adjustments applied: odometer (${odometer}km), condition (${condition}), transmission (${transmission})`,
      'This is an estimate only. Actual value may vary based on market conditions, service history, and location.'
    ],
    comparableSales
  }
}

export async function POST(request: Request) {
  try {
    const input: CarValuationInput = await request.json()

    // Validate input
    if (!input.make || !input.model || !input.year || input.odometer === undefined) {
      return NextResponse.json(
        { error: 'Missing required fields: make, model, year, odometer' },
        { status: 400 }
      )
    }

    const result = calculateValuation(input)

    return NextResponse.json(result, { status: 200 })
  } catch (error) {
    console.error('Valuation error:', error)
    return NextResponse.json(
      { error: 'Failed to calculate valuation' },
      { status: 500 }
    )
  }
}
