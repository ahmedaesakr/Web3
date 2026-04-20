import React, { Suspense, lazy } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ParticleBackground from './components/ParticleBackground'

// Code splitting for route components to reduce initial bundle size
const Home = lazy(() => import('./pages/Home'))
const Studio = lazy(() => import('./pages/Studio'))
const Work = lazy(() => import('./pages/Work'))
const Contact = lazy(() => import('./pages/Contact'))

// Fallback component while lazy-loaded routes are fetching
const PageLoader = () => (
    <div className="flex items-center justify-center min-h-[50vh]">
        <div className="loader">LOADING...</div>
    </div>
)

function App() {
    const location = useLocation()

    return (
        <main className="bg-bg-deep text-white min-h-screen flex flex-col relative">
            <ParticleBackground />
            <Navbar />

            <div className="flex-grow pt-24">
                <AnimatePresence mode="wait">
                    <Suspense key={location.pathname} fallback={<PageLoader />}>
                        <Routes location={location} key={location.pathname}>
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
