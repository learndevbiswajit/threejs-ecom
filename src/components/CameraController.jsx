import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { useCameraStore } from '../store/useCameraStore'

const MAIN_POS = new THREE.Vector3(0, 0, 14)
const MAIN_LOOK = new THREE.Vector3(0, 0, 0)

const OUTSIDE_OFFSET = 1.6
const INSIDE_OFFSET = 1.2

const CLICK_DURATION = 1.1
const BACK_DURATION = 1.0
const SCROLL_DELAY = 160
const PROGRESS_SMOOTH = 0.06
const TOUCH_THRESHOLD = 30 // px

export default function CameraController() {
  const { camera } = useThree()

  const {
    mode,
    imagesInLine,
    startIndex,
    startPos,
    startLook,
    viewMode,
    enterRail,
    reset,
  } = useCameraStore()

  const clock = useRef(0)
  const targetIndex = useRef(startIndex)
  const progress = useRef(startIndex)
  const lastScroll = useRef(0)

  const touchStartY = useRef(null)

  /* ---------------- DESKTOP WHEEL ---------------- */
  useEffect(() => {
    const onWheel = e => {
      if (mode !== 'rail') return
      if (!imagesInLine.length) return

      const now = performance.now()
      if (now - lastScroll.current < SCROLL_DELAY) return
      lastScroll.current = now

      targetIndex.current += e.deltaY > 0 ? 1 : -1
      targetIndex.current = THREE.MathUtils.clamp(
        targetIndex.current,
        0,
        imagesInLine.length - 1
      )
    }

    window.addEventListener('wheel', onWheel, { passive: true })
    return () => window.removeEventListener('wheel', onWheel)
  }, [mode, imagesInLine])

  /* ---------------- MOBILE TOUCH ---------------- */
  useEffect(() => {
    const onTouchStart = e => {
      if (mode !== 'rail') return
      touchStartY.current = e.touches[0].clientY
    }

    const onTouchMove = e => {
      if (mode !== 'rail') return
      if (touchStartY.current === null) return

      const deltaY =
        touchStartY.current - e.touches[0].clientY

      if (Math.abs(deltaY) < TOUCH_THRESHOLD) return

      targetIndex.current += deltaY > 0 ? 1 : -1
      targetIndex.current = THREE.MathUtils.clamp(
        targetIndex.current,
        0,
        imagesInLine.length - 1
      )

      touchStartY.current = null
    }

    const onTouchEnd = () => {
      touchStartY.current = null
    }

    window.addEventListener('touchstart', onTouchStart, {
      passive: true,
    })
    window.addEventListener('touchmove', onTouchMove, {
      passive: true,
    })
    window.addEventListener('touchend', onTouchEnd)

    return () => {
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onTouchEnd)
    }
  }, [mode, imagesInLine])

  useFrame((_, delta) => {
    /* ---------- CLICK TRANSITION ---------- */
    if (mode === 'transition' && imagesInLine.length) {
      clock.current += delta
      const t = Math.min(clock.current / CLICK_DURATION, 1)

      const ease =
        t < 0.5
          ? 4 * t * t * t
          : 1 - Math.pow(-2 * t + 2, 3) / 2

      const img = imagesInLine[startIndex]

      const offset =
        viewMode === 'outside'
          ? OUTSIDE_OFFSET
          : INSIDE_OFFSET

      const direction = viewMode === 'outside' ? 1 : -1

      const targetPos = img.position
        .clone()
        .addScaledVector(img.normal, direction * offset)

      camera.position.lerpVectors(startPos, targetPos, ease)
      camera.lookAt(
        startLook.clone().lerp(img.position, ease)
      )

      if (t === 1) {
        clock.current = 0
        targetIndex.current = startIndex
        progress.current = startIndex
        enterRail()
      }
      return
    }

    /* ---------- RAIL MODE ---------- */
    if (mode === 'rail' && imagesInLine.length) {
      progress.current +=
        (targetIndex.current - progress.current) *
        PROGRESS_SMOOTH

      const i0 = Math.floor(progress.current)
      const i1 = Math.min(i0 + 1, imagesInLine.length - 1)
      const t = progress.current - i0

      const a = imagesInLine[i0]
      const b = imagesInLine[i1]

      const pos = a.position.clone().lerp(b.position, t)
      const normal = a.normal.clone().lerp(b.normal, t).normalize()

      const offset =
        viewMode === 'outside'
          ? OUTSIDE_OFFSET
          : INSIDE_OFFSET

      const direction = viewMode === 'outside' ? 1 : -1

      camera.position.copy(
        pos.clone().addScaledVector(normal, direction * offset)
      )
      camera.lookAt(pos)
      return
    }

    /* ---------- BACK ---------- */
    if (mode === 'back') {
      clock.current += delta
      const t = Math.min(clock.current / BACK_DURATION, 1)

      const ease =
        t < 0.5
          ? 4 * t * t * t
          : 1 - Math.pow(-2 * t + 2, 3) / 2

      camera.position.lerpVectors(startPos, MAIN_POS, ease)
      camera.lookAt(MAIN_LOOK)

      if (t === 1) {
        clock.current = 0
        reset()
      }
      return
    }

    /* ---------- IDLE ---------- */
    camera.position.lerp(MAIN_POS, 0.1)
    camera.lookAt(MAIN_LOOK)
  })

  return null
}
