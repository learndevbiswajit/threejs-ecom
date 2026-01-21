// useLoaderStore.js
import { create } from 'zustand'

export const useLoaderStore = create(set => ({
  loaded: 0,
  total: 0,
  setTotal: total => set({ total }),
  increment: () =>
    set(state => ({ loaded: state.loaded + 1 })),
}))
