import { useSphereStore } from '../store/useSphereStore'
import { useCameraStore } from '../store/useCameraStore'

export default function SphereRotationBar() {
  const rotationY = useSphereStore(state => state.rotationY)
  const setRotationY = useSphereStore(state => state.setRotationY)

  const cameraMode = useCameraStore(state => state.mode)

  // 🔒 hide when not idle
  if (cameraMode !== 'idle') return null

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 24,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 260,
        zIndex: 10,
      }}
    >
      <input
        type="range"
        min={-Math.PI}
        max={Math.PI}
        step={0.001}
        value={rotationY}
        onChange={e =>
          setRotationY(Number(e.target.value))
        }
        style={{ width: '100%' }}
      />
    </div>
  )
}
