import { useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Properties from './pages/Properties.jsx'
import PropertyDetail from './pages/PropertyDetail.jsx'
import Contact from './pages/Contact.jsx'

export default function App() {
  const [page, setPage] = useState('home')
  const [selectedPropertyId, setSelectedPropertyId] = useState(null)

  function navigate(nextPage) {
    setPage(nextPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function viewProperty(id) {
    setSelectedPropertyId(id)
    setPage('detail')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app">
      <Header page={page} onNavigate={navigate} />

      <main>
        {page === 'home' && <Home onNavigate={navigate} onViewProperty={viewProperty} />}
        {page === 'properties' && <Properties onViewProperty={viewProperty} />}
        {page === 'detail' && (
          <PropertyDetail propertyId={selectedPropertyId} onNavigate={navigate} />
        )}
        {page === 'contact' && <Contact />}
      </main>

      <Footer />
    </div>
  )
}
