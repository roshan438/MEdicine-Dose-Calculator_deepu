import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
  onSnapshot
} from 'firebase/firestore'
import { db } from './firebaseConfig'

// Medicine Collection Reference
const medicinesCollection = collection(db, 'medicines')

// Add a new medicine
export const addMedicine = async (medicineData) => {
  try {
    const docRef = await addDoc(medicinesCollection, {
      ...medicineData,
      createdAt: new Date(),
      updatedAt: new Date()
    })
    return docRef.id
  } catch (error) {
    console.error('Error adding medicine:', error)
    throw error
  }
}

// Get all medicines
export const getMedicines = async () => {
  try {
    const querySnapshot = await getDocs(medicinesCollection)
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
  } catch (error) {
    console.error('Error getting medicines:', error)
    throw error
  }
}

// Subscribe to real-time updates
export const subscribeMedicines = (callback) => {
  const unsubscribe = onSnapshot(medicinesCollection, (snapshot) => {
    const medicines = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
    callback(medicines)
  }, (error) => {
    console.error('Error listening to medicines:', error)
  })

  return unsubscribe
}

// Update medicine
export const updateMedicine = async (medicineId, medicineData) => {
  try {
    const docRef = doc(db, 'medicines', medicineId)
    await updateDoc(docRef, {
      ...medicineData,
      updatedAt: new Date()
    })
  } catch (error) {
    console.error('Error updating medicine:', error)
    throw error
  }
}

// Delete medicine
export const deleteMedicine = async (medicineId) => {
  try {
    await deleteDoc(doc(db, 'medicines', medicineId))
  } catch (error) {
    console.error('Error deleting medicine:', error)
    throw error
  }
}

// Get medicine by ID
export const getMedicineById = async (medicineId) => {
  try {
    const docRef = doc(db, 'medicines', medicineId)
    const docSnap = await getDocs(query(collection(db, 'medicines'), where('__name__', '==', medicineId)))
    if (docSnap.empty) {
      return null
    }
    return {
      id: docSnap.docs[0].id,
      ...docSnap.docs[0].data()
    }
  } catch (error) {
    console.error('Error getting medicine:', error)
    throw error
  }
}
