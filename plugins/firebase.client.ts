import { initializeApp, getApps, type FirebaseApp } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'
import { getFirestore, type Firestore } from 'firebase/firestore'

export interface FirebaseServices {
  enabled: boolean
  app: FirebaseApp | null
  auth: Auth | null
  db: Firestore | null
}

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig().public

  const hasValidConfig = Boolean(
    config.firebaseApiKey &&
      config.firebaseProjectId &&
      config.firebaseAuthDomain &&
      !String(config.firebaseApiKey).includes('your_')
  )

  let services: FirebaseServices = {
    enabled: false,
    app: null,
    auth: null,
    db: null,
  }

  if (hasValidConfig) {
    try {
      const firebaseConfig = {
        apiKey: String(config.firebaseApiKey),
        authDomain: String(config.firebaseAuthDomain),
        projectId: String(config.firebaseProjectId),
        storageBucket: String(config.firebaseStorageBucket),
        messagingSenderId: String(config.firebaseMessagingSenderId),
        appId: String(config.firebaseAppId),
      }
      const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig)
      const auth = getAuth(app)
      const db = getFirestore(app)
      services = { enabled: true, app, auth, db }
    } catch (err) {
      console.warn('[Firebase] Başlatılamadı, yerel demo moduna geçildi:', err)
    }
  }

  return {
    provide: {
      firebase: services,
    },
  }
})
