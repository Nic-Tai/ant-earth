import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Vector3 } from 'three'
import { locations, type Location } from '../../data/locations'
import * as THREE from 'three'

interface MarkersProps {
    currentLocation: Location | null
}

function getPositionFromLatLng(lat: number, lng: number, radius: number = 1) {
    const phi = (90 - lat) * (Math.PI / 180)
    const theta = (lng + 180) * (Math.PI / 180)

    const x = -(radius * Math.sin(phi) * Math.cos(theta))
    const z = radius * Math.sin(phi) * Math.sin(theta)
    const y = radius * Math.cos(phi)

    return new Vector3(x, y, z)
}

function Miniature({ type }: { type: string }) {
    // Simple geometric representations
    if (type === 'paris') {
        return (
            <mesh position={[0, 0.05, 0]}>
                <coneGeometry args={[0.02, 0.1, 4]} />
                <meshStandardMaterial color="gold" />
            </mesh>
        )
    }
    if (type === 'ny') {
        return (
            <mesh position={[0, 0.05, 0]}>
                <boxGeometry args={[0.02, 0.1, 0.02]} />
                <meshStandardMaterial color="gray" />
            </mesh>
        )
    }
    if (type === 'tokyo') {
        return (
            <mesh position={[0, 0.05, 0]}>
                <torusGeometry args={[0.03, 0.005, 16, 100]} />
                <meshStandardMaterial color="red" />
            </mesh>
        )
    }
    // Default marker
    return (
        <mesh position={[0, 0.02, 0]}>
            <sphereGeometry args={[0.015, 16, 16]} />
            <meshStandardMaterial color="hotpink" />
        </mesh>
    )
}

export default function Markers({ currentLocation }: MarkersProps) {
    const groupRef = useRef<THREE.Group>(null!)

    // We want markers to rotate with the earth.
    // But wait, the Earth rotates in Globe.tsx.
    // If we put markers outside, they won't rotate with the earth texture unless we sync rotation.
    // Better: Put markers INSIDE the Globe component or pass the rotation ref?
    // Or, make the Earth container rotate, and put markers inside it.

    // Currently Globe.tsx rotates the mesh.
    // We should refactor Globe to be a container that rotates, and children (Earth + Markers) rotate with it.
    // OR: We just rotate the group of markers at the same speed.

    useFrame(({ clock }) => {
        const elapsedTime = clock.getElapsedTime()
        if (groupRef.current) {
            groupRef.current.rotation.y = elapsedTime / 6 // Sync with Globe rotation
        }
    })

    return (
        <group ref={groupRef}>
            {locations.map((loc) => {
                const pos = getPositionFromLatLng(loc.lat, loc.lng, 1.01)
                const isCurrent = currentLocation?.id === loc.id

                // Calculate rotation to align with surface normal
                const lookAtPos = new Vector3().copy(pos).multiplyScalar(2) // Look outwards

                return (
                    <group key={loc.id} position={pos} lookAt={() => lookAtPos}>
                        <mesh lookAt={() => new Vector3(0, 0, 0)}>
                            {/* This lookAt is tricky in declarative R3F without a ref for each. 
                    Actually, we can just use quaternion math or LookAt helper.
                    But simpler: The group is at 'pos'. We want it to point out.
                    The 'lookAt' prop on group might work if we pass the vector.
                */}
                        </mesh>
                        {/* Render miniature if current, else dot */}
                        {isCurrent ? <Miniature type={loc.id} /> : (
                            <mesh position={[0, 0.01, 0]}>
                                <sphereGeometry args={[0.01, 8, 8]} />
                                <meshBasicMaterial color="white" />
                            </mesh>
                        )}
                    </group>
                )
            })}
        </group>
    )
}
