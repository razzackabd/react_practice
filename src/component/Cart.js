import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Button from "react-bootstrap/Button";

function Cart() {
  const cartData = JSON.parse(localStorage.getItem("cart"));
  const [cart, setCart] = useState(Array.isArray(cartData) ? cartData : []);

  const increase = (index) => {
    const data = [...cart];
    data[index].quantity += 1;
    setCart(data);
    localStorage.setItem("cart", JSON.stringify(data));
  };

  const decrease = (index) => {
    const data = [...cart];
    if (data[index].quantity > 1) data[index].quantity -= 1;
    setCart(data);
    localStorage.setItem("cart", JSON.stringify(data));
  };

  const removeItem = (index) => {
    const data = [...cart];
    data.splice(index, 1);
    setCart(data);
    localStorage.setItem("cart", JSON.stringify(data));
  };

  const purchase = () => {
    localStorage.removeItem("cart");
    setCart([]);
  };

  const grandTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <Header />

      <div className="container mt-4">
        {cart.length === 0 ? (
          <h3 className="text-center mt-5">Cart is Empty</h3>
        ) : (
          <>
            {cart.map((item, index) => (
              <div className="card p-3 mb-3" key={item.id}>
                <div className="row align-items-center">
                  <div className="col-md-3 text-center">
                    <img src={item.image} alt={item.product} className="img-fluid" style={{ maxHeight: "150px" }} />
                  </div>

                  <div className="col-md-9">
                    <h4>{item.product}</h4>
                    <p>{item.description}</p>
                    <h5>Price : ₹{item.price}</h5>

                    <div className="d-flex align-items-center gap-3 my-3">
                      <Button variant="danger" onClick={() => decrease(index)}>-</Button>
                      <span>{item.quantity}</span>
                      <Button variant="success" onClick={() => increase(index)}>+</Button>
                    </div>

                    <h5>Total : ₹{item.price * item.quantity}</h5>

                    <Button variant="danger" onClick={() => removeItem(index)}>Remove</Button>
                  </div>
                </div>
              </div>
            ))}

            <div className="text-end mt-4">
              <h3>Grand Total : ₹{grandTotal}</h3>
              <Button variant="primary" data-bs-toggle="modal" data-bs-target="#purchaseModal">Purchase</Button>
            </div>

            <div className="modal fade" id="purchaseModal" tabIndex="-1" aria-hidden="true">
              <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">Purchase Status</h5>
                    <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                  </div>

                  <div className="modal-body text-center">
                    <h3 className="text-success">Purchase Successful ✅</h3>
                  </div>

                  <div className="modal-footer">
                    <button className="btn btn-primary" data-bs-dismiss="modal" onClick={purchase}>OK</button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      <Footer />
    </>
  );
}

export default Cart;