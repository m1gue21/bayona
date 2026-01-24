export interface RadioMetadata {
  title: string
  artist: string
  album: string
  cover: string
  is_live: boolean
  updated_at: string
}

export interface RadioStats {
  listeners: number
  peak_listeners: number
  uptime_seconds: number
  stream_status: 'online' | 'offline'
  bitrate: number
  format: string
}

export interface RadioStatus {
  mode: 'autodj' | 'live'
  queue_length: number
}

export interface PlaylistTrack {
  id: number
  title: string
  artist: string
  album: string
  duration_seconds: number
  file_path: string
  play_count: number
  last_played_at: string
  created_at: string
}

export interface PlaylistResponse {
  tracks: PlaylistTrack[]
  count: number
}

export interface HealthResponse {
  status: string
  service: string
  uptime: number
}
