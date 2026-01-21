import { create } from 'zustand'
import { useSphereStore } from './useSphereStore'

export const useCameraStore = create(set => ({
  mode: 'idle', // idle | transition | rail | back
  imagesInLine: [],
  startIndex: 0,
  startPos: null,
  startLook: null,

  focusOnLine: ({
    images,
    startIndex,
    cameraPos,
    lookAt,
  }) =>
    set({
      mode: 'transition',
      imagesInLine: images,
      startIndex,
      startPos: cameraPos,
      startLook: lookAt,
    }),

  enterRail: () =>
    set({
      mode: 'rail',
    }),

  // 🔑 smooth back trigger
  goBack: cameraPos =>
    set({
      mode: 'back',
      startPos: cameraPos,
    }),

  reset: () => {
    useSphereStore.getState().enableRotation()

    set({
      mode: 'idle',
      imagesInLine: [],
      startIndex: 0,
      startPos: null,
      startLook: null,
    })
  },
}))
