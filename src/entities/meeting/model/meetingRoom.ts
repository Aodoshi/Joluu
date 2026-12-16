export type RoomParticipant = {
  name: string
  initials: string
  mic: boolean
  camera: boolean
  color: string
  active?: boolean
}

export type ChatMessage = {
  id: number
  author: string
  text: string
  time: string
  own?: boolean
}
