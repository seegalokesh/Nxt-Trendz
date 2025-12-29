import {useContext} from 'react'
import {BsPlusSquare, BsDashSquare} from 'react-icons/bs'
import {AiFillCloseCircle} from 'react-icons/ai'
import CartContext from '../../context/CartContext'
import './index.css'

const CartItem = ({cartItem}) => {
  const {id, title, brand, imageUrl, price, quantity} = cartItem
  const {
    incrementCartItemQuantity,
    decrementCartItemQuantity,
    removeCartItem,
  } = useContext(CartContext)

  const onIncrement = () => incrementCartItemQuantity(id)
  const onDecrement = () => decrementCartItemQuantity(id)
  const onRemove = () => removeCartItem(id)

  const totalPrice = price * quantity

  return (
    <li className="cart-item">
      <img src={imageUrl} alt={title} className="cart-item-img" />
      <div className="cart-item-details">
        <h1 className="cart-item-title">{title}</h1>
        <p className="cart-item-brand">by {brand}</p>
        <div className="quantity-controller">
          <button
            type="button"
            data-testid="minus"
            onClick={onDecrement}
            className="quantity-btn"
          >
            <BsDashSquare />
          </button>
          <p className="quantity">{quantity}</p>
          <button
            type="button"
            data-testid="plus"
            onClick={onIncrement}
            className="quantity-btn"
          >
            <BsPlusSquare />
          </button>
        </div>
        <p className="cart-item-price">Rs {totalPrice}/-</p>
      </div>
      <button
        type="button"
        data-testid="remove"
        onClick={onRemove}
        className="remove-btn"
      >
        <AiFillCloseCircle />
      </button>
    </li>
  )
}

export default CartItem
