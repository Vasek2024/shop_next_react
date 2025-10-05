import React, { useState } from "react";

import Image from "next/image";
import Link from 'next/link'

const Layout = ({newBoock}) => {

    const [searchBoock, setSearchBoock]  = useState('')
    const [searchIcon, setSearchIcon]  = useState(false)
    const [registrationIcon, setRegistrationIcon]  = useState(false)

    const [email, setEmail]  = useState('')
    const [password, setPassword]  = useState('')
      
    return ( 
        <header className="header">
            <div className="header__logo">
            <Link href="/">
                <img className="header__logo-booksHop" src="/Bookshop.svg" alt="Интернет-магазина Bookshop"/>
            </Link>
            </div>
            <button className="header__nav-mobil">
                <img className="header__mobil-icon" src="/header-icon-nav.svg" alt="Разверни навигацию"/>
            </button>
            <nav className="header__nav">
                <ul className="header__nav-ul">
                    <li className="header__nav-list">
                        <Link className="header__nav-link link" href="/Books">books</Link>
                    </li>
                    <li className="header__nav-list">
                        <Link className="header__nav-link link" href="/Audiobooks">audiobooks</Link>
                    </li>
                    <li className="header__nav-list">
                        <Link className="header__nav-link link" href="/Stationery">Stationery & gifts</Link>
                    </li>
                    <li className="header__nav-list">
                        <Link className="header__nav-link link" href="/Blog">blog</Link>
                    </li>
                </ul>
            </nav>
            <div className="header__icon">
                <img className="header__icon-form" src="/user.svg" alt="user.svg"
                    onClick={() => setRegistrationIcon(true)}
                />

                <img className= {searchIcon === true ? "header__icon-search none" : "header__icon-search"}
                    onClick={() => setSearchIcon(true)}
                    src="/search.svg" alt=""
                />

                <div className= {searchIcon === true ? "header__search activeBlock" : "header__search"}>
                    <input className = "header__input-bocks"
                        value={searchBoock}
                        onChange={(e) => setSearchBoock(e.target.value)}
                        type="text"
                        placeholder="Поиск книг"
                    />
                    <button className= "header__choose-btn" onClick={() => newBoock(searchBoock)}>🔍</button>
                </div>
                
                <div className="header__icon-number">
                    <Link className="header__icon-link" href="/Basket">
                        <img className="header__icon-basket" src="/shop bag.svg" alt="shop.svg"/>
                    </Link>
                    <span className="header__icon-quantity none">4</span>
                </div>

            </div>
            <div className= {registrationIcon === true ? "header__form" : "header__form none"}>
                <h3 className="header__form-h">Log in</h3>
                <form className="header__form-form" action="user" method="post">
                    <label className="header__form-email">Email</label>
                    <input className="header__email-pole"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        name="username"
                        type="email"
                        placeholder="example.@mail.com"
                    />
                    <label className="header__form-password">Password</label>
                    <input className="header__password-pole"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        name="userage"
                        type="password"
                        placeholder="Password"
                    />
                    <Link className="header__form-link" href="/Profile"> 
                        <input className="header__form-btn"
                            // onClick={() => validate(email, password)}
                            type="submit"
                            value="LOG IN"
                        />
                    </Link>
                </form>
            </div>
        </header>
     );
}
 
export default Layout;