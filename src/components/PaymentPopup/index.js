import {useState} from 'react'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'
import './index.css'

const PaymentPopup = ({cartList}) => {
  const [isCodSelected, setIsCodSelected] = useState(false)
  const [isOrderPlaced, setIsOrderPlaced] = useState(false)

  const totalAmount = cartList.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  )

  return (
    <Popup
      modal
      trigger={
        <button type="button" className="checkout-btn">
          Checkout
        </button>
      }
    >
      {() => (
        <div>
          <h1>Payment Options</h1>

          <label>
            <input type="radio" disabled checked={false} />
            Net Banking
          </label>

          <label>
            <input
              type="radio"
              name="payment"
              checked={isCodSelected}
              onChange={() => setIsCodSelected(true)}
            />
            Cash on Delivery
          </label>

          <p>Total Amount: Rs {totalAmount}</p>
          <p>Number of Items: {cartList.length}</p>

          <button
            type="button"
            disabled={!isCodSelected}
            onClick={() => setIsOrderPlaced(true)}
          >
            Confirm Order
          </button>

          {isOrderPlaced && (
            <p>Your order has been placed successfully</p>
          )}
        </div>
      )}
    </Popup>
  )
}

export default PaymentPopup
