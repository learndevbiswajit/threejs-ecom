import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { categories } from '../../data/categories.demo'
import SphereItem from './SphereItem'
import { getSphericalPosition } from '../../hooks/useSphericalGrid'
import { useSphereStore } from '../../store/useSphereStore'
import { useCameraStore } from '../../store/useCameraStore'

export default function SphereCatalog() {
  const radius = 7  
  const categoryCount = categories.length
  const groupRef = useRef()

  const { rotationY, enabled, autoRotate, autoRotateStep } =
    useSphereStore()
  const cameraMode = useCameraStore(state => state.mode)

  // 🔑 auto rotate only when idle
  
  // useFrame(() => {
  //   if (cameraMode === 'idle' && enabled && autoRotate) {
  //     autoRotateStep(0.0015)  
  //   }
  // })  

  // apply rotation
  useEffect(() => {
    if (!groupRef.current) return

    if (cameraMode === 'idle' && enabled) {
      groupRef.current.rotation.y = rotationY
    } else {
      groupRef.current.rotation.y = 0
    }
  }, [rotationY, enabled, cameraMode])

  return (
    <group ref={groupRef}>
      {categories.map((category, cIndex) => {
        const categoryImages = category.products.map((_, iIndex) => {
          const { position, normal } = getSphericalPosition({
            radius,
            categoryIndex: cIndex,
            categoryCount,
            itemIndex: iIndex,
            itemCount: category.products.length,
          })
          return { position, normal }
        })

        return category.products.map((product, iIndex) => (
          <SphereItem
            key={product.id}
            image={product.image}
            radius={radius}
            categoryIndex={cIndex}
            categoryCount={categoryCount}
            itemIndex={iIndex}
            itemCount={category.products.length}
            categoryImages={categoryImages}
          />
        ))
      })}
    </group>
  )
}
