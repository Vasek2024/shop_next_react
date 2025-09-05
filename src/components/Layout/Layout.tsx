
import Image from "next/image";
import Link from 'next/link'

const Layout = () => {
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
                <Link href="/Profile">
                    <img className="header__icon-form" src="/user.svg" alt=""/>
                </Link>
                <img className="header__icon-search" src="/search.svg" alt=""/>
                
                <div className="header__icon-number">
                    <Link className="header__icon-link" href="/Basket">
                        <img className="header__icon-basket" src="/shop bag.svg" alt=""/>
                    </Link>
                    <span className="header__icon-quantity none">4</span>
                </div>
            </div>
            <div className="header__form none">
                <h3 className="header__form-h">Log in</h3>
                <form className="header__form-form" action="user" method="post">
                    <label className="header__form-email">Email</label>
                    <input className="header__email-pole" name="username" type="email" placeholder="example.@mail.com"/>
                    <label className="header__form-password">Password</label>
                    <input className="header__password-pole" name="userage" type="password" placeholder="Password"/>
                    <input className="header__form-btn" type="submit" value="LOG IN" />
                </form>
            </div>
        </header>
     );
}
 
export default Layout;