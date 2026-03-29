import { createClient } from '@supabase/supabase-js'
import { sampleCars } from '../src/data/sampleCars'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

if (!supabaseUrl || !supabaseKey) {
  console.error('ERROR: SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set in .env.local')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

async function seedDatabase() {
  console.log('Seeding database with sample car data...')

  // Clear existing data (optional)
  // const { error: deleteError } = await supabase.from('car_listings').delete().neq('id', '00000000-0000-0000-0000-000000000000')
  // if (deleteError) console.error('Error clearing data:', deleteError)

  // Insert sample data
  const { data, error } = await supabase
    .from('car_listings')
    .upsert(
      sampleCars.map(car => ({
        make: car.make,
        model: car.model,
        year: car.year,
        variant: car.variant || null,
        transmission: car.transmission,
        fuel_type: car.fuelType,
        min_kms: car.minKms,
        max_kms: car.maxKms,
        min_price: car.minPrice,
        max_price: car.maxPrice,
        source: car.source,
        last_updated: car.lastUpdated,
        updated_at: new Date().toISOString()
      })),
      { onConflict: 'make,model,year,variant,transmission,fuel_type,source' }
    )

  if (error) {
    console.error('Error seeding database:', error)
    process.exit(1)
  }

  console.log(`✓ Successfully seeded ${sampleCars.length} car records`)
  process.exit(0)
}

seedDatabase()
