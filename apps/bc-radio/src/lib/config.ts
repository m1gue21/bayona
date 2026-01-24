export const config = {
  apiUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
  streamUrl: process.env.NEXT_PUBLIC_STREAM_URL || 'http://localhost:8000/stream',
  metadataPollingInterval: 10000,
  statsPollingInterval: 30000,
}
