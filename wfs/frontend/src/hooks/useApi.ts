import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

interface UseApiResult<T> {
  data: T | null
  loading: boolean
  error: string | null
  refetch: () => void
}

export function useApi<T>(endpoint: string): UseApiResult<T> {
  const [data, setData]       = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState<string | null>(null)

  const fetch = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await axios.get<T>(`${BASE_URL}${endpoint}`)
      setData(res.data)
    } catch (e: unknown) {
      const msg = axios.isAxiosError(e)
        ? (e.response?.data?.error ?? e.message)
        : 'Unknown error'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }, [endpoint])

  useEffect(() => { fetch() }, [fetch])

  return { data, loading, error, refetch: fetch }
}

/** POST helper for AI questions */
export const askAI = async (question: string): Promise<string> => {
  const res = await axios.post(`${BASE_URL}/api/insights/ask`, { question })
  return res.data.answer as string
}
