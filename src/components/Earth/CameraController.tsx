import { useFrame, useThree } from '@react-three/fiber'
import { Vector3 } from 'three'
import { type Location } from '../../data/locations'

interface CameraControllerProps {
    targetLocation: Location | null
}

// Helper to convert lat/lng to 3D position on sphere of radius 1
function getPositionFromLatLng(lat: number, lng: number, radius: number = 2.5) {
    const phi = (90 - lat) * (Math.PI / 180)
    const theta = (lng + 180) * (Math.PI / 180)

    const x = -(radius * Math.sin(phi) * Math.cos(theta))
    const z = radius * Math.sin(phi) * Math.sin(theta)
    const y = radius * Math.cos(phi)

    return new Vector3(x, y, z)
}

export default function CameraController({ targetLocation }: CameraControllerProps) {
    const { camera } = useThree()

    useFrame((_state, delta) => {
        if (targetLocation) {
            // Calculate target position for the camera
            // We want the camera to be at a certain distance from the center, looking at the target
            // The target point on earth is at radius 1. Camera should be at radius ~2.5
            const targetPos = getPositionFromLatLng(targetLocation.lat, targetLocation.lng, 2.5)

            // Smoothly interpolate camera position
            camera.position.lerp(targetPos, 2 * delta)

            // Make camera look at the center of the earth (0,0,0)
            camera.lookAt(0, 0, 0)
        }
    })

    return null
}
