'use client';

import { useEffect, useRef } from 'react';

export default function AnimatedContactBg() {
     const canvasRef = useRef<HTMLCanvasElement | null>(null);

     useEffect(() => {
          const canvas = canvasRef.current;
          if (!canvas) return;

          const ctx = canvas.getContext('2d');
          if (!ctx) return;

          // Set canvas size
          const resizeCanvas = () => {
               canvas.width = canvas.offsetWidth;
               canvas.height = canvas.offsetHeight;
          };
          resizeCanvas();
          window.addEventListener('resize', resizeCanvas);

          // Store canvas dimensions for class constructors
          const getCanvasWidth = () => canvas.width;
          const getCanvasHeight = () => canvas.height;

          // Particle class for background particles with depth
          class BackgroundParticle {
               x: number;
               y: number;
               baseX: number;
               baseY: number;
               size: number;
               opacity: number;
               baseOpacity: number;
               twinkleSpeed: number;
               twinklePhase: number;
               depth: number;

               constructor() {
                    this.x = Math.random() * getCanvasWidth();
                    this.y = Math.random() * getCanvasHeight();
                    this.baseX = this.x;
                    this.baseY = this.y;
                    this.depth = Math.random();
                    this.size = Math.random() * 2 + 0.3;
                    this.baseOpacity = Math.random() * 0.4 + 0.15;
                    this.opacity = this.baseOpacity;
                    this.twinkleSpeed = Math.random() * 0.015 + 0.008;
                    this.twinklePhase = Math.random() * Math.PI * 2;
               }

               update(time: number, centerX: number, centerY: number) {
                    // Subtle drift based on depth
                    const driftX = Math.sin(time * 0.0003 + this.twinklePhase) * this.depth * 0.5;
                    const driftY = Math.cos(time * 0.0004 + this.twinklePhase * 0.7) * this.depth * 0.3;
                    
                    this.x = this.baseX + driftX;
                    this.y = this.baseY + driftY;
                    
                    // Natural twinkling
                    this.opacity = this.baseOpacity + Math.sin(time * this.twinkleSpeed + this.twinklePhase) * this.baseOpacity * 0.6;
               }

               draw(ctx: CanvasRenderingContext2D) {
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(130, 207, 255, ${this.opacity})`;
                    ctx.shadowBlur = this.size * 2;
                    ctx.shadowColor = `rgba(130, 207, 255, ${this.opacity * 0.5})`;
                    ctx.fill();
                    ctx.shadowBlur = 0;
               }
          }

          // Magnetic particle with realistic physics
          class MagneticParticle {
               x: number;
               y: number;
               vx: number;
               vy: number;
               size: number;
               mass: number;
               opacity: number;
               baseOpacity: number;
               hue: number;
               lifetime: number;
               maxLifetime: number;
               trail: { x: number; y: number; opacity: number }[];
               personality: 'eager' | 'normal' | 'resistant' | 'runaway'; // Different behaviors!

               constructor(centerX: number, centerY: number) {
                    // Spawn ONLY from left or right sides
                    const fromLeft = Math.random() > 0.5;
                    const spawnDistance = getCanvasWidth() * 0.6;
                    
                    if (fromLeft) {
                         this.x = centerX - spawnDistance;
                    } else {
                         this.x = centerX + spawnDistance;
                    }
                    
                    // Random y position in visible area
                    const canvasHeight = getCanvasHeight();
                    this.y = Math.random() * canvasHeight * 0.8 + canvasHeight * 0.1;
                    
                    // More random initial velocities - avoid patterns
                    const initialSpeed = Math.random() * 0.8 + 0.1;
                    const angle = Math.random() * Math.PI * 2;
                    this.vx = Math.cos(angle) * initialSpeed;
                    this.vy = Math.sin(angle) * initialSpeed;
                    
                    // Assign random personality - determines behavior!
                    const rand = Math.random();
                    if (rand < 0.3) {
                         this.personality = 'eager'; // Gets sucked in FAST
                    } else if (rand < 0.6) {
                         this.personality = 'normal'; // Normal behavior
                    } else if (rand < 0.85) {
                         this.personality = 'resistant'; // Resists a bit
                    } else {
                         this.personality = 'runaway'; // Tries to ESCAPE!
                    }
                    
                    // Much more varied sizes and masses for unpredictability
                    this.mass = Math.random() * 2.5 + 0.3;
                    this.size = this.mass * 7 + Math.random() * 6 + 2;
                    this.baseOpacity = Math.random() * 0.3 + 0.2;
                    this.opacity = this.baseOpacity;
                    
                    // Color varies by personality
                    if (this.personality === 'runaway') {
                         this.hue = 200 + Math.random() * 20; // Lighter cyan - trying to escape
                    } else if (this.personality === 'eager') {
                         this.hue = 180 + Math.random() * 20; // Deeper blue - eager to join
                    } else {
                         this.hue = 190 + Math.random() * 30; // Normal variation
                    }
                    
                    this.lifetime = 0;
                    this.maxLifetime = Math.random() * 10000 + 4000; // More varied lifetimes
                    this.trail = [];
               }

               update(time: number, centerX: number, centerY: number, delta: number, blackHoleIntensity: number, glowRadius: number) {
                    this.lifetime += delta;
                    
                    // Calculate magnetic force toward center
                    const dx = centerX - this.x;
                    const dy = centerY - this.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < 1) return true; // Absorbed
                    
                    // Add random jitter to avoid predictable patterns
                    const randomJitter = (Math.random() - 0.5) * 0.05;
                    
                    // Personality affects attraction strength!
                    let personalityMultiplier = 1.0;
                    let escapeForce = 0;
                    
                    switch(this.personality) {
                         case 'eager':
                              personalityMultiplier = 1.8; // Sucked in 80% faster!
                              break;
                         case 'normal':
                              personalityMultiplier = 1.0; // Normal speed
                              break;
                         case 'resistant':
                              personalityMultiplier = 0.6; // Resists, slower
                              break;
                         case 'runaway':
                              personalityMultiplier = 0.3; // Very weak pull
                              escapeForce = 0.4; // Tries to run away!
                              break;
                    }
                    
                    // BLACK HOLE MODE: MUCH STRONGER PULL! 🌀
                    let forceMagnitude;
                    if (blackHoleIntensity > 0 && distance < glowRadius * 1.5) {
                         // Inside the light = BLACK HOLE SUCKS EVERYTHING IN FAST!
                         forceMagnitude = (1 / this.mass) * (2500 / (distance + 20)) * (1.5 + blackHoleIntensity * 2) * personalityMultiplier;
                    } else {
                         // Normal magnetic force with personality
                         forceMagnitude = (1 / this.mass) * (1200 / (distance + 50)) * 0.8 * personalityMultiplier;
                    }
                    
                    let forceX = (dx / distance) * forceMagnitude;
                    let forceY = (dy / distance) * forceMagnitude;
                    
                    // RUNAWAY balls try to ESCAPE! 🏃‍♂️
                    if (this.personality === 'runaway' && distance < glowRadius * 2) {
                         // Push AWAY from center!
                         forceX -= (dx / distance) * escapeForce * (Math.random() * 0.5 + 0.5);
                         forceY -= (dy / distance) * escapeForce * (Math.random() * 0.5 + 0.5);
                    }
                    
                    // Apply force with acceleration + random variation
                    this.vx += (forceX + randomJitter) * 0.016;
                    this.vy += (forceY + randomJitter) * 0.016;
                    
                    // BLACK HOLE SPIN - ONLY WITHIN THE LIGHT! 🌀
                    if (blackHoleIntensity > 0 && distance < glowRadius * 1.5) {
                         // Strong spinning vortex inside the light
                         const spinStrength = blackHoleIntensity * (1 - distance / (glowRadius * 1.5));
                         const orbitalForce = 0.025 * spinStrength * (Math.random() * 0.4 + 0.8); // Random variation
                         
                         this.vx += -dy / distance * orbitalForce;
                         this.vy += dx / distance * orbitalForce;
                    } else if (blackHoleIntensity === 0) {
                         // Normal subtle orbital motion
                         const orbitalForce = 0.002 * (1 - this.mass / 2);
                         this.vx += -dy / distance * orbitalForce;
                         this.vy += dx / distance * orbitalForce;
                    }
                    
                    // Damping varies randomly to avoid looping patterns
                    const dampingFactor = 0.995 - Math.random() * 0.005;
                    this.vx *= dampingFactor;
                    this.vy *= dampingFactor;
                    
                    // Update position
                    this.x += this.vx;
                    this.y += this.vy;
                    
                    // NEVER let balls go to the top - keep them in lower half
                    const topLimit = centerY * 0.3; // Don't go above 30% of canvas height
                    if (this.y < topLimit) {
                         this.y = topLimit;
                         this.vy = Math.abs(this.vy) * 0.5; // Bounce down gently
                    }
                    
                    // Trail effect
                    this.trail.push({ x: this.x, y: this.y, opacity: this.opacity });
                    if (this.trail.length > 8) {
                         this.trail.shift();
                    }
                    
                    // Fade in at spawn, fade out when absorbed
                    if (distance < 120) {
                         this.opacity = this.baseOpacity * (distance / 120);
                    } else if (this.lifetime < 500) {
                         this.opacity = this.baseOpacity * (this.lifetime / 500);
                    } else {
                         this.opacity = this.baseOpacity;
                    }
                    
                    // Reset if absorbed or lifetime exceeded
                    return distance < 80 || this.lifetime > this.maxLifetime;
               }

               draw(ctx: CanvasRenderingContext2D, time: number) {
                    // Draw subtle trail
                    for (let i = 0; i < this.trail.length; i++) {
                         const t = this.trail[i];
                         const trailOpacity = (i / this.trail.length) * this.opacity * 0.3;
                         const trailSize = this.size * (0.4 + (i / this.trail.length) * 0.6);
                         
                         ctx.beginPath();
                         ctx.arc(t.x, t.y, trailSize * 0.5, 0, Math.PI * 2);
                         ctx.fillStyle = `hsla(${this.hue}, 70%, 65%, ${trailOpacity})`;
                         ctx.fill();
                    }
                    
                    // Gentle pulse
                    const pulse = 1 + Math.sin(time * 0.003 + this.x * 0.01) * 0.15;
                    const currentSize = this.size * pulse;
                    
                    // Outer glow
                    const outerGradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, currentSize * 2.5);
                    outerGradient.addColorStop(0, `hsla(${this.hue}, 85%, 70%, ${this.opacity * 0.7})`);
                    outerGradient.addColorStop(0.3, `hsla(${this.hue}, 80%, 65%, ${this.opacity * 0.4})`);
                    outerGradient.addColorStop(0.6, `hsla(${this.hue}, 75%, 55%, ${this.opacity * 0.15})`);
                    outerGradient.addColorStop(1, 'rgba(45, 168, 255, 0)');
                    
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, currentSize * 2.5, 0, Math.PI * 2);
                    ctx.fillStyle = outerGradient;
                    ctx.fill();
                    
                    // Core with brighter center
                    const coreGradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, currentSize);
                    coreGradient.addColorStop(0, `hsla(${this.hue}, 100%, 85%, ${this.opacity * 0.95})`);
                    coreGradient.addColorStop(0.5, `hsla(${this.hue}, 95%, 75%, ${this.opacity * 0.6})`);
                    coreGradient.addColorStop(1, `hsla(${this.hue}, 80%, 60%, 0)`);
                    
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, currentSize, 0, Math.PI * 2);
                    ctx.fillStyle = coreGradient;
                    ctx.fill();
               }
          }

          // Create ambient particles only in glow area
          const backgroundParticles: BackgroundParticle[] = [];
          const particleCount = 180;
          const centerX = canvas.width / 2;
          const centerY = canvas.height;
          
          // Only create particles within the glow radius
          for (let i = 0; i < particleCount; i++) {
               const particle = new BackgroundParticle();
               // Reposition to be within glow area
               const angle = Math.random() * Math.PI * 2;
               const distance = Math.random() * 350;
               particle.x = centerX + Math.cos(angle) * distance;
               particle.y = centerY + Math.sin(angle) * distance * 0.7; // Make it more circular/oval upward
               particle.baseX = particle.x;
               particle.baseY = particle.y;
               backgroundParticles.push(particle);
          }

          // Create magnetic particles with random spawning
          const magneticParticles: MagneticParticle[] = [];
          const minParticles = 15;
          const maxParticles = 800; // Reasonable max that performs well
          
          // Start with random initial particles
          const initialCount = Math.floor(Math.random() * 10) + 5;
          for (let i = 0; i < initialCount; i++) {
               setTimeout(() => {
                    magneticParticles.push(new MagneticParticle(canvas.width / 2, canvas.height));
               }, Math.random() * 3000); // Random delay up to 3 seconds
          }

          let animationFrameId: number;
          let lastTime = Date.now();
          
          // Gradual expansion state
          let energyLevel = 0; // Builds up as particles are absorbed
          let targetEnergy = 0;
          
          // Random spawn timing
          let nextSpawnTime = Date.now() + Math.random() * 2000 + 500;
          
          // MEGA BLAST timing - randomly happens between 15-45 seconds
          let nextMegaBlastTime = Date.now() + (Math.random() * 30000 + 15000);
          let megaBlastHappened = false;
          
          // BLACK HOLE MODE - randomly activates!
          let blackHoleMode = false;
          let blackHoleIntensity = 0;
          let nextBlackHoleTime = Date.now() + (Math.random() * 20000 + 10000);

          // Animation loop with delta time for smooth physics
          const animate = () => {
               const currentTime = Date.now();
               const deltaTime = currentTime - lastTime;
               lastTime = currentTime;
               
               const centerX = canvas.width / 2;
               const centerY = canvas.height;

               // Clear with exact page background color (black1: #07090e)
               ctx.fillStyle = '#07090e';
               ctx.fillRect(0, 0, canvas.width, canvas.height);

               // Smoothly lerp energy level towards target
               energyLevel += (targetEnergy - energyLevel) * 0.02;
               
               // Gradually decay energy over time
               targetEnergy *= 0.998;

               // Draw circular magnetic field glow at bottom center with gradual expansion
               const breathe = Math.sin(currentTime * 0.0008) * 0.1 + 1;
               const baseGlowRadius = 280;
               const expansionAmount = energyLevel * 80; // Slowly expands up to 80px
               const glowRadius = baseGlowRadius + expansionAmount;
               
               // Brightness increases gradually
               const brightnessBoost = energyLevel * 0.35;
               
               // Create more defined circular glow with explosion
               const mainGlow = ctx.createRadialGradient(
                    centerX, centerY, 0,
                    centerX, centerY, glowRadius * breathe
               );
               mainGlow.addColorStop(0, `rgba(45, 168, 255, ${(0.45 + brightnessBoost) * breathe})`);
               mainGlow.addColorStop(0.25, `rgba(45, 168, 255, ${(0.28 + brightnessBoost * 0.8) * breathe})`);
               mainGlow.addColorStop(0.5, `rgba(45, 168, 255, ${(0.15 + brightnessBoost * 0.5) * breathe})`);
               mainGlow.addColorStop(0.75, `rgba(45, 168, 255, ${(0.06 + brightnessBoost * 0.3) * breathe})`);
               mainGlow.addColorStop(1, 'rgba(7, 9, 14, 0)');

               ctx.beginPath();
               ctx.arc(centerX, centerY, glowRadius * breathe, 0, Math.PI * 2);
               ctx.fillStyle = mainGlow;
               ctx.fill();

               // Add softer outer glow for smooth transition to page background
               const outerGlow = ctx.createRadialGradient(
                    centerX, centerY, glowRadius * breathe * 0.8,
                    centerX, centerY, glowRadius * breathe * 1.5
               );
               outerGlow.addColorStop(0, `rgba(45, 168, 255, ${(0.08 + brightnessBoost * 0.4) * breathe})`);
               outerGlow.addColorStop(0.5, `rgba(45, 168, 255, ${(0.03 + brightnessBoost * 0.2) * breathe})`);
               outerGlow.addColorStop(1, 'rgba(7, 9, 14, 0)');

               ctx.beginPath();
               ctx.arc(centerX, centerY, glowRadius * breathe * 1.5, 0, Math.PI * 2);
               ctx.fillStyle = outerGlow;
               ctx.fill();
               
               // Energy ring removed per user request
               
               // BLACK HOLE VORTEX VISUAL 🌀
               if (blackHoleIntensity > 0) {
                    const vortexRings = 3;
                    for (let ring = 0; ring < vortexRings; ring++) {
                         const ringPhase = (currentTime * 0.001 + ring * 0.5) % 1;
                         const ringRadius = glowRadius * breathe * (0.5 + ringPhase * 1.5);
                         const ringOpacity = blackHoleIntensity * (1 - ringPhase) * 0.4;
                         
                         ctx.beginPath();
                         ctx.arc(centerX, centerY, ringRadius, 0, Math.PI * 2);
                         ctx.strokeStyle = `rgba(148, 221, 255, ${ringOpacity})`;
                         ctx.lineWidth = 3;
                         ctx.stroke();
                    }
               }

               // BLACK HOLE MODE ACTIVATION!! 🌀🕳️
               if (currentTime >= nextBlackHoleTime && !blackHoleMode) {
                    blackHoleMode = true;
                    console.log('🌀 BLACK HOLE ACTIVATED! SPINNING VORTEX! 🌀');
                    
                    // Ramp up black hole intensity
                    const rampUp = setInterval(() => {
                         blackHoleIntensity = Math.min(1, blackHoleIntensity + 0.1);
                         if (blackHoleIntensity >= 1) clearInterval(rampUp);
                    }, 100);
                    
                    // Black hole lasts 5-8 seconds
                    const duration = Math.random() * 3000 + 5000;
                    setTimeout(() => {
                         // Ramp down
                         const rampDown = setInterval(() => {
                              blackHoleIntensity = Math.max(0, blackHoleIntensity - 0.1);
                              if (blackHoleIntensity <= 0) {
                                   clearInterval(rampDown);
                                   blackHoleMode = false;
                                   // Next black hole in 15-30 seconds
                                   nextBlackHoleTime = currentTime + (Math.random() * 15000 + 15000);
                              }
                         }, 100);
                    }, duration);
               }

               // MEGA BLAST EVENT!! 💥💥💥
               if (!megaBlastHappened && currentTime >= nextMegaBlastTime) {
                    console.log('🔥 MEGA BLAST! 600 PARTICLES INCOMING! 🔥');
                    
                    // BLAST IN 600 PARTICLES AT ONCE!!
                    for (let blast = 0; blast < 600; blast++) {
                         magneticParticles.push(new MagneticParticle(centerX, centerY));
                    }
                    
                    console.log(`🎆 ${magneticParticles.length} particles active! 🎆`);
                    
                    megaBlastHappened = true;
                    
                    // Schedule next mega blast in 30-60 seconds
                    nextMegaBlastTime = currentTime + (Math.random() * 30000 + 30000);
                    setTimeout(() => { megaBlastHappened = false; }, 1000); // Reset flag after 1 second
               }
               
               // Randomly spawn new particles over time
               if (currentTime >= nextSpawnTime) {
                    // Random burst spawning - sometimes 1, sometimes 2-3 particles
                    const burstSize = Math.random() < 0.7 ? 1 : Math.floor(Math.random() * 3) + 1;
                    
                    for (let b = 0; b < burstSize; b++) {
                         if (magneticParticles.length < maxParticles * 15) { // Allow more during mega blast
                              magneticParticles.push(new MagneticParticle(centerX, centerY));
                         }
                    }
                    
                    // Next spawn at random interval (300ms to 2500ms)
                    nextSpawnTime = currentTime + Math.random() * 2200 + 300;
               }

               // Update and draw magnetic particles with physics
               for (let i = magneticParticles.length - 1; i >= 0; i--) {
                    const particle = magneticParticles[i];
                    const shouldReset = particle.update(currentTime, centerX, centerY, deltaTime, blackHoleIntensity, glowRadius);
                    
                    if (shouldReset) {
                         // Each absorption adds a small amount of energy
                         targetEnergy = Math.min(1.0, targetEnergy + 0.015);
                         
                         // Sometimes remove particle, sometimes respawn
                         // This creates unpredictable amounts
                         if (magneticParticles.length > minParticles && Math.random() < 0.3) {
                              // Remove particle (30% chance)
                              magneticParticles.splice(i, 1);
                         } else {
                              // Respawn particle from left or right
                              magneticParticles[i] = new MagneticParticle(centerX, centerY);
                         }
                    } else {
                         particle.draw(ctx, currentTime);
                    }
               }

               // Update and draw ambient background particles (only in glow area)
               backgroundParticles.forEach(particle => {
                    particle.update(currentTime, centerX, centerY);
                    
                    // Only draw if within glow radius
                    const dx = particle.x - centerX;
                    const dy = particle.y - centerY;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    
                    if (dist < glowRadius * breathe * 1.3) {
                         // Fade out particles near the edge
                         const fadeFactor = 1 - Math.max(0, (dist - glowRadius * breathe * 0.8) / (glowRadius * breathe * 0.5));
                         const originalOpacity = particle.opacity;
                         particle.opacity *= fadeFactor;
                         particle.draw(ctx);
                         particle.opacity = originalOpacity;
                    }
               });

               animationFrameId = requestAnimationFrame(animate);
          };

          animate();

          return () => {
               window.removeEventListener('resize', resizeCanvas);
               cancelAnimationFrame(animationFrameId);
          };
     }, []);

     return (
          <canvas
               ref={canvasRef}
               className="absolute inset-0 w-full h-full"
               style={{ width: '100%', height: '100%' }}
          />
     );
}