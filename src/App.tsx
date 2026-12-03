import { useState } from 'react'
import { Route, Routes, useNavigate } from 'react-router-dom'
import Header from './components/Header'
import SubmitCafeModal from './components/SubmitCafeModal'
import CafeDetail from './pages/CafeDetail'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

export default function App() {
  const [submitOpen, setSubmitOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <div className="min-h-screen">
      <Header onAddCafe={() => setSubmitOpen(true)} />
      <main className="mx-auto w-full max-w-6xl px-4 pb-24 sm:px-6">
        <Routes>
          <Route path="/" element={<Home onAddCafe={() => setSubmitOpen(true)} />} />
          <Route path="/cafe/:id" element={<CafeDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <SubmitCafeModal
        open={submitOpen}
        onClose={() => setSubmitOpen(false)}
        onCreated={(id) => {
          setSubmitOpen(false)
          navigate(`/cafe/${id}`)
        }}
      />
    </div>
  )
}
