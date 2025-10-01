"use client"

import React, { Suspense, useEffect, useRef } from "react"
import { Canvas, useThree } from "@react-three/fiber"
import { OrbitControls, useGLTF, Center } from "@react-three/drei"
import { Group } from "three"
import { useLoader } from "@react-three/fiber"
import * as THREE from "three"
import { GLTF } from 'three/examples/jsm/loaders/GLTFLoader'




const globalPath = "/models/684d60ec5ff6c5b89014c1d1.glb"

type ModelProps = {
    path: string
    rotationX: number
    rotationY: number
    rotationZ: number
}

function Model({ path, rotationX, rotationY, rotationZ }: ModelProps) {
    const ref = useRef<Group>(null!)
    const gltf = useGLTF(path)

    /*
useEffect(() => {

    console.log("gltf.scene")
    console.log(gltf.scene)

    const arm = gltf.scene.getObjectByName("LeftArm")
    if (arm) {
        console.log("arm")
        console.log(arm)
        //arm.rotation.x = Math.PI / 4 // kolu yukarı kaldır
    }

}, [])

    */

    useEffect(() => {
        console.log("gltf.scene")
        console.log(gltf.scene)
        /*
       const mouth = gltf.scene.getObjectByName("Wolf3D_Teeth") as THREE.Mesh

       if (mouth) {
           console.log("mouth")
           console.log(mouth)
           console.log("mouth.morphTargetDictionary")
           console.log(mouth.morphTargetDictionary)
           console.log("mouth.morphTargetInfluences")
           console.log(mouth.morphTargetInfluences)
       }
      
       if (mouth && mouth.morphTargetDictionary && mouth.morphTargetInfluences) {
           const index = mouth.morphTargetDictionary["mouthOpen"]
           if (index !== undefined) {
               mouth.morphTargetInfluences[index] = 1 // ağzı aç
           }
       }
       */

    }, [])



    useEffect(() => {
        if (ref.current) {
            ref.current.rotation.set(rotationX, rotationY, rotationZ)
        }
    }, [rotationX, rotationY, rotationZ])

    return <primitive object={gltf.scene} ref={ref} />
}
function BackgroundImage() {
    const texture = useLoader(THREE.TextureLoader, "/bg1.jpg")
    const { scene } = useThree()

    useEffect(() => {
        scene.background = texture
    }, [scene, texture])

    return null
}
function Controls({ zoom, panTarget, panSpeed }: { zoom: number; panTarget: [number, number, number]; panSpeed: number }) {
    const controlsRef = useRef<any>()
    const { camera } = useThree()

    useEffect(() => {
        camera.fov = zoom
        camera.updateProjectionMatrix()
    }, [zoom, camera])

    useEffect(() => {
        if (controlsRef.current) {
            controlsRef.current.target.set(...panTarget)
            controlsRef.current.update()
        }
    }, [panTarget])

    return (
        <OrbitControls
            ref={controlsRef}
            minAzimuthAngle={0.7}
            maxAzimuthAngle={0.7}
            maxPolarAngle={1.1}  // 180 derece döndürmeyi sınırla
            minPolarAngle={1.5}
            //panSpeed={panSpeed}         // Panlama hızını ayarlamak için
            enableZoom={false}
            enableDamping={false}
            enableRotate={false}
            enablePan={false}
        />
    )
}

export default function ModelViewer({
    rotationX,
    rotationY,
    rotationZ,
    zoom,
    panTarget,
    panSpeed
}: {
    rotationX: number
    rotationY: number
    rotationZ: number
    zoom: number
    panTarget: [number, number, number]
    panSpeed: number
}) {



    if (globalPath === null || globalPath === undefined) {
        return null;
    }




    return (
        <div
            style={{
                width: "600px",
                height: "400px",
                backgroundColor: "#1a1a1a",
                borderRadius: "12px",
                overflow: "hidden",
            }}
        >
            <Canvas
                gl={{
                    toneMapping: THREE.NoToneMapping
                }}
                style={{ width: "100%", height: "100%" }}
                camera={{
                    position: [2, 2, 2],  // Kameranın başlangıç pozisyonu
                    fov: zoom,  // Kamera açısı
                    near: 0.1,  // Yakın plane (ne kadar yakın objelerin görüneceği)
                    far: 2000,  // Uzak plane (ne kadar uzak objelerin görüneceği)
                }}
            >
                {/* Buraya ekle: */}
                <Suspense fallback={null}>
                    <BackgroundImage />
                </Suspense>
                {/* <color attach="background" args={["#1a1a1a"]} /> */}
                <ambientLight intensity={1.8} />
                <directionalLight position={[5, 5, 5]} intensity={1.8} />

                <Suspense fallback={null}>
                    <Center>
                        <Model
                            path={globalPath}
                            rotationX={rotationX}
                            rotationY={rotationY}
                            rotationZ={rotationZ}
                        />
                    </Center>
                </Suspense>

                <Controls zoom={zoom} panTarget={panTarget} panSpeed={panSpeed} />
            </Canvas>
        </div>
    )
}
