import { FaStar, FaShoppingBag } from "react-icons/fa";
function Card() {
    return (
        <>
            <div className="card">
                <img src="https://m.media-amazon.com/images/I/6125yAfsJKL._AC_UX575_.jpg" className="card-img" alt="shoe" />
                <div className="card-details">
                    <h3 className="card-title">Shoe</h3>
                    <div className="card-review"><FaStar className="rating-star" /><FaStar className="rating-star" /><FaStar className="rating-star" /><FaStar className="rating-star" />
                        <span className="total-reviews">4</span></div>
                </div>
                <section className="card-price">
                    <div className="price">
                        <del>$500</del> $200
                    </div>
                    <div className="bag">
                        < FaShoppingBag />
                    </div>
                </section>
            </div>

        </>
    )
}

export default Card;