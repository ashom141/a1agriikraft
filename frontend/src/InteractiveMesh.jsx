import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function InteractiveMesh() {
  const mountRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const w = window.innerWidth;
    const h = window.innerHeight;

    const config = { sphereParticleCount: 2000, starfieldCount: 2000, sphereColor: '#dfb73c', ringColor: '#00f3ff' };

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 1000);
    camera.position.z = 45;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const sphereGeo = new THREE.BufferGeometry();
    const spherePositions = new Float32Array(config.sphereParticleCount * 3);

    for (let i = 0; i < config.sphereParticleCount; i++) {
      const phi = Math.acos(-1 + (2 * i) / config.sphereParticleCount);
      const theta = Math.sqrt(config.sphereParticleCount * Math.PI) * phi;
      spherePositions[i * 3] = 10 * Math.sin(phi) * Math.cos(theta);
      spherePositions[i * 3 + 1] = 10 * Math.sin(phi) * Math.sin(theta);
      spherePositions[i * 3 + 2] = 10 * Math.cos(phi);
    }
    sphereGeo.setAttribute('position', new THREE.BufferAttribute(spherePositions, 3));

    const coreCanvas = document.createElement('canvas');
    coreCanvas.width = 32; coreCanvas.height = 32;
    const coreCtx = coreCanvas.getContext('2d');
    const coreGrad = coreCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
    coreGrad.addColorStop(0, 'rgba(255,255,255,1)');
    coreGrad.addColorStop(0.2, 'rgba(223,183,60,0.95)');
    coreGrad.addColorStop(1, 'rgba(0,0,0,0)');
    coreCtx.fillStyle = coreGrad; coreCtx.fillRect(0, 0, 32, 32);
    const coreTexture = new THREE.CanvasTexture(coreCanvas);

    const sphereMaterial = new THREE.PointsMaterial({ size: 0.5, map: coreTexture, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
    const aiSphereMesh = new THREE.Points(sphereGeo, sphereMaterial);
    scene.add(aiSphereMesh);

    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(config.starfieldCount * 3);
    const starInitialPositions = []; 

    for (let i = 0; i < config.starfieldCount; i++) {
      const sx = (Math.random() - 0.5) * 90;
      const sy = (Math.random() - 0.5) * 90;
      const sz = (Math.random() - 0.5) * 25;
      starPositions[i * 3] = sx;
      starPositions[i * 3 + 1] = sy;
      starPositions[i * 3 + 2] = sz;
      starInitialPositions.push(sx, sy, sz);
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));

    const starCanvas = document.createElement('canvas');
    starCanvas.width = 32; starCanvas.height = 32;
    const starCtx = starCanvas.getContext('2d');
    const starGrad = starCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
    starGrad.addColorStop(0, 'rgba(255,255,255,1)');
    starGrad.addColorStop(0.25, 'rgba(255,255,255,0.85)'); 
    starGrad.addColorStop(1, 'rgba(0,0,0,0)');
    starCtx.fillStyle = starGrad; starCtx.fillRect(0, 0, 32, 32);
    const starTexture = new THREE.CanvasTexture(starCanvas);

    const starMaterial = new THREE.PointsMaterial({ size: 0.48, map: starTexture, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
    const starFieldMesh = new THREE.Points(starGeo, starMaterial);
    scene.add(starFieldMesh);

    const ringGroup = new THREE.Group();
    const ringMat1 = new THREE.MeshBasicMaterial({ color: new THREE.Color(config.sphereColor), side: THREE.DoubleSide, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending });
    const ringMat2 = new THREE.MeshBasicMaterial({ color: new THREE.Color(config.ringColor), side: THREE.DoubleSide, transparent: true, opacity: 0.26, blending: THREE.AdditiveBlending });
    const ring1 = new THREE.Mesh(new THREE.RingGeometry(11.4, 11.6, 64), ringMat1);
    const ring2 = new THREE.Mesh(new THREE.RingGeometry(11.8, 11.9, 64), ringMat2);
    ring1.rotation.x = Math.PI / 4; ring2.rotation.y = Math.PI / 3;
    ringGroup.add(ring1, ring2); scene.add(ringGroup);

    const onMove = (e) => {
      mouseRef.current.targetX = (e.clientX / window.innerWidth) * 40 - 20;
      mouseRef.current.targetY = -(e.clientY / window.innerHeight) * 40 + 20;
    };
    window.addEventListener('mousemove', onMove);

    let frameId;
    const startTime = performance.now();
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = (performance.now() - startTime) * 0.001;
      const currentScrollY = window.scrollY;
      const deltaScroll = Math.abs(currentScrollY - lastScrollY);
      scrollVelocity += (deltaScroll - scrollVelocity) * 0.1; 
      lastScrollY = currentScrollY;

      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.06;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.06;

      aiSphereMesh.position.y = -currentScrollY * 0.035;
      ringGroup.position.y = -currentScrollY * 0.035;

      aiSphereMesh.rotation.y = elapsed * 0.18;
      aiSphereMesh.rotation.x = elapsed * 0.06;
      ring1.rotation.z += 0.005; ring2.rotation.z -= 0.007;

      const starArr = starGeo.attributes.position.array;
      for (let i = 0; i < config.starfieldCount; i++) {
        const i3 = i * 3;
        const origX = starInitialPositions[i3]; const origY = starInitialPositions[i3 + 1];
        const dx = mouseRef.current.x - starArr[i3]; const dy = mouseRef.current.y - starArr[i3 + 1];
        const cursorDist = Math.hypot(dx, dy);
        const twinkle = Math.sin(elapsed * (5.0 + scrollVelocity * 0.25) + (i % 20)) * 0.25;
        starMaterial.opacity = 0.75 + twinkle;

        if (cursorDist < 8) {
          const force = (8 - cursorDist) / 8;
          starArr[i3] += (origX - dx * force * 0.12 - starArr[i3]) * 0.1;
          starArr[i3 + 1] += (origY - dy * force * 0.12 - starArr[i3 + 1]) * 0.1;
        } else {
          const compressionTargetX = origX * (1.0 - Math.min(scrollVelocity * 0.02, 0.4));
          const dragPullY = origY - (scrollVelocity * 0.08); 
          starArr[i3] += (compressionTargetX - starArr[i3]) * 0.08; starArr[i3 + 1] = dragPullY;
          if (starArr[i3 + 1] < -45) { starArr[i3 + 1] = 45; starArr[i3] = (Math.random() - 0.5) * 90; }
        }
      }
      starGeo.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMove); window.removeEventListener('resize', onResize);
      if (container && renderer.domElement && container.contains(renderer.domElement)) { container.removeChild(renderer.domElement); }
      sphereGeo.dispose(); starGeo.dispose(); coreTexture.dispose(); starTexture.dispose();
      sphereMaterial.dispose(); starMaterial.dispose(); ringMat1.dispose(); ringMat2.dispose();
      ring1.geometry.dispose(); ring2.geometry.dispose(); renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -2, pointerEvents: 'none', background: '#020204' }} />;
}

export default InteractiveMesh;