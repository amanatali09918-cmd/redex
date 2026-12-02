import { createSlice } from '@reduxjs/toolkit'

const load = () => {
  try {
    const data = JSON.parse(localStorage.getItem('pastes'))
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

export const pasteSlice = createSlice({
  name: 'paste',
  initialState: { pastes: load() },
  reducers: {
    addToPastes: (state, { payload }) => {
      state.pastes.unshift(payload)
    },
    updateToPastes: (state, { payload }) => {
      const i = state.pastes.findIndex((p) => p._id === payload._id)
      if (i >= 0) state.pastes[i] = payload
    },
    removeFromPastes: (state, { payload }) => {
      state.pastes = state.pastes.filter((p) => p._id !== payload)
    },
    resetAllPastes: (state) => {
      state.pastes = []
    },
  },
})

export const { addToPastes, updateToPastes, removeFromPastes, resetAllPastes } = pasteSlice.actions
export default pasteSlice.reducer
