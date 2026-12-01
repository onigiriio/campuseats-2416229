// src/services/recent.js
import {
  doc,
  onSnapshot,
  setDoc,
  deleteDoc,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from '../firebase.js'

// Live listener for one user's recently viewed items: recent/{uid}
export function subscribeToRecentlyViewed(uid, onData, onError) {
  const ref = doc(db, 'recent', uid)
  return onSnapshot(
    ref,
    (snapshot) => {
      if (snapshot.exists()) {
        onData(snapshot.data().items ?? [])
      } else {
        onData([])
      }
    },
    onError,
  )
}

// Create or overwrite recent/{uid} with the latest 5 items
export function saveRecentlyViewed(uid, items) {
  return setDoc(doc(db, 'recent', uid), {
    items,
    updatedAt: serverTimestamp(),
  })
}

// Delete the user's recent/{uid} document when they clear history
export function clearRecentlyViewed(uid) {
  return deleteDoc(doc(db, 'recent', uid))
}