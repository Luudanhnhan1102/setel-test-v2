import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMinus, faPlus } from '@fortawesome/free-solid-svg-icons'

import './amount-button-styles.css'
import { IMenuItem } from '../../common/interface'

interface Props {
  quantity: number
  handleAddItem: () => void
  handleRemoveItem: () => void
}
const AmountButton = ({ quantity, handleAddItem, handleRemoveItem }: Props) => {
  return (
    <div className="amount_btn_container">
      {quantity && quantity !== 0 ? (
        <div className="btnAddRemove">
          <FontAwesomeIcon icon={faMinus} onClick={handleRemoveItem} />
          <span>
            <b>{quantity}</b>
          </span>
          <FontAwesomeIcon icon={faPlus} onClick={handleAddItem} />
        </div>
      ) : (
        <div onClick={handleAddItem} className="btnAdd">
          <span>ADD</span>
        </div>
      )}
    </div>
  )
}

export default AmountButton
