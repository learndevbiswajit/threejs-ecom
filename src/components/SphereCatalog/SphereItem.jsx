import { useTexture } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { getSphericalPosition } from '../../hooks/useSphericalGrid'
import { useCameraStore } from '../../store/useCameraStore'
import { useSphereStore } from '../../store/useSphereStore'

const WORLD_UP = new THREE.Vector3(0, 1, 0)

export default function SphereItem({
  image,
  radius,
  categoryIndex,
  categoryCount,
  itemIndex,
  itemCount,
  categoryImages,
}) {
  const texture = useTexture(image)
  const { camera } = useThree()

  const disableRotation = useSphereStore(
    state => state.disableRotation
  )

  // ---- sphere surface position ----
  const { position, normal } = getSphericalPosition({
    radius,
    categoryIndex,
    categoryCount,
    itemIndex,
    itemCount,
  })

  // ---- stable tangent frame (no random flip) ----
  let tangent = new THREE.Vector3().crossVectors(WORLD_UP, normal)
  if (tangent.lengthSq() < 0.0001) {
    tangent.crossVectors(new THREE.Vector3(1, 0, 0), normal)
  }
  tangent.normalize()

  const bitangent = new THREE.Vector3()
    .crossVectors(normal, tangent)
    .normalize()

  const rotationMatrix = new THREE.Matrix4().makeBasis(
    tangent,
    bitangent,
    normal
  )

  const quaternion = new THREE.Quaternion().setFromRotationMatrix(
    rotationMatrix
  )

  // ---- slightly inside sphere wall ----
  const wallPosition = position
    .clone()
    .addScaledVector(normal, -0.02)

  return (
    <mesh
      position={wallPosition}
      quaternion={quaternion}
      frustumCulled={false}
      onClick={() => {
        // 🔒 stop & reset sphere rotation
        disableRotation()

        // 🎯 focus camera on CLICKED image (correct index)
        useCameraStore.getState().focusOnLine({
          images: categoryImages,
          startIndex: itemIndex,
          cameraPos: camera.position.clone(),
          lookAt: position.clone(),
        })
      }}
    >
      <planeGeometry args={[0.8, 0.6]} />
      <meshStandardMaterial
        map={texture}
        transparent
        side={THREE.DoubleSide}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  )
}
