import React from 'react'
import { connect } from 'react-redux'
import { useNavigate } from 'react-router'
import { createStructuredSelector } from 'reselect'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faShoppingCart } from '@fortawesome/free-solid-svg-icons'

import { selectCartItemsCount } from '../../../store/cart/selector'
import './styles.css'

interface Props {
  cartCount: number
}
const CartButton = ({ cartCount }: Props) => {
  const navigate = useNavigate()

  return (
    <div className="btnCartCount" onClick={() => navigate('/cart')}>
      <div className="count">{cartCount >= 100 ? '99+' : cartCount}</div>
      <FontAwesomeIcon icon={faShoppingCart} />
    </div>
  )
}

const mapStateToProps = createStructuredSelector({
  cartCount: selectCartItemsCount,
})

export default connect(mapStateToProps)(CartButton)
