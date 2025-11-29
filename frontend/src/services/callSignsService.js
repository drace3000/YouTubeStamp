import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc,
  query,
  orderBy 
} from "firebase/firestore";
import { db } from "../firebase";

const COLLECTION_NAME = "CallSigns";

export const addCallSign = async (callSignData) => {
  try {
    const { CallSign, FirstName, LastName } = callSignData;
    
    if (!CallSign || !FirstName || !LastName) {
      throw new Error("CallSign, FirstName, and LastName are required fields");
    }

    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
      CallSign: CallSign.trim(),
      FirstName: FirstName.trim(),
      LastName: LastName.trim(),
      createdAt: new Date(),
      updatedAt: new Date()
    });
    
    return docRef.id;
  } catch (error) {
    console.error("Error adding CallSign document: ", error);
    
    // Provide more specific error messages
    if (error.code === 'permission-denied') {
      throw new Error('Permission denied. Please check Firestore security rules.');
    } else if (error.code === 'unavailable') {
      throw new Error('Firebase service is unavailable. Please check your connection.');
    } else if (error.message) {
      throw new Error(error.message);
    }
    
    throw error;
  }
};

export const getAllCallSigns = async () => {
  try {
    const q = query(collection(db, COLLECTION_NAME), orderBy("CallSign"));
    const querySnapshot = await getDocs(q);
    
    const callSigns = [];
    querySnapshot.forEach((doc) => {
      callSigns.push({
        id: doc.id,
        ...doc.data()
      });
    });
    
    return callSigns;
  } catch (error) {
    console.error("Error getting CallSign documents: ", error);
    
    // Provide more specific error messages
    if (error.code === 'permission-denied') {
      throw new Error('Permission denied. Please check Firestore security rules.');
    } else if (error.code === 'unavailable') {
      throw new Error('Firebase service is unavailable. Please check your connection.');
    } else if (error.code === 'failed-precondition') {
      throw new Error('Missing index. Please create the required Firestore index.');
    } else if (error.message) {
      throw new Error(error.message);
    }
    
    throw error;
  }
};

export const updateCallSign = async (documentId, updateData) => {
  try {
    const docRef = doc(db, COLLECTION_NAME, documentId);
    await updateDoc(docRef, {
      ...updateData,
      updatedAt: new Date()
    });
  } catch (error) {
    console.error("Error updating CallSign document: ", error);
    
    // Provide more specific error messages
    if (error.code === 'permission-denied') {
      throw new Error('Permission denied. Please check Firestore security rules.');
    } else if (error.code === 'not-found') {
      throw new Error('CallSign not found. It may have been deleted.');
    } else if (error.code === 'unavailable') {
      throw new Error('Firebase service is unavailable. Please check your connection.');
    } else if (error.message) {
      throw new Error(error.message);
    }
    
    throw error;
  }
};

export const deleteCallSign = async (documentId) => {
  try {
    await deleteDoc(doc(db, COLLECTION_NAME, documentId));
  } catch (error) {
    console.error("Error deleting CallSign document: ", error);
    
    // Provide more specific error messages
    if (error.code === 'permission-denied') {
      throw new Error('Permission denied. Please check Firestore security rules.');
    } else if (error.code === 'not-found') {
      throw new Error('CallSign not found. It may have been deleted.');
    } else if (error.code === 'unavailable') {
      throw new Error('Firebase service is unavailable. Please check your connection.');
    } else if (error.message) {
      throw new Error(error.message);
    }
    
    throw error;
  }
};

