import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
          <nav className="navbar navbar-expand-lg bg-dark" data-bs-theme="dark">
              <div className="container-fluid">
                  <Link className="navbar-brand" to="#">Blood Bank Management</Link>
                  <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                      <span className="navbar-toggler-icon"></span>
                  </button>
                  <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                      <div className="navbar-nav">
                          <Link className="nav-link" to="/">Home</Link>
                          <Link className="nav-link" to="/add-donor">Add Blood Donor</Link>
                          {/* <Link className="nav-link" to="/view-donors">View Blood Donors</Link> */}
                      </div>
                  </div>
              </div>
          </nav>
    </div>
  )
}

export default NavBar