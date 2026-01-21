import * as THREE from 'three'

export function getSphericalPosition({
  radius,
  categoryIndex,
  categoryCount,
  itemIndex,
  itemCount,
}) {
  /**
   * CATEGORY → longitude (theta)
   * PRODUCTS → latitude (phi)
   */

  // vertical bands (categories)
  const theta =
    (categoryIndex / categoryCount) * Math.PI * 2

  // top → bottom distribution (avoid poles)
  const phi =
    Math.PI * (0.1 + 0.8 * (itemIndex / (itemCount - 1)))

  const x =
    radius * Math.sin(phi) * Math.cos(theta)
  const y =
    radius * Math.cos(phi)
  const z =
    radius * Math.sin(phi) * Math.sin(theta)

  const position = new THREE.Vector3(x, y, z)

  // outward normal
  const normal = position.clone().normalize()

  return { position, normal }
}
