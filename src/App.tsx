import { BrowserRouter, Routes, Route } from 'react-router-dom'
import '@/lib/i18n'
import { Layout } from '@/components/Layout'
import { ScrollToTop } from '@/components/ScrollToTop'
import Home from '@/pages/Home'
import Culture from '@/pages/Culture'
import MapPage from '@/pages/MapPage'
import Visit from '@/pages/Visit'
import School from '@/pages/School'
import Guide from '@/pages/Guide'
import About from '@/pages/About'
import NotFound from '@/pages/NotFound'

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="culture" element={<Culture />} />
          <Route path="map" element={<MapPage />} />
          <Route path="visit" element={<Visit />} />
          <Route path="school" element={<School />} />
          <Route path="guide" element={<Guide />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
