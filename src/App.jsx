import React, { Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ParticleBackground from './components/ParticleBackground'

// Route-level Code Splitting to reduce initial bundle size
const Home = React.lazy(() => import('./pages/Home'))
const Studio = React.lazy(() => import('./pages/Studio'))
const Work = React.lazy(() => import('./pages/Work'))
const Contact = React.lazy(() => import('./pages/Contact'))

function App() {
    const location = useLocation()

    return (
        <main className="bg-bg-deep text-white min-h-screen flex flex-col relative">
            <ParticleBackground />
            <Navbar />

            <div className="flex-grow pt-24">
                <AnimatePresence mode="wait">
                    <Suspense key={location.pathname} fallback={<div className="flex justify-center items-center h-full">Loading...</div>}>
                        <Routes location={location}>
                            <Route path="/" element={<Home />} />
                            <Route path="/studio" element={<Studio />} />
                            <Route path="/work" element={<Work />} />
                            <Route path="/contact" element={<Contact />} />
                        </Routes>
                    </Suspense>
                </AnimatePresence>
            </div>

            <Footer />
        </main>
    )
}

export default App
