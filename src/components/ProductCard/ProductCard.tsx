import Image from 'next/image';


const ProductCard = ({book}) => {

        return (
            <>
            {
                book.map((item, index) => {
                    return (
                        <div className="main__article-section" key = {index}>
                        <div className="main__section-carta">
                            {/* <Image
                                className="main__carta-img"
                                remotePatterns: [new URL(item.volumeInfo.imageLinks.smallThumbnail)]
                                key={index}
                                alt = "Изображение"
                                width = { 300}
                                height = { 400}
                            /> */}
                            <img className="main__carta-img" src={item.volumeInfo.imageLinks.smallThumbnail} alt=""/>
                        </div>
                        <div className="main__section-description">
                            <h3 className="main__description-h3">{item.volumeInfo.authors}</h3>
                            <h1 className="main__description-h1">{item.volumeInfo.title.length > 14 ? item.volumeInfo.title.substring(0, 14) + "..." : item.volumeInfo.title}</h1>
                            <div className="main__description-ratings">
                                {/* <img className="main__ratings-img" src="" alt=""/> */}
                                <span className="main__ratings-num">{item.volumeInfo.pageCount}</span>
                                <span className="main__ratings-review">review</span>
                            </div>
                            <div className="main__description-title">
                                <p>{item.volumeInfo.description.length > 70 ? item.volumeInfo.description.substring(0, 70) + "..." : item.volumeInfo.description}</p>
                            </div>
                            <div className="main__description-price">
                                <span className="main__price-currency">₽</span>
                                <span className="main__price-sum">{item.volumeInfo.pageCount}</span>
                            </div>
                            <button className="main__description-btn btn" type="button">buy now</button>
                        </div>
                        </div>
                    )
                })
            }
            </>
            
     );
}
 
export default ProductCard;