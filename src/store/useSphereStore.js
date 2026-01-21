import { create } from 'zustand'

export const useSphereStore = create(set => ({
  rotationY: 0,
  enabled: true,
  autoRotate: true,

  setRotationY: value =>
    set(state =>
      state.enabled ? { rotationY: value } : {}
    ),

  // auto rotate tick (called from useFrame)
  autoRotateStep: speed =>
    set(state =>
      state.enabled && state.autoRotate
        ? { rotationY: state.rotationY + speed }
        : {}
    ),

  // when image clicked
  disableRotation: () =>
    set({
      enabled: false,
      autoRotate: false,
      rotationY: 0,
    }),

  // when back to main view
  enableRotation: () =>
    set({
      enabled: true,
      autoRotate: true,
    }),
}))
