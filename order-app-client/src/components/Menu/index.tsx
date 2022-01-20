import React from 'react'

import MenuItem from './MenuItem'
import { IMenuItem } from '../common/interface'
import './styles.css'

interface Props {
  menuItems: IMenuItem[]
}

const Menu = ({ menuItems }: Props) => {
  return (
    <main>
      {menuItems.map((menuItem: IMenuItem) => (
        <MenuItem key={menuItem.id} menuItem={menuItem} />
      ))}
    </main>
  )
}

export default Menu
