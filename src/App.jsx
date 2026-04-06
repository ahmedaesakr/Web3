import React, { lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ParticleBackground from './components/ParticleBackground'

// ⚡ Bolt Performance Optimization:
// Implemented route-level code splitting using React.lazy and Suspense.
// This reduces the initial bundle size significantly by only loading the JavaScript
// required for the current route, improving initial load time and Time to Interactive (TTI).
const Home = lazy(() => import('./pages/Home'))
const Studio = lazy(() => import('./pages/Studio'))
const Work = lazy(() => import('./pages/Work'))
const Contact = lazy(() => import('./pages/Contact'))

function App() {
    const location = useLocation()

    return (
        <main className="bg-bg-deep text-white min-h-screen flex flex-col relative">
            <ParticleBackground />
            <Navbar />

            <div className="flex-grow pt-24">
                <AnimatePresence mode="wait">
                    <Suspense fallback={null} key={location.pathname}>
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
