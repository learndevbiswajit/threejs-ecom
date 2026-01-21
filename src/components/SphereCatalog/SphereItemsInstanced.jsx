import { InstancedMesh, Object3D } from 'three'
import { useMemo, useEffect, useRef } from 'react'
import { useTexture } from '@react-three/drei'
import { getSphericalPosition } from '../../hooks/useSphericalGrid'

export default function SphereItemsInstanced({
  categories,
  radius = 6,
}) {
  const meshRef = useRef()
  const dummy = useMemo(() => new Object3D(), [])

  const images = categories.flatMap(c =>
    c.products.map(p => p.image)
  )

  const textures = useTexture(images)

  let index = 0

  useEffect(() => {
    categories.forEach((cat, cIndex) => {
      cat.products.forEach((_, iIndex) => {
        const { position, normal } = getSphericalPosition({
          radius,
          categoryIndex: cIndex,
          categoryCount: categories.length,
          itemIndex: iIndex,
          itemCount: cat.products.length,
        })

        dummy.position.copy(position)
        dummy.lookAt(normal.clone().multiplyScalar(10))
        dummy.updateMatrix()

        meshRef.current.setMatrixAt(index, dummy.matrix)
        index++
      })
    })

    meshRef.current.instanceMatrix.needsUpdate = true
  }, [categories])

  return (
    <instancedMesh
      ref={meshRef}
      args={[null, null, images.length]}
    >
      <planeGeometry args={[0.6, 0.6]} />
      <meshStandardMaterial />
    </instancedMesh>
  )
}
