'use client'

import { useState } from 'react'
import { CarValuationResult } from '../types'

export default function Home() {
  const [result, setResult] = useState<CarValuationResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResult(null)

    const formData = new FormData(e.currentTarget)
    const input = {
      make: formData.get('make') as string,
      model: formData.get('model') as string,
      year: parseInt(formData.get('year') as string),
      odometer: parseInt(formData.get('odometer') as string),
      transmission: formData.get('transmission') as 'auto' | 'manual',
      fuelType: formData.get('fuelType') as 'petrol' | 'diesel' | 'electric' | 'hybrid',
      condition: formData.get('condition') as 'excellent' | 'good' | 'average' | 'below-average'
    }

    try {
      const response = await fetch('/api/valuation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input)
      })

      if (!response.ok) {
        throw new Error('Failed to get valuation')
      }

      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          AusCarValuation
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Get an instant estimated market value for your Australian car
        </p>

        <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="make" className="block text-sm font-medium text-gray-700">
                Make (e.g., Mazda, Toyota, Tesla)
              </label>
              <input
                type="text"
                name="make"
                id="make"
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                placeholder="Mazda"
              />
            </div>

            <div>
              <label htmlFor="model" className="block text-sm font-medium text-gray-700">
                Model (e.g., CX-3, Corolla, Model 3)
              </label>
              <input
                type="text"
                name="model"
                id="model"
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                placeholder="CX-3"
              />
            </div>

            <div>
              <label htmlFor="year" className="block text-sm font-medium text-gray-700">
                Year
              </label>
              <input
                type="number"
                name="year"
                id="year"
                required
                min="1990"
                max="2025"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                placeholder="2018"
              />
            </div>

            <div>
              <label htmlFor="odometer" className="block text-sm font-medium text-gray-700">
                Odometer (km)
              </label>
              <input
                type="number"
                name="odometer"
                id="odometer"
                required
                min="0"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                placeholder="75000"
              />
            </div>

            <div>
              <label htmlFor="transmission" className="block text-sm font-medium text-gray-700">
                Transmission
              </label>
              <select
                name="transmission"
                id="transmission"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
              >
                <option value="auto">Automatic</option>
                <option value="manual">Manual</option>
              </select>
            </div>

            <div>
              <label htmlFor="fuelType" className="block text-sm font-medium text-gray-700">
                Fuel Type
              </label>
              <select
                name="fuelType"
                id="fuelType"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
              >
                <option value="petrol">Petrol</option>
                <option value="diesel">Diesel</option>
                <option value="electric">Electric</option>
                <option value="hybrid">Hybrid</option>
              </select>
            </div>

            <div>
              <label htmlFor="condition" className="block text-sm font-medium text-gray-700">
                Condition
              </label>
              <select
                name="condition"
                id="condition"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
              >
                <option value="excellent">Excellent</option>
                <option value="good">Good</option>
                <option value="average">Average</option>
                <option value="below-average">Below Average</option>
              </select>
            </div>
          </div>

          <div className="flex justify-center">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
            >
              {loading ? 'Calculating...' : 'Get Valuation'}
            </button>
          </div>
        </form>

        {error && (
          <div className="mt-6 bg-red-50 border border-red-200 rounded-md p-4">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        {result && (
          <div className="mt-8 bg-white shadow rounded-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Valuation Result</h2>

            <div className="text-center mb-6">
              <p className="text-sm text-gray-500">Estimated Value</p>
              <p className="text-4xl font-bold text-green-600">
                ${result.estimatedValue.toLocaleString()}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Price range: {result.priceRange.low.toLocaleString()} - {result.priceRange.high.toLocaleString()}
              </p>
              <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium ${
                result.confidence === 'high' ? 'bg-green-100 text-green-800' :
                result.confidence === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {result.confidence} confidence
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Notes</h3>
                <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                  {result.notes.map((note, i) => (
                    <li key={i}>{note}</li>
                  ))}
                </ul>
              </div>

              {result.comparableSales.length > 0 && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Comparable Sales</h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-2">Make/Model/Year</th>
                          <th className="text-left py-2">Price</th>
                          <th className="text-left py-2">Km</th>
                          <th className="text-left py-2">Source</th>
                        </tr>
                      </thead>
                      <tbody>
                        {result.comparableSales.map((sale, i) => (
                          <tr key={i} className="border-b">
                            <td className="py-2">{sale.make} {sale.model} {sale.year}</td>
                            <td className="py-2">${sale.price.toLocaleString()}</td>
                            <td className="py-2">{sale.km.toLocaleString()}</td>
                            <td className="py-2">{sale.source}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
