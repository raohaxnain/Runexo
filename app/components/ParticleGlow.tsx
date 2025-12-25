'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ParticleGlow() {
     const mountRef = useRef<HTMLDivElement | null>(null);

     useEffect(() => {
          let renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera;
          let particles: THREE.Points;
          const clock = new THREE.Clock();

          // === Scene setup ===
          scene = new THREE.Scene();
          camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 1000);
          camera.position.z = 200;

          renderer = new THREE.WebGLRenderer({ antialias: true });
          renderer.setSize(window.innerWidth, window.innerHeight);
          renderer.setClearColor(0x0a0c10);
          mountRef.current?.appendChild(renderer.domElement);

          // === Glow light sphere ===
          const glowGeometry = new THREE.SphereGeometry(40, 64, 64);
          const glowMaterial = new THREE.MeshBasicMaterial({
               color: 0x2da8ff,
               transparent: true,
               opacity: 0.25,
          });
          const glow = new THREE.Mesh(glowGeometry, glowMaterial);
          scene.add(glow);

          // === Particles ===
          const particleCount = 800;
          const positions = new Float32Array(particleCount * 3);

          for (let i = 0; i < particleCount; i++) {
               const r = 80 * Math.random();
               const theta = Math.random() * 2 * Math.PI;
               const phi = Math.acos(2 * Math.random() - 1);
               positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
               positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
               positions[i * 3 + 2] = r * Math.cos(phi);
          }

          const particleGeometry = new THREE.BufferGeometry();
          particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

          const particleMaterial = new THREE.PointsMaterial({
               color: 0x82cfff,
               size: 2.2,
               transparent: true,
               opacity: 0.8,
               blending: THREE.AdditiveBlending,
          });

          particles = new THREE.Points(particleGeometry, particleMaterial);
          scene.add(particles);

          // === Light ===
          const light = new THREE.PointLight(0x6bbcff, 2, 400);
          light.position.set(0, 0, 50);
          scene.add(light);

          // === Resize ===
          const onWindowResize = () => {
               camera.aspect = window.innerWidth / window.innerHeight;
               camera.updateProjectionMatrix();
               renderer.setSize(window.innerWidth, window.innerHeight);
          };
          window.addEventListener('resize', onWindowResize);

          // === Animation Loop ===
          const animate = () => {
               requestAnimationFrame(animate);

               const delta = clock.getDelta();
               const positions = (particles.geometry.attributes.position as THREE.BufferAttribute).array;

               for (let i = 0; i < positions.length; i += 3) {
                    const dir = (Math.random() - 0.5) * 0.05;
                    positions[i] += dir;
                    positions[i + 1] += dir;
                    positions[i + 2] += dir;
               }

               (particles.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;

               particles.rotation.y += delta * 0.05;
               renderer.render(scene, camera);
          };

          animate();

          return () => {
               window.removeEventListener('resize', onWindowResize);
               mountRef.current?.removeChild(renderer.domElement);
               renderer.dispose();
          };
     }, []);

     return <div ref={mountRef} style={{ width: '100%', height: '100vh', overflow: 'hidden' }} />;
}
