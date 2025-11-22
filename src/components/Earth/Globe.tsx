import { useRef } from 'react'
import { useFrame, useLoader } from '@react-three/fiber'
import { TextureLoader } from 'three'
import { Sphere } from '@react-three/drei'
import * as THREE from 'three'
import earthDayMap from '../../assets/earth_day_map.jpg'
import earthCloudsMap from '../../assets/earth_clouds_map.jpg'

export default function Globe() {
    const [colorMap, cloudsMap] = useLoader(TextureLoader, [earthDayMap, earthCloudsMap])

    const earthRef = useRef<THREE.Mesh>(null!)
    const cloudsRef = useRef<THREE.Mesh>(null!)

    useFrame(({ clock }) => {
        const elapsedTime = clock.getElapsedTime()
        if (earthRef.current) {
            earthRef.current.rotation.y = elapsedTime / 6
        }
        if (cloudsRef.current) {
            cloudsRef.current.rotation.y = elapsedTime / 5
        }
    })

    return (
        <>
            {/* Earth Sphere */}
            <Sphere ref={earthRef} args={[1, 64, 64]}>
                <meshStandardMaterial
                    map={colorMap}
                    metalness={0.4}
                    roughness={0.7}
                />
            </Sphere>

            {/* Clouds Sphere */}
            <mesh ref={cloudsRef} scale={[1.005, 1.005, 1.005]}>
                <sphereGeometry args={[1, 64, 64]} />
                <meshStandardMaterial
                    map={cloudsMap}
                    transparent
                    opacity={0.8}
                    blending={THREE.AdditiveBlending}
                    side={THREE.DoubleSide}
                    depthWrite={false}
                />
            </mesh>

            {/* Atmosphere Glow (Simple) */}
            <mesh scale={[1.01, 1.01, 1.01]}>
                <sphereGeometry args={[1, 64, 64]} />
                <meshBasicMaterial
                    color="#4db2ff"
                    transparent
                    opacity={0.1}
                    side={THREE.BackSide}
                />
            </mesh>
        </>
    )
}
