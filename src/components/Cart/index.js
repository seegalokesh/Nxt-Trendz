import {useContext} from 'react'
import {Link} from 'react-router-dom'
import CartContext from '../../context/CartContext'
import CartItem from '../CartItem'
import CartSummary from '../CartSummary'
import './index.css'

const Cart = () => {
  const {cartList, removeAllCartItems} = useContext(CartContext)

  const onClickRemoveAll = () => removeAllCartItems()

  const renderEmptyView = () => (
    <div className="empty-cart-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png"
        alt="cart empty"
        className="empty-cart-img"
      />
      <h1 className="empty-cart-heading">Your Cart Is Empty</h1>
      <Link to="/products">
        <button type="button" className="shop-now-btn">
          Shop Now
        </button>
      </Link>
    </div>
  )

  const renderCartView = () => (
    <div className="cart-filled-view">
      <h1 className="cart-heading">My Cart</h1>
      <p className="cart-items-count">{cartList.length} items in cart</p>
      <button
        type="button"
        className="remove-all-btn"
        onClick={onClickRemoveAll}
      >
        Remove all
      </button>
      <ul className="cart-list">
        {cartList.map(each => (
          <CartItem key={each.id} cartItem={each} />
        ))}
      </ul>
      <CartSummary />
    </div>
  )

  return (
    <div className="cart-container">
      {cartList.length === 0 ? renderEmptyView() : renderCartView()}
    </div>
  )
}

export default Cart
