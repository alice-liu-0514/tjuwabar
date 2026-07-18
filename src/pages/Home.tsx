import { useTranslation } from 'react-i18next'
import { rooms, exit } from '@/lib/content'
import { PrologueRoom } from '@/components/features/PrologueRoom'
import { RoomSection } from '@/components/features/RoomSection'
import type { SupportedLang } from '@/lib/i18n'

const [prologue, ...restRooms] = rooms

function scrollToRoom(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Home() {
  const { i18n } = useTranslation()
  const lang = (i18n.resolvedLanguage ?? 'zh') as SupportedLang

  return (
    <div>
      <PrologueRoom room={prologue} lang={lang} onEnter={() => scrollToRoom('room-1')} />
      {restRooms.map((room, i) => (
        <RoomSection key={room.id} room={room} lang={lang} reverse={i % 2 === 1} />
      ))}
      <RoomSection room={exit} lang={lang} reverse={restRooms.length % 2 === 1} />
    </div>
  )
}
