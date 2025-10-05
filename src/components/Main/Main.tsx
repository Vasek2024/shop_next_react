
// import Image from "next/image";
import Slider from "../slider/Slider";
import ProductCard from "../ProductCard/ProductCard"

const Main = ({book}) => {

    return ( 
        <>
        <main className="main">

            <Slider autoSlide = {true} />

            <aside className="main__aside">
                <nav  className="main__aside-nav">
                    <ul className="main__nav-ul">
                        <li className="main__nav-list"><a className="main__nav-link link activLink" href="#">Architecture</a></li>
                        <li className="main__nav-list"><a className="main__nav-link link" href="#">Art & Fashion</a></li>
                        <li className="main__nav-list"><a className="main__nav-link link" href="#">Biography</a></li>
                        <li className="main__nav-list"><a className="main__nav-link link" href="#">Business</a></li>
                        <li className="main__nav-list"><a className="main__nav-link link" href="#">Crafts & Hobbies</a></li>
                        <li className="main__nav-list"><a className="main__nav-link link" href="#">Drama</a></li>
                        <li className="main__nav-list"><a className="main__nav-link link" href="#">Fiction</a></li>
                        <li className="main__nav-list"><a className="main__nav-link link" href="#">Food & Drink</a></li>
                        <li className="main__nav-list"><a className="main__nav-link link" href="#">Health & Wellbeing</a></li>
                        <li className="main__nav-list"><a className="main__nav-link link" href="#">History & Politics</a></li>
                        <li className="main__nav-list"><a className="main__nav-link link" href="#">Humor</a></li>
                        <li className="main__nav-list"><a className="main__nav-link link" href="#">Poetry</a></li>
                        <li className="main__nav-list"><a className="main__nav-link link" href="#">Psychology</a></li>
                        <li className="main__nav-list"><a className="main__nav-link link" href="#">Science</a></li>
                        <li className="main__nav-list"><a className="main__nav-link link" href="#">Technology</a></li>
                        <li className="main__nav-list"><a className="main__nav-link link" href="#">Travel & Maps</a></li>
                    </ul>
                </nav>
            </aside>

            <article className="main__article">
                <ProductCard book = {book}/>
            </article>
        </main>
        <div className="article__btn">
            <button  className="article__btn-new btn" type="button">Load more</button>
        </div>
        </>
     );
}
 
export default Main;