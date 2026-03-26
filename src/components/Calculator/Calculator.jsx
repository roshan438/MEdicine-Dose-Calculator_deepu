import React, { useState, useEffect } from 'react'
import { getMedicines } from '../../services/firebaseService'
import DoseCalculator from './DoseCalculator'
import './Calculator.css'

function Calculator() {
  const [medicines, setMedicines] = useState([])
  const [selectedMedicine, setSelectedMedicine] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadMedicines = async () => {
      try {
        const data = await getMedicines()
        setMedicines(data)
      } catch (error) {
        console.error('Error loading medicines:', error)
      } finally {
        setLoading(false)
      }
    }

    loadMedicines()
  }, [])

  if (loading) {
    return <div className="loading">Loading medicines...</div>
  }

  return (
    <div className="calculator-container">
      <div className="calculator-layout">
        <div className="medicine-sidebar">
          <h3>Available Medicines</h3>
          <div className="medicine-list">
            {medicines.length === 0 ? (
              <p className="no-medicines">No medicines available yet.</p>
            ) : (
              medicines.map(medicine => (
                <button
                  key={medicine.id}
                  className={`medicine-button ${selectedMedicine?.id === medicine.id ? 'active' : ''}`}
                  onClick={() => setSelectedMedicine(medicine)}
                >
                  {medicine.name}
                </button>
              ))
            )}
          </div>
        </div>

        <div className="calculator-main">
          {selectedMedicine ? (
            <DoseCalculator medicine={selectedMedicine} />
          ) : (
            <div className="placeholder">
              <p>Select a medicine to calculate the dose</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Calculator
