import {useContext} from 'react'
import CartContext from '../../context/CartContext'
import PaymentPopup from '../PaymentPopup'
import './index.css'

const CartSummary = () => {
  const {cartList} = useContext(CartContext)

  const totalAmount = cartList.reduce(
    (acc, each) => acc + each.price * each.quantity,
    0,
  )

  return (
    <div className="cart-summary">
      <h1 className="order-total">
        Order Total: Rs {totalAmount}
      </h1>
      <p className="total-items">
        {cartList.length} Items in cart
      </p>

      <PaymentPopup cartList={cartList} />
    </div>
  )
}

export default CartSummary

