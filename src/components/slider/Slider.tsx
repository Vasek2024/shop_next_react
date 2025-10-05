import React, { useState, useEffect } from "react";
import Link from "next/link";

import Image from 'next/image';

const Slider = ({autoSlide = false,
                autoSliderInterval = 5000,
              }) => {
    
  const images = [
    {
              id: 1,
              img: "/Vector.jpg",
            },
            {
              id: 2,
              img: "/Vector(1).jpg",
            },
            {
              id: 3,
              img: "/Vector(2).jpg",
            },
  ];

  const [slideIndex, setSlideIndex] = useState(1)

// Переход по точкам
  const moveDot = index => {
    setSlideIndex(index)
  }

//  Переход на новый слайд
const next = () => setSlideIndex((slideIndex) => (slideIndex === 3 ? 1 : slideIndex + 1))

// setInterval и clearInterval
 useEffect(() => {
  if (!autoSlide) return
  const slideInterval = setInterval(next, autoSliderInterval)
  return () => clearInterval(slideInterval)
}, []);




  return (
    <div className="main__slider">
      <section className="vystovka">
        <div className="result__slaider">
          {images.map((image, index) => (
            <div key={image.id} className={slideIndex === index +1 ? "slaide active-anim" : "slaide"}>
              <Image
                className="result__img"
                src={image.img}
                key={index}
                alt = "Изображение"
                width={1200}
                height={1}
              />
              {/* <img className="result__img" src={image.img} key={index}/> */}
            </div>
          ))}
        </div>
        
        <div className="result__books-one">
          <Link  href="/booksTop" className="result__one-span">
            <pre>
              Change <br></br>
              old book <br></br>
              on new <br></br>
              &#10230;
            </pre>
          </Link>
        </div>
        
        <div className="result__books-two">
          <Link  href="/booksNew" className="result__two-span">
            <pre>
              top <br></br>
              100 <br></br>
              books <br></br>
              2025 <br></br>
              &#10230;    
            </pre>
          </Link>
        </div>
                    
      </section>

      {/* Блок с кнопками */}
      <div className="container__dots">
        {Array.from({length: images.length}).map((item, index) => (
          <div
            onClick={() => moveDot(index + 1)}
            key={index}
            className={slideIndex === index + 1 ? "dot active" : "dot"}>
          </div>
        ))}
      </div>
      
    </div>
    
  );
};
export default Slider;