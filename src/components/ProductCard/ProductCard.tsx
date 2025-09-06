
const ProductCard = ({data}) => {
    
    async function getStaticProps() {
        const res = await fetch('https://www.googleapis.com/books/v1/volumes?q=Science&key=AIzaSyCzhD-f6_4E5zbyaWjgn0RhaWv1qTVqfOY&maxResults=6')
    
        const receivedData = await res.json();
    
        return {
            props: {
                data: receivedData,
            }
        }
    }
    console.log(data)
        return (
            <div className="main__article-section">
            <div className="main__section-carta">
                <img className="main__carta-img" src="/cover(1).jpg" alt=""/>
            </div>
            <div className="main__section-description">
                <h3 className="main__description-h3">Kevin Kwan</h3>
                <h1 className="main__description-h1">Crazy rich asians</h1>
                <div className="main__description-ratings">
                    <img className="main__ratings-img" src="" alt=""/>
                    <span className="main__ratings-num">252</span>
                    <span className="main__ratings-review">review</span>
                </div>
                <div className="main__description-title">
                    <p>the outrageously funny debut novel about three super-rich, pedigreed Chinese families and the gossip...</p>
                </div>
                <div className="main__description-price">
                    <span className="main__price-currency">$</span>
                    <span className="main__price-sum">4.99</span>
                </div>
                <button className="main__description-btn btn" type="button">buy now</button>
            </div>
            </div>
     );

    // return (
    //         <div className="main__article-section">
    //         <div className="main__section-carta">
    //             <img className="main__carta-img" src="/cover(1).jpg" alt=""/>
    //         </div>
    //         <div className="main__section-description">
    //             <h3 className="main__description-h3">Kevin Kwan</h3>
    //             <h1 className="main__description-h1">Crazy rich asians</h1>
    //             <div className="main__description-ratings">
    //                 <img className="main__ratings-img" src="" alt=""/>
    //                 <span className="main__ratings-num">252</span>
    //                 <span className="main__ratings-review">review</span>
    //             </div>
    //             <div className="main__description-title">
    //                 <p>the outrageously funny debut novel about three super-rich, pedigreed Chinese families and the gossip...</p>
    //             </div>
    //             <div className="main__description-price">
    //                 <span className="main__price-currency">$</span>
    //                 <span className="main__price-sum">4.99</span>
    //             </div>
    //             <button className="main__description-btn btn" type="button">buy now</button>
    //         </div>
    //         </div>
    //  );
}
 
export default ProductCard;