import React from 'react'
import AddToCart from './AddToCart'
import { Link } from 'react-router-dom'
import logo from './assets/logo.png'
function Header() {
    return (
        <>
            <nav className="navbar navbar-dark navbar-expand-lg bg-dark sticky-top" >
                <div className="container-fluid">
                    <a className="navbar-brand" href="/"><img src={logo} className='logo' alt="logo" /></a>
                    <button className="navbar-toggler " type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon "></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className="nav-link active" to="/">
                                    HOME
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/products">
                                    PRODUCTS
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/categories">
                                    CATEGORY
                                </Link>
                            </li>
                        </ul>
                        <form className="d-flex" role="search">
                            <input className="search-box me-2" type="search" placeholder="Search" aria-label="Search" />
                            <button className="navbar-search-button" type="submit">Search</button>
                        </form>
                        <AddToCart />

                    </div>
                </div>
            </nav>
        </>
    )
}

export default Header