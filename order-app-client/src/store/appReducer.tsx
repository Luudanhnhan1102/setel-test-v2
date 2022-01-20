import { combineReducers } from 'redux'
import { persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import cartReducer from './cart/reducer'

const persistConfig = {
  key: 'shopping-cart',
  storage,
}

const appReducer = combineReducers({
  cart: cartReducer,
})

export default persistReducer(persistConfig, appReducer)
