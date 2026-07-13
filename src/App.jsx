import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Components/Home'
import AddBloodDonor from './Components/AddBloodDonor'
// import ViewDonors from './Components/ViewDonors'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add-donor" element={<AddBloodDonor />} />
          {/* <Route path="/view-donors" element={<ViewDonors />} /> */}
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
