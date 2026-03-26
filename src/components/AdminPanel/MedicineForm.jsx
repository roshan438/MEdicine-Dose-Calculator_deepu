import React, { useState, useEffect } from 'react'
import { addMedicine, updateMedicine } from '../../services/firebaseService'
import './MedicineForm.css'

function MedicineForm({ medicine, onMedicineAdded, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    dosageStrengths: [{ strength: '', perAmount: '', unit: '', dosageAmount: '', dosageUnit: '' }],
    ageGroups: [{ minAge: '', maxAge: '', dosage: '', unit: '' }],
    frequency: '',
    maxDailyDose: '',
    maxDailyDoseUnit: '',
    warnings: '',
    notes: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (medicine) {
      setFormData(medicine)
    }
  }, [medicine])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleDosageStrengthChange = (index, field, value) => {
    const updated = [...formData.dosageStrengths]
    updated[index][field] = value
    setFormData(prev => ({
      ...prev,
      dosageStrengths: updated
    }))
  }

  const handleAgeGroupChange = (index, field, value) => {
    const updated = [...formData.ageGroups]
    updated[index][field] = value
    setFormData(prev => ({
      ...prev,
      ageGroups: updated
    }))
  }

  const addDosageStrength = () => {
    setFormData(prev => ({
      ...prev,
      dosageStrengths: [...prev.dosageStrengths, { strength: '', perAmount: '', unit: '', dosageAmount: '', dosageUnit: '' }]
    }))
  }

  const removeDosageStrength = (index) => {
    setFormData(prev => ({
      ...prev,
      dosageStrengths: prev.dosageStrengths.filter((_, i) => i !== index)
    }))
  }

  const addAgeGroup = () => {
    setFormData(prev => ({
      ...prev,
      ageGroups: [...prev.ageGroups, { minAge: '', maxAge: '', dosage: '', unit: '' }]
    }))
  }

  const removeAgeGroup = (index) => {
    setFormData(prev => ({
      ...prev,
      ageGroups: prev.ageGroups.filter((_, i) => i !== index)
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (medicine && medicine.id) {
        await updateMedicine(medicine.id, formData)
      } else {
        await addMedicine(formData)
      }
      setFormData({
        name: '',
        dosageStrengths: [{ strength: '', unit: '', dosageAmount: '', dosageUnit: '' }],
        ageGroups: [{ minAge: '', maxAge: '', dosage: '', unit: '' }],
        frequency: '',
        maxDailyDose: '',
        maxDailyDoseUnit: '',
        warnings: '',
        notes: ''
      })
      onMedicineAdded()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="medicine-form" onSubmit={handleSubmit}>
      <h3>{medicine ? 'Edit Medicine' : 'Add New Medicine'}</h3>
      
      {error && <div className="error-message">{error}</div>}

      <div className="form-group">
        <label>Medicine Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          required
          placeholder="e.g., Paracetamol"
        />
      </div>

      <div className="form-group">
        <label>Frequency (Important for daily dosages):</label>
        <input
          type="text"
          name="frequency"
          value={formData.frequency}
          onChange={handleInputChange}
          placeholder="e.g., Every 6 hours, Every 8 hours (Used to divide daily dose)"
        />
        <small className="note">Format: 'Every X hours' or 'Every X hrs' (e.g., Every 6 hours = 4 times daily)</small>
      </div>

      <div className="form-section">
        <h4>📋 Available Medicine Strengths</h4>
        <p className="section-help">Add the different strengths available. E.g., <strong>500mg tablets</strong>, <strong>125mg/5ml syrup</strong></p>
        <ul className="strength-examples">
          <li><strong>Tablets/Capsules:</strong> Strength: <code>500</code> | Unit: <code>mg</code> | Item: <code>tablets</code></li>
          <li><strong>Syrup/Solution:</strong> Strength: <code>125</code> | Per Amount: <code>5</code> | Unit: <code>mg</code> | Item: <code>ml</code> (shows as 125 mg/5ml)</li>
        </ul>
        {formData.dosageStrengths.map((dosage, index) => (
          <div key={index} className="subsection">
            <div className="sub-form-row">
              <div className="sub-form-group">
                <label>Strength Value (mg):</label>
                <input
                  type="text"
                  value={dosage.strength}
                  onChange={(e) => handleDosageStrengthChange(index, 'strength', e.target.value)}
                  placeholder="e.g., 500 or 125"
                />
              </div>
              <div className="sub-form-group">
                <label>Per Amount:</label>
                <input
                  type="text"
                  value={dosage.perAmount || ''}
                  onChange={(e) => handleDosageStrengthChange(index, 'perAmount', e.target.value)}
                  placeholder="e.g., 5 (for syrups like 125/5ml)"
                />
              </div>
              <div className="sub-form-group">
                <label>Unit:</label>
                <input
                  type="text"
                  value={dosage.unit}
                  onChange={(e) => handleDosageStrengthChange(index, 'unit', e.target.value)}
                  placeholder="e.g., mg"
                />
              </div>
              <div className="sub-form-group">
                <label>Item Type:</label>
                <input
                  type="text"
                  value={dosage.dosageUnit}
                  onChange={(e) => handleDosageStrengthChange(index, 'dosageUnit', e.target.value)}
                  placeholder="e.g., tablets, capsules, ml"
                />
              </div>
              <button
                type="button"
                className="remove-btn"
                onClick={() => removeDosageStrength(index)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
        <button type="button" className="add-row-btn" onClick={addDosageStrength}>
          + Add Dosage Strength
        </button>
      </div>

      <div className="form-section">
        <h4>⚖️ Weight-Based Dosage Formula (Primary)</h4>
        <p className="section-help">Set the mg per kg formula for automatic calculation.</p>
        <ul className="formula-examples">
          <li><strong>Per Dose:</strong> E.g., <code>15-20 mg/kg</code> → System calculates per-dose amount</li>
          <li><strong>Per Day:</strong> E.g., <code>50-75 mg/kg/day</code> → System divides by number of daily doses based on frequency</li>
        </ul>
        {formData.ageGroups.map((group, index) => (
          <div key={index} className="subsection">
            <div className="sub-form-row">
              <div className="sub-form-group">
                <label>Min Age (years):</label>
                <input
                  type="number"
                  value={group.minAge}
                  onChange={(e) => handleAgeGroupChange(index, 'minAge', e.target.value)}
                  placeholder="e.g., 0"
                />
              </div>
              <div className="sub-form-group">
                <label>Max Age (years):</label>
                <input
                  type="number"
                  value={group.maxAge}
                  onChange={(e) => handleAgeGroupChange(index, 'maxAge', e.target.value)}
                  placeholder="e.g., 18"
                />
              </div>
              <div className="sub-form-group">
                <label>Dosage (mg/kg):</label>
                <input
                  type="text"
                  value={group.dosage}
                  onChange={(e) => handleAgeGroupChange(index, 'dosage', e.target.value)}
                  placeholder="e.g., 15-20"
                />
              </div>
              <div className="sub-form-group">
                <label>Unit:</label>
                <select
                  value={group.unit}
                  onChange={(e) => handleAgeGroupChange(index, 'unit', e.target.value)}
                >
                  <option value="">Select unit</option>
                  <option value="mg/kg">mg per kg (per dose)</option>
                  <option value="mg/kg/day">mg per kg per day (daily total)</option>
                  <option value="mg/kg/dose">mg per kg per dose</option>
                </select>
              </div>
              <button
                type="button"
                className="remove-btn"
                onClick={() => removeAgeGroup(index)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
        <button type="button" className="add-row-btn" onClick={addAgeGroup}>
          + Add Age Group
        </button>
      </div>

      <div className="form-group">
        <label>Max Daily Dose:</label>
        <div className="input-row">
          <input
            type="text"
            name="maxDailyDose"
            value={formData.maxDailyDose}
            onChange={handleInputChange}
            placeholder="e.g., 3000"
          />
          <input
            type="text"
            name="maxDailyDoseUnit"
            value={formData.maxDailyDoseUnit}
            onChange={handleInputChange}
            placeholder="e.g., mg"
          />
        </div>
      </div>

      <div className="form-group">
        <label>Warnings:</label>
        <textarea
          name="warnings"
          value={formData.warnings}
          onChange={handleInputChange}
          placeholder="e.g., Not recommended for patients with kidney issues"
          rows="3"
        />
      </div>

      <div className="form-group">
        <label>Notes:</label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleInputChange}
          placeholder="Additional notes or instructions"
          rows="3"
        />
      </div>

      <div className="form-buttons">
        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Saving...' : medicine ? 'Update Medicine' : 'Add Medicine'}
        </button>
        <button type="button" onClick={onCancel} className="cancel-btn">
          Cancel
        </button>
      </div>
    </form>
  )
}

export default MedicineForm
