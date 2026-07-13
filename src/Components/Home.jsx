import React from 'react'
import NavBar from './NavBar'

const Home = () => {
  return (
    <div>
        <NavBar />
          <h1 className="text-center p-5">Welcome to Blood Bank Management</h1>
          <p className="text-center">Manage blood donors and their information efficiently.</p>
    </div>
  )
}

export default Home