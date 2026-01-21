import * as THREE from 'three'

export function useSphereLayout({
  radius,
  categoryIndex,
  categoryCount,
  itemIndex,
  itemCount,
}) {
  const theta =
    (categoryIndex / categoryCount) * Math.PI * 2

  const phi =
    (itemIndex / itemCount) * Math.PI

  const position = new THREE.Vector3(
    radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  )

  const lookAt = position.clone().normalize().multiplyScalar(-1)

  return { position, lookAt }
}
