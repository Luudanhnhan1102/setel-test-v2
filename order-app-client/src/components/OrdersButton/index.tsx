import React from 'react'
import { useNavigate } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faShoppingBag } from '@fortawesome/free-solid-svg-icons'

import './styles.css'

const OrdersButton = () => {
  const navigate = useNavigate()

  return (
    <div className="btnOrders" onClick={() => navigate('/orders')}>
      <FontAwesomeIcon icon={faShoppingBag} />
    </div>
  )
}

export default OrdersButton
