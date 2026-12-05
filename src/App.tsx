import { MotionConfig } from 'framer-motion'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import SkipLink from './components/layout/SkipLink'
import { MoodProvider } from './hooks/useMood'
import HomePage from './pages/home/HomePage'

/** App shell: global providers + layout around the page. */
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <MoodProvider>
        <SkipLink target="main" />
        <Navbar />
        <main id="main">
          <HomePage />
        </main>
        <Footer />
      </MoodProvider>
    </MotionConfig>
  )
}
