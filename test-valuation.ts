import { calculateValuation } from './src/app/api/valuation/route'
import { CarValuationInput } from './src/types'

// Test the valuation engine with Luke's Mazda CX-3
const testInput: CarValuationInput = {
  make: 'Mazda',
  model: 'CX-3',
  year: 2017,
  odometer: 80000,
  transmission: 'auto',
  fuelType: 'petrol',
  condition: 'good'
}

console.log('Testing AusCarValuation engine...')
console.log('Input:', JSON.stringify(testInput, null, 2))

try {
  const result = calculateValuation(testInput)
  console.log('\nResult:', JSON.stringify(result, null, 2))
  console.log('\n✓ Valuation engine working correctly!')
} catch (error) {
  console.error('✗ Error:', error)
  process.exit(1)
}

// Also test an EV
const evInput: CarValuationInput = {
  make: 'BYD',
  model: 'Dolphin',
  year: 2024,
  odometer: 1000,
  transmission: 'auto',
  fuelType: 'electric',
  condition: 'excellent'
}

console.log('\nTesting EV valuation...')
console.log('Input:', JSON.stringify(evInput, null, 2))

try {
  const evResult = calculateValuation(evInput)
  console.log('\nResult:', JSON.stringify(evResult, null, 2))
  console.log('\n✓ EV valuation working!')
} catch (error) {
  console.error('✗ Error:', error)
  process.exit(1)
}

console.log('\n✓ All tests passed!')
