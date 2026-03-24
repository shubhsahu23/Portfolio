import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const BlackHole = () => {
    const ring1 = useRef();
    const ring2 = useRef();

    useFrame((state) => {
        if (ring1.current) ring1.current.rotation.z = state.clock.getElapsedTime() * 0.15;
        if (ring2.current) ring2.current.rotation.z = state.clock.getElapsedTime() * -0.1;
    });

    return (
        <group position={[25, 15, -60]} rotation={[0.4, -0.3, 0]}>
            {/* Event Horizon */}
            <mesh>
                <sphereGeometry args={[5, 32, 32]} />
                <meshBasicMaterial color="#000000" />
            </mesh>
            
            {/* Glowing Photon Ring */}
            <mesh>
                <sphereGeometry args={[5.3, 32, 32]} />
                <meshBasicMaterial 
                    color="#8b5cf6" 
                    transparent 
                    opacity={0.3} 
                    blending={THREE.AdditiveBlending}
                    side={THREE.BackSide}
                />
            </mesh>

            {/* Inner Accretion Disk */}
            <mesh ref={ring1} rotation={[Math.PI / 2.1, 0, 0]}>
                <torusGeometry args={[8, 1.5, 16, 100]} />
                <meshBasicMaterial 
                    color="#8b5cf6" 
                    transparent 
                    opacity={0.15} 
                    blending={THREE.AdditiveBlending}
                />
            </mesh>
            
            {/* Outer Accretion Disk (Counter-rotating) */}
            <mesh ref={ring2} rotation={[Math.PI / 2.1, 0, 0]}>
                <torusGeometry args={[11, 2.5, 16, 100]} />
                <meshBasicMaterial 
                    color="#06b6d4" 
                    transparent 
                    opacity={0.05} 
                    blending={THREE.AdditiveBlending}
                />
            </mesh>
        </group>
    );
};

const HeroParticles = () => {
    const points = useRef();
    const materialRef = useRef();

    const count = 3000;

    const [positions, phases, speeds] = useMemo(() => {
        const pos = new Float32Array(count * 3);
        const ph = new Float32Array(count);
        const sp = new Float32Array(count);

        for (let i = 0; i < count; i++) {
            // Wide cubic distribution for deep space
            pos[i * 3] = (Math.random() - 0.5) * 120;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 120;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 120;

            ph[i] = Math.random() * Math.PI * 10;
            // Relaxing, slower twinkle speeds
            sp[i] = 0.1 + Math.random() * 0.8; 
        }

        return [pos, ph, sp];
    }, []);

    const shaderArgs = useMemo(() => ({
        uniforms: {
            time: { value: 0 }
        },
        vertexShader: `
            uniform float time;
            attribute float phase;
            attribute float speed;
            varying float vBrightness;

            void main() {
                // Sharper, brighter flashes
                vBrightness = 0.15 + pow(abs(sin(time * speed + phase)), 16.0) * 2.5;
                
                vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                // Increase base size of stars significantly
                gl_PointSize = (100.0 / -mvPosition.z) * vBrightness;
                gl_Position = projectionMatrix * mvPosition;
            }
        `,
        fragmentShader: `
            varying float vBrightness;

            void main() {
                // Calculate distance from center of point
                vec2 coord = gl_PointCoord - vec2(0.5);
                float dist = length(coord);
                
                if (dist > 0.5) {
                    discard;
                }
                
                // Intense bright white core fading into an icy blue edge
                vec3 coreColor = vec3(1.0, 1.0, 1.0);
                vec3 edgeColor = vec3(0.4, 0.6, 1.0);
                
                // Use power curve for a tighter glowing core
                vec3 finalColor = mix(coreColor, edgeColor, pow(dist * 2.0, 1.5));
                
                // Smooth gradient glowing circle calculation
                float alpha = pow((0.5 - dist) * 2.0, 1.2);
                
                gl_FragColor = vec4(finalColor * (vBrightness * 1.2), alpha);
            }
        `
    }), []);

    useFrame((state) => {
        if (!points.current || !materialRef.current) return;

        const time = state.clock.getElapsedTime();
        materialRef.current.uniforms.time.value = time;

        // Extremely slow drift rotation to simulate moving through space
        points.current.rotation.y = time * 0.01;
        points.current.rotation.x = time * 0.005;
    });

    return (
        <group>
            {/* The Starry Void */}
            <points ref={points} position={[0, 0, 0]}>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        count={positions.length / 3}
                        array={positions}
                        itemSize={3}
                    />
                    <bufferAttribute
                        attach="attributes-phase"
                        count={phases.length}
                        array={phases}
                        itemSize={1}
                    />
                    <bufferAttribute
                        attach="attributes-speed"
                        count={speeds.length}
                        array={speeds}
                        itemSize={1}
                    />
                </bufferGeometry>
                <shaderMaterial
                    ref={materialRef}
                    args={[shaderArgs]}
                    transparent
                    blending={THREE.AdditiveBlending}
                    depthWrite={false}
                />
            </points>

            {/* Subtly majestic black hole in the far background */}
            <BlackHole />
        </group>
    );
};

export default HeroParticles;

