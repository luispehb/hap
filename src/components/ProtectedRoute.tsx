import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { LoadingScreen } from './LoadingScreen'

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, profile, loading, error, retryAuth } = useAuth()
  const location = useLocation()

  if (loading && profile) return <>{children}</>
  if (loading) return <LoadingScreen message={error ?? 'Taking longer than usual...'} onRetry={retryAuth} />
  if (!user) return <Navigate to="/" replace state={{ from: location.pathname + location.search }} />
  if (user && !profile) return <LoadingScreen message={error ?? 'Loading your profile...'} onRetry={retryAuth} />

  return <>{children}</>
}
