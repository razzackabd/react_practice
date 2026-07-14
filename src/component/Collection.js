import React, { useEffect, useState } from "react";
import { Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

function Collection() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("userss")) || [];
    setProducts(data);
  }, []);

  const addCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const item = cart.find((x) => x.id === product.id);

    if (item) {
      item.quantity++;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    navigate("/cart");
  };

  return (
    <>
      <Header />

      <div className="container mt-4">
        <div className="row">
          {products.map((product) => (
            <div className="col-md-4 mb-3" key={product.id}>
              <Card>
                <Card.Img
                  src={product.image}
                  style={{ height: "200px" }}/>

                <Card.Body>
                  <Card.Title>{product.product}</Card.Title>
                  <Card.Text>{product.description}</Card.Text>
                  <h5>₹{product.price}</h5>

                  <Button
                    variant="success"onClick={() => addCart(product)} > Add to Cart</Button>
                </Card.Body>
              </Card>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Collection;