import React, { useState } from 'react'
import './DoseCalculator.css'

function DoseCalculator({ medicine }) {
  const [patientAge, setPatientAge] = useState('')
  const [patientWeight, setPatientWeight] = useState('')
  const [selectedStrength, setSelectedStrength] = useState('')
  const [calculatedDose, setCalculatedDose] = useState(null)

  // Helper function to extract hour interval from frequency string
  const extractFrequencyInterval = (frequencyText) => {
    if (!frequencyText) return null
    
    // Parse formats like "Every 6 hours", "every 8 hrs", "6 hours", etc.
    const match = frequencyText.match(/(\d+)\s*(hours?|hrs?)/i)
    if (match) {
      return parseInt(match[1])
    }
    return null
  }

  // Helper function to calculate doses per day
  const calculateDosesPerDay = (frequencyText) => {
    const interval = extractFrequencyInterval(frequencyText)
    if (interval) {
      return 24 / interval
    }
    return null
  }

  const calculateDose = () => {
    if (!patientAge && !patientWeight) {
      alert('Please enter either age or weight')
      return
    }

    if (!selectedStrength && medicine.dosageStrengths?.length > 0) {
      alert('Please select a medicine strength')
      return
    }

    // Find appropriate dosage formula based on weight
    let calculatedMgDose = null
    let isDailyDosage = false

    // Weight-based calculation (mg/kg or mg/kg/day)
    if (patientWeight && medicine.ageGroups) {
      const weightBasedDosage = medicine.ageGroups.find(
        group => group.unit === 'mg/kg' || group.unit === 'mg/kg/dose' || group.unit === 'mg/kg/day'
      )
      
      if (weightBasedDosage) {
        const dosageRange = weightBasedDosage.dosage.split('-').map(Number)
        const weight = parseFloat(patientWeight)
        
        let minDose = dosageRange[0] * weight
        let maxDose = dosageRange[1] * weight
        
        // If it's a daily dosage, divide by number of doses per day
        if (weightBasedDosage.unit === 'mg/kg/day') {
          isDailyDosage = true
          const dosesPerDay = calculateDosesPerDay(medicine.frequency)
          
          if (dosesPerDay) {
            minDose = minDose / dosesPerDay
            maxDose = maxDose / dosesPerDay
          }
        }
        
        calculatedMgDose = { 
          min: Math.round(minDose * 100) / 100, 
          max: Math.round(maxDose * 100) / 100,
          isDailyFormula: weightBasedDosage.unit === 'mg/kg/day'
        }
      }
    }

    if (!calculatedMgDose) {
      alert('No weight-based dosage formula found for this medicine. Please contact administrator.')
      return
    }

    // Convert mg dose to number of tablets/units based on selected strength
    let result = null
    if (medicine.dosageStrengths && medicine.dosageStrengths[parseInt(selectedStrength)]) {
      const selectedDosage = medicine.dosageStrengths[parseInt(selectedStrength)]
      const strengthValue = parseFloat(selectedDosage.strength)
      const perAmount = selectedDosage.perAmount ? parseFloat(selectedDosage.perAmount) : 1
      
      // For syrups/solutions with per amount (e.g., 125 mg per 5 ml)
      // If perAmount exists, we calculate how many "per amount" units are needed
      const minDosageUnits = perAmount > 1 
        ? Math.round(((calculatedMgDose.min / strengthValue) * perAmount) * 100) / 100
        : Math.round((calculatedMgDose.min / strengthValue) * 100) / 100
      
      const maxDosageUnits = perAmount > 1
        ? Math.round(((calculatedMgDose.max / strengthValue) * perAmount) * 100) / 100
        : Math.round((calculatedMgDose.max / strengthValue) * 100) / 100
      
      // Get the dosage formula info
      const formulaGroup = medicine.ageGroups?.find(
        g => g.unit === 'mg/kg' || g.unit === 'mg/kg/dose' || g.unit === 'mg/kg/day'
      )
      const dosageRange = formulaGroup?.dosage.split('-').map(Number) || [0, 0]
      const formulaLabel = formulaGroup?.unit === 'mg/kg/day' ? 'mg/kg/day' : 'mg/kg'
      
      const dosesPerDay = calculateDosesPerDay(medicine.frequency)
      const frequencyInfo = dosesPerDay ? `(${dosesPerDay} times daily)` : ''
      
      // Format strength display
      const strengthDisplay = perAmount > 1 
        ? `${selectedDosage.strength} ${selectedDosage.unit}/${perAmount}${selectedDosage.dosageUnit}`
        : `${selectedDosage.strength} ${selectedDosage.unit}`
      
      result = {
        medicineName: medicine.name,
        patientWeight,
        doseFormulaPerKg: `${dosageRange[0]}-${dosageRange[1]} ${formulaLabel}`,
        isDailyFormula: calculatedMgDose.isDailyFormula,
        frequencyInfo: frequencyInfo,
        dailyTotalDose: calculatedMgDose.isDailyFormula ? `${calculatedMgDose.min * (dosesPerDay || 1)}-${calculatedMgDose.max * (dosesPerDay || 1)}` : null,
        calculatedMgDose: `${calculatedMgDose.min}-${calculatedMgDose.max}`,
        strength: strengthDisplay,
        dosageAmount: `${minDosageUnits}-${maxDosageUnits}`,
        dosageUnit: selectedDosage.dosageUnit,
        frequency: medicine.frequency,
        maxDailyDose: medicine.maxDailyDose ? `${medicine.maxDailyDose} ${medicine.maxDailyDoseUnit}` : null,
        warnings: medicine.warnings,
        notes: medicine.notes
      }
    }

    if (result) {
      setCalculatedDose(result)
    } else {
      alert('Unable to calculate dose. Please check medicine configuration.')
    }
  }

  const handleReset = () => {
    setPatientAge('')
    setPatientWeight('')
    setSelectedStrength('')
    setCalculatedDose(null)
  }

  return (
    <div className="dose-calculator">
      <div className="calculator-header">
        <h2>{medicine.name} Dose Calculator</h2>
        {medicine.frequency && <p className="frequency">Frequency: {medicine.frequency}</p>}
      </div>

      <div className="calculator-form">
        <div className="form-row">
          <div className="form-group">
            <label>Patient Age (years):</label>
            <input
              type="number"
              value={patientAge}
              onChange={(e) => setPatientAge(e.target.value)}
              placeholder="Enter age"
              min="0"
              max="120"
            />
          </div>

          <div className="form-group">
            <label>Patient Weight (kg):</label>
            <input
              type="number"
              value={patientWeight}
              onChange={(e) => setPatientWeight(e.target.value)}
              placeholder="Enter weight"
              min="0"
              step="0.1"
            />
          </div>
        </div>

        {medicine.dosageStrengths && medicine.dosageStrengths.length > 0 && (
          <div className="form-group">
            <label>Select Strength:</label>
            <select
              value={selectedStrength}
              onChange={(e) => setSelectedStrength(e.target.value)}
            >
              <option value="">Choose a strength...</option>
              {medicine.dosageStrengths.map((strength, idx) => (
                <option key={idx} value={idx}>
                  {strength.strength} {strength.unit}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="calculator-buttons">
          <button className="calculate-btn" onClick={calculateDose}>
            Calculate Dose
          </button>
          <button className="reset-btn" onClick={handleReset}>
            Reset
          </button>
        </div>
      </div>

      {calculatedDose && (
        <div className="result-section">
          <h3>✓ Recommended Dosage Calculation</h3>
          
          <div className="calculation-steps">
            {calculatedDose.isDailyFormula ? (
              <>
                <div className="step">
                  <h4>Step 1: Daily Dosage Formula</h4>
                  <p><strong>{calculatedDose.doseFormulaPerKg}</strong> for {calculatedDose.patientWeight} kg patient</p>
                  <p className="frequency-note">{calculatedDose.frequency} {calculatedDose.frequencyInfo}</p>
                </div>
                
                <div className="step">
                  <h4>Step 2: Total Daily Dose</h4>
                  <p className="calculated-dose"><strong>{calculatedDose.dailyTotalDose} mg</strong> per day (total)</p>
                </div>
                
                <div className="step">
                  <h4>Step 3: Per-Dose Amount</h4>
                  <p className="calculated-dose"><strong>{calculatedDose.calculatedMgDose} mg</strong> per dose</p>
                </div>
                
                <div className="step">
                  <h4>Step 4: Convert to Selected Strength</h4>
                  <p>Available Strength: <strong>{calculatedDose.strength}</strong></p>
                  <p>Number of {calculatedDose.dosageUnit}: <strong className="dose-amount">{calculatedDose.dosageAmount} {calculatedDose.dosageUnit}</strong></p>
                </div>
              </>
            ) : (
              <>
                <div className="step">
                  <h4>Step 1: Dosage Formula</h4>
                  <p><strong>{calculatedDose.doseFormulaPerKg}</strong> for {calculatedDose.patientWeight} kg patient</p>
                </div>
                
                <div className="step">
                  <h4>Step 2: Total Dose Calculated</h4>
                  <p className="calculated-dose"><strong>{calculatedDose.calculatedMgDose} mg</strong> per dose</p>
                </div>
                
                <div className="step">
                  <h4>Step 3: Convert to Selected Strength</h4>
                  <p>Available Strength: <strong>{calculatedDose.strength}</strong></p>
                  <p>Number of {calculatedDose.dosageUnit}: <strong className="dose-amount">{calculatedDose.dosageAmount} {calculatedDose.dosageUnit}</strong></p>
                </div>
              </>
            )}
          </div>

          <div className="result-card">
            <div className="result-item main-result">
              <span className="label">💊 Give:</span>
              <span className="value">{calculatedDose.dosageAmount} {calculatedDose.dosageUnit}</span>
            </div>
            
            <div className="result-item">
              <span className="label">Strength:</span>
              <span className="value">{calculatedDose.strength}</span>
            </div>
            
            <div className="result-item">
              <span className="label">⏱️ Frequency:</span>
              <span className="value">{calculatedDose.frequency}</span>
            </div>
            
            {calculatedDose.maxDailyDose && (
              <div className="result-item">
                <span className="label">📊 Max Daily:</span>
                <span className="value">{calculatedDose.maxDailyDose}</span>
              </div>
            )}
          </div>

          {calculatedDose.warnings && (
            <div className="warning-section">
              <h4>⚠️ Important Warnings:</h4>
              <p>{calculatedDose.warnings}</p>
            </div>
          )}

          {calculatedDose.notes && (
            <div className="notes-section">
              <h4>📝 Notes:</h4>
              <p>{calculatedDose.notes}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default DoseCalculator
