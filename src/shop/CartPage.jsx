import React, { useEffect, useState } from 'react'
import PageHeader from './../components/PageHeader';
import { Link } from 'react-router-dom';
import delImgUrl from "../assets/images/shop/del.png"

const CartPage = () => {
  const [cartItems, setcartItems] = useState([]);

  useEffect(() => {
    // FETCH CART ITEMS FROM LOCAL STORAGE
    const storedCartItems = JSON.parse(localStorage.getItem("cart")) || [];
    setcartItems(storedCartItems);
  }, [])

  // CALCULATE PRICES
  const calculateTotalPrice = (item) => {
    return item.price * item.quantity;
  }

  // HANDLE QUANTITY INCREASE
  const handleIncrease = (item) => {
    item.quantity += 1;
    setcartItems([...cartItems]);

    // UPDATE LOCAL STORAGE WITH NEW CART ITEMS
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }

  // HANDLE QUANTITY DECREASE
  const handleDecrease = (item) => {
    if (item.quantity > 1) {
      item.quantity -= 1;
      setcartItems([...cartItems]);

      // UPDATE LOCAL STORAGE WITH NEW CART ITEMS
      localStorage.setItem("cart", JSON.stringify(cartItems));
    }
  }

  // HANDLE ITEM REMOVE
  const handleRemoveItem = (item) => {
    const updatedCart = cartItems.filter((cartItem) => cartItem.id !== item.id)

    // UPDATE NEW CART
    setcartItems(updatedCart);
    updateLocalStorage(updatedCart);
  }

  const updateLocalStorage = (cart) => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }


  // CART SUBTOTAL
  const cartSubtotal = cartItems.reduce((total, item) => {
    return total + calculateTotalPrice(item);
  }, 0)

  // ORDER TOTAL
  const orderTotal = cartSubtotal;

  return (
    <div>
      <PageHeader title={"Shop Cart"} curPage={"Cart Page"} />

      <div className='shop-cart padding-tb'>
        <div className="container">
          <div className="section-wrapper">
            {/* Cart Top */}
            <div className='cart-top'>
              <table>
                <thead>
                  <tr>
                    <th className='cart-product'>Product</th>
                    <th className='cart-price'>Price</th>
                    <th className='cart-quantity'>Quantity</th>
                    <th className='cart-toprice'>Total</th>
                    <th className='cart-edit'>Edit</th>
                  </tr>
                </thead>

                {/* Table Body */}
                <tbody>
                  {
                    cartItems.map((item, indx) => (
                      <tr key={indx}>
                        <td className='product-item cart-product'>
                          <div className='p-thumb'>
                            <Link to="/shop"><img src={item.img} alt="" /></Link>
                          </div>

                          <div className='p-content'>
                            <Link to="/shop">{item.name}</Link>
                          </div>
                        </td>

                        <td className='cat-price'>${item.price}</td>

                        <td className='cat-quantity'>
                          <div className='cart-plus-minus'>
                            <div className='dec qtybutton' onClick={() => handleDecrease(item)}>-</div>
                            <input type="text" className='cart-plus-minus-box' name='qtybutton' value={item.quantity} />
                            <div className='inc qtybutton' onClick={() => handleIncrease(item)}>+</div>
                          </div>
                        </td>

                        <td className='cat-toprice'>${calculateTotalPrice(item)}</td>

                        <td className='cat-edit'>
                          <a href="#" onClick={() => handleRemoveItem(item)}>
                            <img src={delImgUrl} alt="" />
                          </a>
                        </td>

                      </tr>
                    ))
                  }
                </tbody>
              </table>

            </div>

            {/* Cart Top Ends */}
            {/* Cart Bottom */}
            <div className="cart-bottom">
              {/* Checkout Box */}
              <div className='cart-checkout-box'>
                <form className='coupon'>
                  <input className='cart-page-input-text' type="text" name='coupon' id='coupon' placeholder='Coupon Code....' />
                  <input type="submit" value="Apply Coupon" />
                </form>

                <form className='cart-checkout'>
                  <input type="submit" value="Update Cart" />
                  <div>CheckoutPage</div>
                </form>
              </div>
              {/* Checkout Box Ends */}

              {/* Shipping Box */}
              <div className="shiping-box">
                <div className="row">
                  <div className="col-md-6 col-12">
                    <div className="calculate-shiping">
                      <h3>Calculate Shiping</h3>
                      <div className="outline-select">
                        <select>
                          <option value="uk">United Kingdom (UK)</option>
                          <option value="us">United States (USA)</option>
                          <option value="bd">Bangladesh</option>
                          <option value="pak">Pakistan</option>
                          <option value="ind">India</option>
                          <option value="np">Nepal</option>
                        </select>
                        <span className='select-icon'>
                          <i className='icofont-rounded-down'></i>
                        </span>
                      </div>

                      <div className="outline-select shipping-select">
                        <select>
                          <option value="uk">New York</option>
                          <option value="us">London</option>
                          <option value="bd">Dhaka</option>
                          <option value="pak">Karachi</option>
                          <option value="ind">New Delhi</option>
                        </select>
                        <span className='select-icon'>
                          <i className='icofont-rounded-down'></i>
                        </span>
                      </div>
                      <input type="text" name='postalCode' id='postalCode' placeholder='"Postocode/ZIP *' className='cart-page-input-text' />
                      <button type='submit'>Update Address</button>
                    </div>
                  </div>


                  <div className="col-md-6 col-12">
                    <div className="cart-overview">
                      <h3>Cart Totals</h3>
                      <ul className="lab-ul">
                        <li>
                          <span className='pull-left'>Cart Subtotal</span>
                          <p className='pull-right'>${cartSubtotal}</p>
                        </li>
                        <li>
                          <span className='pull-left'>Shipping and Handling</span>
                          <p className='pull-right'>Free Shipping</p>
                        </li>
                        <li>
                          <span className='pull-left'>Order Total</span>
                          <p className='pull-right'>${orderTotal.toFixed(2)}</p>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartPage