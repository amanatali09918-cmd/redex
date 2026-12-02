import { configureStore } from '@reduxjs/toolkit'
import pasteReducer from './pasteSlice'

export const store = configureStore({ reducer: { paste: pasteReducer } })

// Persist pastes outside reducers so reducers stay pure
store.subscribe(() => {
  try {
    localStorage.setItem('pastes', JSON.stringify(store.getState().paste.pastes))
  } catch {
    /* storage full or blocked */
  }
})
