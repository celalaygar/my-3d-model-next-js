"use client"

import React, { useState } from "react"
import ModelViewer from "./ModelViewer"

export default function Main() {
    const [rotationX, setRotationX] = useState(0)
    const [rotationY, setRotationY] = useState(0.80)
    const [rotationZ, setRotationZ] = useState(0)
    const [zoom, setZoom] = useState(16)
    const [panX, setPanX] = useState(0)
    const [panY, setPanY] = useState(0.60)
    const [panZ, setPanZ] = useState(0)

    return (
        <div className="flex flex-col items-center justify-center min-h-screen gap-2 sm:p-20 bg-gray-400 text-white">
            <div className="flex flex-col items-center ">
                <div>

                    <div>
                        <strong>Rotation:</strong>  x: {rotationX.toFixed(2)}, y: {rotationY.toFixed(2)}, z: {rotationZ.toFixed(2)}
                    </div>
                </div>
                <div>
                    <strong>Zoom: {zoom}</strong>
                </div>
                <div>
                    <div>
                        <strong>Pan:</strong> x: {panX.toFixed(2)}, y: {panY.toFixed(2)}, z: {panZ.toFixed(2)}</div>
                </div>
                <div className="flex flex-wrap gap-2">
                    {/* X */}
                    <button onClick={() => setRotationX((r) => r + 0.1)} className="border px-2 py-1 rounded">x +</button>
                    <button onClick={() => setRotationX((r) => r - 0.1)} className="border px-2 py-1 rounded">x -</button>

                    {/* Y */}
                    <button onClick={() => setRotationY((r) => r + 0.1)} className="border px-2 py-1 rounded">y +</button>
                    <button onClick={() => setRotationY((r) => r - 0.1)} className="border px-2 py-1 rounded">y -</button>

                    {/* Z */}
                    <button onClick={() => setRotationZ((r) => r + 0.1)} className="border px-2 py-1 rounded">z +</button>
                    <button onClick={() => setRotationZ((r) => r - 0.1)} className="border px-2 py-1 rounded">z -</button>

                    {/* Zoom */}
                    <button onClick={() => setZoom((z) => Math.max(z - 2, 10))} className="border px-2 py-1 rounded">zoom in</button>
                    <button onClick={() => setZoom((z) => z + 2)} className="border px-2 py-1 rounded">zoom out</button>

                    {/* Pan */}
                    <button onClick={() => setPanX((p) => p + 0.2)} className="border px-2 py-1 rounded">panX +</button>
                    <button onClick={() => setPanX((p) => p - 0.2)} className="border px-2 py-1 rounded">panX -</button>
                    <button onClick={() => setPanY((p) => p + 0.2)} className="border px-2 py-1 rounded">panY +</button>
                    <button onClick={() => setPanY((p) => p - 0.2)} className="border px-2 py-1 rounded">panY -</button>
                    <button onClick={() => setPanZ((p) => p + 0.2)} className="border px-2 py-1 rounded">panZ +</button>
                    <button onClick={() => setPanZ((p) => p - 0.2)} className="border px-2 py-1 rounded">panZ -</button>
                </div>
            </div>

            <ModelViewer
                rotationX={rotationX}
                rotationY={rotationY}
                rotationZ={rotationZ}
                zoom={zoom}
                panTarget={[panX, panY, panZ]}
                panSpeed={5}
            />
        </div>
    )
}
