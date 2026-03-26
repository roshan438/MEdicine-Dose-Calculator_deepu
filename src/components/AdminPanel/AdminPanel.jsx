import React, { useState, useEffect } from 'react'
import { getMedicines, subscribeMedicines } from '../../services/firebaseService'
import MedicineForm from './MedicineForm'
import MedicineList from './MedicineList'
import './AdminPanel.css'

function AdminPanel() {
  const [medicines, setMedicines] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingMedicine, setEditingMedicine] = useState(null)

  useEffect(() => {
    setLoading(true)
    const unsubscribe = subscribeMedicines((updatedMedicines) => {
      setMedicines(updatedMedicines)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const handleMedicineAdded = () => {
    setShowForm(false)
    setEditingMedicine(null)
  }

  const handleEditMedicine = (medicine) => {
    setEditingMedicine(medicine)
    setShowForm(true)
  }

  const handleCancelEdit = () => {
    setEditingMedicine(null)
    setShowForm(false)
  }

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h2>Admin Panel - Manage Medicines</h2>
        <button className="add-medicine-btn" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add New Medicine'}
        </button>
      </div>

      {showForm && (
        <MedicineForm
          medicine={editingMedicine}
          onMedicineAdded={handleMedicineAdded}
          onCancel={handleCancelEdit}
        />
      )}

      {loading ? (
        <div className="loading">Loading medicines...</div>
      ) : (
        <MedicineList
          medicines={medicines}
          onEdit={handleEditMedicine}
        />
      )}
    </div>
  )
}

export default AdminPanel
