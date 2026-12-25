import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, query, setDoc, where } from 'firebase/firestore'
import type { Order, Review } from '~/types'
import { useAuthStore } from '~/stores/auth'

const LOCAL_ORDERS_KEY = 'erzstore_orders_v1'
const LOCAL_REVIEWS_KEY = 'erzstore_reviews_v1'

const SEED_REVIEWS: Review[] = [
  {
    id: 'rev-seed-1',
    productId: 'prd-001',
    productName: '2026-2027 Efsane Çubuklu Maç Forması Kısa Kol',
    userId: 'seed-user-1',
    userName: 'Mehmet K.',
    rating: 5,
    comment: 'Kumaş kalitesi ve dikişleri çok başarılı, tam bedeninizi alabilirsiniz.',
    createdAt: '2026-11-10T14:20:00Z',
  },
  {
    id: 'rev-seed-2',
    productId: 'prd-001',
    productName: '2026-2027 Efsane Çubuklu Maç Forması Kısa Kol',
    userId: 'seed-user-2',
    userName: 'Selin Y.',
    rating: 4,
    comment: 'Kargo 2 günde elime ulaştı, renk tonu çok canlı.',
    createdAt: '2026-11-18T09:15:00Z',
  },
]

export function useOrders() {
  const authStore = useAuthStore()

  function getFirebase() {
    return useNuxtApp().$firebase
  }

  async function createOrder(orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt'>): Promise<Order> {
    const id = `ord-${Date.now()}`
    const orderNumber = `ERZ-${new Date().getFullYear()}-${String(Math.floor(100000 + Math.random() * 900000))}`
    const fullOrder: Order = {
      ...orderData,
      id,
      orderNumber,
      createdAt: new Date().toISOString(),
    }

    const fb = getFirebase()
    if (fb?.enabled && fb.db) {
      await setDoc(doc(fb.db, 'orders', id), fullOrder)
      return fullOrder
    }

    if (import.meta.client) {
      const existing = readLocalOrders()
      existing.unshift(fullOrder)
      localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(existing))
    }
    return fullOrder
  }

  function readLocalOrders(): Order[] {
    if (import.meta.server) return []
    const raw = localStorage.getItem(LOCAL_ORDERS_KEY)
    if (!raw) return []
    try {
      return JSON.parse(raw) as Order[]
    } catch {
      return []
    }
  }

  async function fetchMyOrders(): Promise<Order[]> {
    if (!authStore.user) return []
    const fb = getFirebase()
    if (fb?.enabled && fb.db) {
      const q = query(collection(fb.db, 'orders'), where('userId', '==', authStore.user.uid))
      const snaps = await getDocs(q)
      return snaps.docs
        .map((d) => ({ ...(d.data() as Omit<Order, 'id'>), id: d.id }))
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    }
    return readLocalOrders().filter((o) => o.userId === authStore.user?.uid)
  }

  async function fetchOrderById(id: string): Promise<Order | null> {
    const fb = getFirebase()
    if (fb?.enabled && fb.db) {
      const snap = await getDoc(doc(fb.db, 'orders', id))
      if (!snap.exists()) return null
      return { ...(snap.data() as Omit<Order, 'id'>), id: snap.id }
    }
    return readLocalOrders().find((o) => o.id === id || o.orderNumber === id) ?? null
  }

  function readLocalReviews(): Review[] {
    if (import.meta.server) return SEED_REVIEWS
    const raw = localStorage.getItem(LOCAL_REVIEWS_KEY)
    if (!raw) {
      localStorage.setItem(LOCAL_REVIEWS_KEY, JSON.stringify(SEED_REVIEWS))
      return SEED_REVIEWS
    }
    try {
      return JSON.parse(raw) as Review[]
    } catch {
      return SEED_REVIEWS
    }
  }

  async function fetchProductReviews(productId: string): Promise<Review[]> {
    const fb = getFirebase()
    if (fb?.enabled && fb.db) {
      const q = query(collection(fb.db, 'reviews'), where('productId', '==', productId))
      const snaps = await getDocs(q)
      return snaps.docs
        .map((d) => ({ ...(d.data() as Omit<Review, 'id'>), id: d.id }))
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    }
    return readLocalReviews().filter((r) => r.productId === productId)
  }

  async function fetchMyReviews(): Promise<Review[]> {
    if (!authStore.user) return []
    const fb = getFirebase()
    if (fb?.enabled && fb.db) {
      const q = query(collection(fb.db, 'reviews'), where('userId', '==', authStore.user.uid))
      const snaps = await getDocs(q)
      return snaps.docs.map((d) => ({ ...(d.data() as Omit<Review, 'id'>), id: d.id }))
    }
    return readLocalReviews().filter((r) => r.userId === authStore.user?.uid)
  }

  async function addReview(payload: {
    productId: string
    productName: string
    rating: number
    comment: string
  }): Promise<Review | null> {
    if (!authStore.user) return null
    const newRev: Omit<Review, 'id'> = {
      productId: payload.productId,
      productName: payload.productName,
      userId: authStore.user.uid,
      userName: authStore.user.displayName,
      rating: payload.rating,
      comment: payload.comment.trim(),
      createdAt: new Date().toISOString(),
    }

    const fb = getFirebase()
    if (fb?.enabled && fb.db) {
      const docRef = await addDoc(collection(fb.db, 'reviews'), newRev)
      return { ...newRev, id: docRef.id }
    }

    const created: Review = { ...newRev, id: `rev-${Date.now()}` }
    const list = readLocalReviews()
    list.unshift(created)
    if (import.meta.client) {
      localStorage.setItem(LOCAL_REVIEWS_KEY, JSON.stringify(list))
    }
    return created
  }

  async function deleteReview(reviewId: string): Promise<void> {
    const fb = getFirebase()
    if (fb?.enabled && fb.db) {
      await deleteDoc(doc(fb.db, 'reviews', reviewId))
      return
    }
    const list = readLocalReviews().filter((r) => r.id !== reviewId)
    if (import.meta.client) {
      localStorage.setItem(LOCAL_REVIEWS_KEY, JSON.stringify(list))
    }
  }

  return {
    createOrder,
    fetchMyOrders,
    fetchOrderById,
    fetchProductReviews,
    fetchMyReviews,
    addReview,
    deleteReview,
  }
}
