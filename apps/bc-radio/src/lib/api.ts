import { config } from './config'
import type { RadioMetadata, RadioStats, RadioStatus, PlaylistResponse, HealthResponse } from '@/types/api'

class RadioAPI {
  private baseUrl: string

  constructor() {
    this.baseUrl = config.apiUrl
  }

  async getHealth(): Promise<HealthResponse> {
    const response = await fetch(`${this.baseUrl}/health`)
    if (!response.ok) {
      throw new Error('Failed to fetch health')
    }
    return response.json()
  }

  async getMetadata(): Promise<RadioMetadata> {
    const response = await fetch(`${this.baseUrl}/api/metadata`)
    if (!response.ok) {
      throw new Error('Failed to fetch metadata')
    }
    return response.json()
  }

  async getStats(): Promise<RadioStats> {
    const response = await fetch(`${this.baseUrl}/api/stats`)
    if (!response.ok) {
      throw new Error('Failed to fetch stats')
    }
    return response.json()
  }

  async getStatus(): Promise<RadioStatus> {
    const response = await fetch(`${this.baseUrl}/api/status`)
    if (!response.ok) {
      throw new Error('Failed to fetch status')
    }
    return response.json()
  }

  async getPlaylist(): Promise<PlaylistResponse> {
    const response = await fetch(`${this.baseUrl}/api/playlist`)
    if (!response.ok) {
      throw new Error('Failed to fetch playlist')
    }
    return response.json()
  }

  async requestSong(uri: string): Promise<{ message: string; uri: string }> {
    const response = await fetch(`${this.baseUrl}/api/playlist/request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ uri }),
    })
    if (!response.ok) {
      throw new Error('Failed to request song')
    }
    return response.json()
  }

  async skipTrack(): Promise<{ message: string }> {
    const response = await fetch(`${this.baseUrl}/api/playlist/skip`, {
      method: 'POST',
    })
    if (!response.ok) {
      throw new Error('Failed to skip track')
    }
    return response.json()
  }
}

export const radioAPI = new RadioAPI()
