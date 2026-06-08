import React, { useEffect, useState } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function VideoCanvas({ videoRef }) {
  const { viewport } = useThree();
  const [texture, setTexture] = useState(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleMetadata = () => {
      const videoTexture = new THREE.VideoTexture(video);
      
      // High-end filtering keeps pixels perfectly sharp across massive displays
      videoTexture.minFilter = THREE.LinearFilter;
      videoTexture.magFilter = THREE.LinearFilter;
      videoTexture.generateMipmaps = false;
      videoTexture.colorSpace = THREE.SRGBColorSpace;
      
      setTexture(videoTexture);
    };

    if (video.readyState >= 1) {
      handleMetadata();
    } else {
      video.onloadedmetadata = handleMetadata;
    }

    return () => {
      if (texture) texture.dispose();
    };
  }, [videoRef]);

  // Constantly upload frames to the GPU on scroll ticks
  useFrame(() => {
    if (texture) texture.needsUpdate = true;
  });

  if (!texture) return null;

  return (
    // Forcing the mesh to map 100% to the viewport width and height natively
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}