import { useEffect } from 'react'
import { TextureLoader } from 'three'
import { useLoaderStore } from '../store/useLoaderStore'

export default function TexturePreloader({ images }) {
  const { setTotal, increment } = useLoaderStore()

  useEffect(() => {
    setTotal(images.length)
    const loader = new TextureLoader()

    images.forEach(src => {
      loader.load(src, increment)
    })
  }, [])

  return null
}
