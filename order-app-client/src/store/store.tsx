import { createStore, applyMiddleware, compose } from 'redux'
import { persistStore } from 'redux-persist'
import { configureStore } from '@reduxjs/toolkit'

import appReducer from './appReducer'

const composeEnhancers = compose

const store = configureStore({
  reducer: appReducer,
})

const persistor = persistStore(store)

export { store, persistor }
