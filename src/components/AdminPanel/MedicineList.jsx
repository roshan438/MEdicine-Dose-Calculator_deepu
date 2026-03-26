import React from 'react'
import { deleteMedicine } from '../../services/firebaseService'
import './MedicineList.css'

function MedicineList({ medicines, onEdit }) {
  const handleDelete = async (medicineId) => {
    if (window.confirm('Are you sure you want to delete this medicine?')) {
      try {
        await deleteMedicine(medicineId)
      } catch (error) {
        alert('Error deleting medicine: ' + error.message)
      }
    }
  }

  if (medicines.length === 0) {
    return <div className="no-medicines">No medicines found. Add one to get started!</div>
  }

  return (
    <div className="medicine-list">
      <h3>Medicines Database</h3>
      <div className="medicines-grid">
        {medicines.map(medicine => (
          <div key={medicine.id} className="medicine-card">
            <div className="medicine-header">
              <h4>{medicine.name}</h4>
              {medicine.frequency && <span className="frequency-badge">{medicine.frequency}</span>}
            </div>

            {medicine.dosageStrengths && medicine.dosageStrengths.length > 0 && (
              <div className="medicine-section">
                <strong>Available Strengths:</strong>
                <ul>
                  {medicine.dosageStrengths.map((strength, idx) => (
                    <li key={idx}>
                      {strength.perAmount 
                        ? `${strength.strength} ${strength.unit}/${strength.perAmount}${strength.dosageUnit}` 
                        : `${strength.strength} ${strength.unit}`
                      }
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {medicine.ageGroups && medicine.ageGroups.length > 0 && (
              <div className="medicine-section">
                <strong>📊 Weight-Based Dosage:</strong>
                <ul>
                  {medicine.ageGroups.map((group, idx) => {
                    let label = ''
                    if (group.unit === 'mg/kg/day') {
                      label = '(Daily Total)'
                    } else if (group.unit === 'mg/kg/dose') {
                      label = '(Per Dose)'
                    } else if (group.unit === 'mg/kg') {
                      label = '(Per Dose)'
                    }
                    return (
                      <li key={idx}>
                        <strong>{group.dosage} {group.unit}</strong> {label} (Ages {group.minAge}-{group.maxAge} years)
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}

            {medicine.maxDailyDose && (
              <div className="medicine-section">
                <strong>Max Daily Dose:</strong> {medicine.maxDailyDose} {medicine.maxDailyDoseUnit}
              </div>
            )}

            {medicine.warnings && (
              <div className="medicine-section warning">
                <strong>⚠️ Warnings:</strong> {medicine.warnings}
              </div>
            )}

            {medicine.notes && (
              <div className="medicine-section">
                <strong>Notes:</strong> {medicine.notes}
              </div>
            )}

            <div className="medicine-actions">
              <button className="edit-btn" onClick={() => onEdit(medicine)}>
                Edit
              </button>
              <button className="delete-btn" onClick={() => handleDelete(medicine.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MedicineList
