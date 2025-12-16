import { createContext, useContext, useState, useEffect } from 'react'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut as firebaseSignOut,
  onAuthStateChanged
} from 'firebase/auth'
import { auth } from '../services/firebase'
import { authAPI } from '../services/api'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [token, setToken] = useState(localStorage.getItem('token') || null)

  useEffect(() => {
    // Listen for auth state changes
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          // Get Firebase ID token
          const idToken = await firebaseUser.getIdToken()
          
          // Get JWT token from backend
          const response = await authAPI.login(firebaseUser.email, idToken)
          
          if (response.data.token) {
            const jwtToken = response.data.token
            localStorage.setItem('token', jwtToken)
            setToken(jwtToken)
            setUser({
              ...firebaseUser,
              role: response.data.user?.role || 'user'
            })
          }
        } catch (error) {
          console.error('Error getting JWT token:', error)
        }
      } else {
        setUser(null)
        setToken(null)
        localStorage.removeItem('token')
      }
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  // Register with email and password
  const register = async (email, password, additionalData = {}) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      const firebaseUser = userCredential.user

      // Register user in backend
      await authAPI.register({
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        ...additionalData
      })

      return { success: true, user: firebaseUser }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  // Login with email and password
  const login = async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      const firebaseUser = userCredential.user

      // Get Firebase ID token
      const idToken = await firebaseUser.getIdToken()
      
      // Get JWT token from backend
      const response = await authAPI.login(email, idToken)

      if (response.data.token) {
        const jwtToken = response.data.token
        localStorage.setItem('token', jwtToken)
        setToken(jwtToken)
        setUser({
          ...firebaseUser,
          role: response.data.user?.role || 'user'
        })
        return { success: true, user: firebaseUser }
      } else {
        return { success: false, error: 'Failed to get token from server' }
      }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  // Login with Google
  const loginWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider()
      const userCredential = await signInWithPopup(auth, provider)
      const firebaseUser = userCredential.user

      // Get Firebase ID token
      const idToken = await firebaseUser.getIdToken()
      
      // Get JWT token from backend
      const response = await authAPI.login(firebaseUser.email, idToken)

      if (response.data.token) {
        const jwtToken = response.data.token
        localStorage.setItem('token', jwtToken)
        setToken(jwtToken)
        setUser({
          ...firebaseUser,
          role: response.data.user?.role || 'user'
        })
        return { success: true, user: firebaseUser }
      } else {
        return { success: false, error: 'Failed to get token from server' }
      }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  // Sign out
  const signOut = async () => {
    try {
      await firebaseSignOut(auth)
      localStorage.removeItem('token')
      setToken(null)
      setUser(null)
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const value = {
    user,
    token,
    loading,
    register,
    login,
    loginWithGoogle,
    signOut,
    isAdmin: user?.role === 'admin'
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

