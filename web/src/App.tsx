import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import News from './pages/News/News'

function App() {
  

  return (
    <div className="flex min-h-screen flex-col">

    <News/>

      {/* <main className={`flex-1 `}>
        <Routes>
          <Route element={<PublicRoute />}>
            <Route path="/" element={<Landing />} />
          </Route>
          <Route element={<ProtectedRoute />}>
            <Route
              path="/home"
              element={
                <TripProvider>
                  <Home />
                </TripProvider>
              }
            />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer fixed={isLanding} /> */}
    </div>
  )
}

export default App
