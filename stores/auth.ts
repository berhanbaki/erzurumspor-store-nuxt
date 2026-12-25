import { defineStore } from 'pinia'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  where,
} from 'firebase/firestore'
import type { Address, UserProfile } from '~/types'

const DEMO_USER_KEY = 'erzstore_demo_user'
const DEMO_ADDRESSES_KEY = 'erzstore_demo_addresses'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<UserProfile | null>(null)
  const addresses = ref<Address[]>([])
  const initialized = ref(false)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const isAuthenticated = computed(() => user.value !== null)

  function getFirebase() {
    const nuxtApp = useNuxtApp()
    return nuxtApp.$firebase
  }

  async function initAuth(): Promise<void> {
    if (initialized.value || import.meta.server) return
    const fb = getFirebase()

    if (fb?.enabled && fb.auth && fb.db) {
      const auth = fb.auth
      const db = fb.db
      await new Promise<void>((resolve) => {
        const unsub = onAuthStateChanged(auth, async (fbUser) => {
          if (fbUser) {
            const userSnap = await getDoc(doc(db, 'users', fbUser.uid))
            if (userSnap.exists()) {
              const data = userSnap.data()
              user.value = {
                uid: fbUser.uid,
                email: fbUser.email ?? '',
                displayName: String(data.displayName || fbUser.displayName || 'Dadaş Üye'),
                phone: String(data.phone || ''),
                createdAt: String(data.createdAt || new Date().toISOString()),
              }
            } else {
              user.value = {
                uid: fbUser.uid,
                email: fbUser.email ?? '',
                displayName: fbUser.displayName ?? 'Dadaş Üye',
                phone: '',
                createdAt: new Date().toISOString(),
              }
            }
            await fetchAddresses()
          } else {
            user.value = null
            addresses.value = []
          }
          initialized.value = true
          unsub()
          resolve()
        })
      })
      return
    }

    // Yerel Demo Modu (Firebase .env anahtarları henüz girilmediyse)
    const rawUser = localStorage.getItem(DEMO_USER_KEY)
    if (rawUser) {
      try {
        user.value = JSON.parse(rawUser) as UserProfile
        await fetchAddresses()
      } catch {
        localStorage.removeItem(DEMO_USER_KEY)
      }
    }
    initialized.value = true
  }

  async function login(email: string, password: string): Promise<boolean> {
    loading.value = true
    error.value = null
    try {
      const fb = getFirebase()
      if (fb?.enabled && fb.auth && fb.db) {
        const cred = await signInWithEmailAndPassword(fb.auth, email, password)
        const snap = await getDoc(doc(fb.db, 'users', cred.user.uid))
        const data = snap.exists() ? snap.data() : {}
        user.value = {
          uid: cred.user.uid,
          email: cred.user.email ?? email,
          displayName: String(data.displayName || cred.user.displayName || 'Dadaş Üye'),
          phone: String(data.phone || ''),
          createdAt: String(data.createdAt || new Date().toISOString()),
        }
        await fetchAddresses()
        return true
      }

      // Demo login
      if (password.length < 6) {
        error.value = 'Şifre en az 6 karakter olmalıdır.'
        return false
      }
      const demoUser: UserProfile = {
        uid: 'demo-user-001',
        email,
        displayName: email === 'test@dadasstore.com' ? 'Ahmet Dadaş' : email.split('@')[0] || 'Dadaş Üye',
        phone: '0532 555 25 25',
        createdAt: new Date().toISOString(),
      }
      user.value = demoUser
      localStorage.setItem(DEMO_USER_KEY, JSON.stringify(demoUser))
      seedDemoAddressIfEmpty(demoUser.uid)
      await fetchAddresses()
      return true
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Giriş yapılamadı. Bilgilerinizi kontrol edin.'
      return false
    } finally {
      loading.value = false
    }
  }

  async function register(payload: { displayName: string; email: string; password: string; phone: string }): Promise<boolean> {
    loading.value = true
    error.value = null
    try {
      const fb = getFirebase()
      if (fb?.enabled && fb.auth && fb.db) {
        const cred = await createUserWithEmailAndPassword(fb.auth, payload.email, payload.password)
        await updateProfile(cred.user, { displayName: payload.displayName })
        const profile: UserProfile = {
          uid: cred.user.uid,
          email: payload.email,
          displayName: payload.displayName,
          phone: payload.phone,
          createdAt: new Date().toISOString(),
        }
        await setDoc(doc(fb.db, 'users', cred.user.uid), profile)
        user.value = profile
        await fetchAddresses()
        return true
      }

      const demoUser: UserProfile = {
        uid: `demo-${Date.now()}`,
        email: payload.email,
        displayName: payload.displayName,
        phone: payload.phone,
        createdAt: new Date().toISOString(),
      }
      user.value = demoUser
      localStorage.setItem(DEMO_USER_KEY, JSON.stringify(demoUser))
      seedDemoAddressIfEmpty(demoUser.uid)
      await fetchAddresses()
      return true
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Kayıt işlemi başarısız oldu.'
      return false
    } finally {
      loading.value = false
    }
  }

  async function resetPassword(email: string): Promise<boolean> {
    loading.value = true
    error.value = null
    try {
      const fb = getFirebase()
      if (fb?.enabled && fb.auth) {
        await sendPasswordResetEmail(fb.auth, email)
      }
      return true
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Şifre sıfırlama bağlantısı gönderilemedi.'
      return false
    } finally {
      loading.value = false
    }
  }

  async function updateUserProfile(updates: { displayName: string; phone: string }): Promise<boolean> {
    if (!user.value) return false
    const updated: UserProfile = {
      ...user.value,
      displayName: updates.displayName,
      phone: updates.phone,
    }
    const fb = getFirebase()
    if (fb?.enabled && fb.db) {
      await setDoc(doc(fb.db, 'users', user.value.uid), updated, { merge: true })
    } else if (import.meta.client) {
      localStorage.setItem(DEMO_USER_KEY, JSON.stringify(updated))
    }
    user.value = updated
    return true
  }

  async function logout(): Promise<void> {
    const fb = getFirebase()
    if (fb?.enabled && fb.auth) {
      await signOut(fb.auth)
    } else if (import.meta.client) {
      localStorage.removeItem(DEMO_USER_KEY)
    }
    user.value = null
    addresses.value = []
  }

  function seedDemoAddressIfEmpty(uid: string) {
    if (!import.meta.client) return
    const existing = localStorage.getItem(DEMO_ADDRESSES_KEY)
    if (!existing) {
      const sample: Address[] = [
        {
          id: 'addr-default-1',
          userId: uid,
          title: 'Ev Adresim',
          fullName: 'Ahmet Dadaş',
          phone: '0532 555 25 25',
          city: 'Erzurum',
          district: 'Yakutiye',
          fullAddress: 'Cumhuriyet Caddesi No:25 Daire:4',
          postalCode: '25100',
          isDefault: true,
        },
      ]
      localStorage.setItem(DEMO_ADDRESSES_KEY, JSON.stringify(sample))
    }
  }

  async function fetchAddresses(): Promise<void> {
    if (!user.value || import.meta.server) return
    const fb = getFirebase()
    if (fb?.enabled && fb.db) {
      const q = query(collection(fb.db, 'addresses'), where('userId', '==', user.value.uid))
      const snaps = await getDocs(q)
      addresses.value = snaps.docs.map((d) => ({ ...(d.data() as Omit<Address, 'id'>), id: d.id }))
      return
    }
    const raw = localStorage.getItem(DEMO_ADDRESSES_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Address[]
      addresses.value = parsed.filter((a) => a.userId === user.value?.uid)
    } else {
      addresses.value = []
    }
  }

  async function saveAddress(addr: Omit<Address, 'id' | 'userId'>, editId?: string): Promise<Address | null> {
    if (!user.value) return null
    const id = editId || `addr-${Date.now()}`
    const fullAddr: Address = {
      ...addr,
      id,
      userId: user.value.uid,
    }
    const fb = getFirebase()
    if (fb?.enabled && fb.db) {
      await setDoc(doc(fb.db, 'addresses', id), fullAddr)
      await fetchAddresses()
      return fullAddr
    }

    const list = [...addresses.value]
    if (fullAddr.isDefault) {
      list.forEach((a) => {
        a.isDefault = false
      })
    }
    const idx = list.findIndex((a) => a.id === id)
    if (idx >= 0) {
      list[idx] = fullAddr
    } else {
      list.push(fullAddr)
    }
    addresses.value = list
    if (import.meta.client) {
      localStorage.setItem(DEMO_ADDRESSES_KEY, JSON.stringify(list))
    }
    return fullAddr
  }

  async function deleteAddress(id: string): Promise<void> {
    const fb = getFirebase()
    if (fb?.enabled && fb.db) {
      await deleteDoc(doc(fb.db, 'addresses', id))
      await fetchAddresses()
      return
    }
    addresses.value = addresses.value.filter((a) => a.id !== id)
    if (import.meta.client) {
      localStorage.setItem(DEMO_ADDRESSES_KEY, JSON.stringify(addresses.value))
    }
  }

  return {
    user,
    addresses,
    initialized,
    loading,
    error,
    isAuthenticated,
    initAuth,
    login,
    register,
    resetPassword,
    updateUserProfile,
    logout,
    fetchAddresses,
    saveAddress,
    deleteAddress,
  }
})
