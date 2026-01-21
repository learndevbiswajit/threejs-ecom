import { useTexture } from '@react-three/drei'
import { useSphereLayout } from '../../hooks/useSphereLayout'

export default function ProductItem({
  image,
  radius,
  categoryIndex,
  categoryCount,
  itemIndex,
  itemCount,
}) {
  const texture = useTexture(image)

  const { position, lookAt } = useSphereLayout({
    radius,
    categoryIndex,
    categoryCount,
    itemIndex,
    itemCount,
  })

  return (
    <mesh position={position} lookAt={lookAt}>
      <planeGeometry args={[0.6, 0.6]} />
      <meshStandardMaterial
        map={texture}
        transparent
        toneMapped={false}
      />
    </mesh>
  )
}
