'use client'

import { Billboard, Html, TrackballControls } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { useMemo } from 'react';
import * as THREE from 'three';

const sphereRadius = 2
const count = 10

export function Dots() {
  const positions = useMemo(() => {
    const points = []

    points.push(new THREE.Vector3(0, 0, 1).multiplyScalar(sphereRadius))

    const remainingCount = count - 1
    const goldenRatio = (1 + Math.sqrt(5)) / 2
    const angleIncrement = Math.PI * 2 * goldenRatio

    for (let i = 0; i < remainingCount; i++) {
      const t = (i + 1) / count
      const inclination = Math.acos(1 - 2 * t)
      const azimuth = angleIncrement * i

      const x = Math.sin(inclination) * Math.cos(azimuth)
      const y = Math.sin(inclination) * Math.sin(azimuth)
      const z = Math.cos(inclination)

      points.push(new THREE.Vector3(x, y, z).multiplyScalar(sphereRadius))
    }

    return points
  }, [])

  return positions.map((position, index) => (
    <Billboard position={position} key={index} >
      <Html
        center
        distanceFactor={15}
      >
        <ShowHtmlStyle />
      </Html>
    </Billboard >
  ))
}

function ShowHtmlStyle() {

  return (
    <div
      style={{
        backgroundColor: 'white',
        borderRadius: "50%",
        width: '64px',
        height: '64px',
        userSelect: "none"
      }}
    />
  )
}


export function Test() {
  return (
    <div style={{ flex: 1 }}>
      <Canvas >
        <Dots />
        <TrackballControls
          noPan={true}
          noZoom={true}
          dynamicDampingFactor={0.1}
        />
      </Canvas>
    </div>
  )
}
