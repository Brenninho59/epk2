import HeroSection from '@/src/components/HeroSection'
import CountdownTimer from '@/src/components/CountdownTimer'
import ArtistSection from '@/src/components/ArtistSection'
import FooterSection from '@/src/components/FooterSection'

export default function Home() {
  return (
    <main className="bg-mc-bg">
      <HeroSection />
      <CountdownTimer />
      <ArtistSection />
      <FooterSection />
    </main>
  )
}
