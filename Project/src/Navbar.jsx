import React from 'react'

function Navbar() {
    return (
        <>
            <div className='d-none navbar d-md-flex justify-content-between m-3'>
                <div className='m-1'>
                    <p>Logo ipsum</p>
                </div>
                <div className='d-flex gap-4 nav-menu'>
                    <div>Features</div>
                    <div>About Us</div>
                    <div>Pricing</div>
                    <div>Blog</div>
                    <div>Help Center</div>
                    <div>Request & Demo</div>
                </div>
                <div className='d-flex gap-3'>
                    <button className='button'>Login/Signup</button>
                    <button className='button'>Try for Free</button>
                </div>
            </div>
            <nav className="navbar navbar-dark  d-md-none">
                <div className="container-fluid">
                    <span className="navbar-brand">Logo ipsum</span>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#mobileMenu"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="mobileMenu">
                        <ul className="navbar-nav mt-2">
                            <li className="nav-item">Features</li>
                            <li className="nav-item">About Us</li>
                            <li className="nav-item">Pricing</li>
                            <li className="nav-item">Blog</li>
                            <li className="nav-item">Help Center</li>
                        </ul>
                    </div>
                </div>
            </nav>

        </>
    )
}

export default Navbar