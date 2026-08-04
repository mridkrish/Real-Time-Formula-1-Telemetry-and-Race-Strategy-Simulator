import { Environment, Html, OrbitControls, useGLTF } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { Suspense, useLayoutEffect, useMemo } from 'react';
import * as THREE from 'three';

export type F1Team = 'redbull' | 'ferrari' | 'mclaren' | 'mercedes' | 'astonmartin';

export interface F1CarModelProps {
  selectedTeam: F1Team;
  /** Public URL of the GLB. Defaults to the production showroom asset. */
  modelUrl?: string;
  className?: string;
}

const teamPaint: Record<F1Team, string> = {
  redbull: '#102b72',
  ferrari: '#dc0000',
  mclaren: '#ff8000',
  mercedes: '#00a19b',
  astonmartin: '#00665e',
};
const hostedModelUrl = 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/Formula1/glTF-Binary/Formula1.glb';

function isBodyMesh(mesh: THREE.Mesh) {
  const source = `${mesh.name} ${(mesh.material as THREE.Material).name}`.toLowerCase();
  return /body|chassis|paint|car|shell/.test(source) && !/wheel|tire|tyre|glass|carbon|brake/.test(source);
}

function CarMesh({ selectedTeam, modelUrl }: Required<Pick<F1CarModelProps, 'selectedTeam' | 'modelUrl'>>) {
  const { scene } = useGLTF(modelUrl);
  const car = useMemo(() => scene.clone(true), [scene]);

  useLayoutEffect(() => {
    car.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;

      const sourceMaterial = Array.isArray(child.material) ? child.material[0] : child.material;
      const material = new THREE.MeshStandardMaterial({
        color: isBodyMesh(child) ? teamPaint[selectedTeam] : sourceMaterial?.color ?? '#171b22',
        metalness: 0.8,
        roughness: 0.2,
      });

      if (sourceMaterial?.map) material.map = sourceMaterial.map;
      if (sourceMaterial?.normalMap) material.normalMap = sourceMaterial.normalMap;
      if (sourceMaterial?.emissiveMap) material.emissiveMap = sourceMaterial.emissiveMap;
      material.needsUpdate = true;
      child.material = material;
      child.castShadow = true;
      child.receiveShadow = true;
    });
  }, [car, selectedTeam]);

  return <primitive object={car} scale={0.9} position={[0, -0.4, 0]} rotation={[0, Math.PI / 4, 0]} />;
}

function SciFiLoader() {
  return <Html center><div className="f1-model-loader"><span>LOADING DIGITAL TWIN</span><i /></div></Html>;
}

/**
 * Self-contained R3F F1 showroom scene. Place it inside a sized container.
 */
export function F1CarModel({ selectedTeam, modelUrl = hostedModelUrl, className }: F1CarModelProps) {
  return <div className={className} style={{ width: '100%', height: '100%' }}>
    <Canvas shadows dpr={[1, 2]} camera={{ position: [4.8, -5.2, 3.2], fov: 38 }} gl={{ antialias: true, powerPreference: 'high-performance' }}>
      <color attach="background" args={['#080a10']} />
      <ambientLight intensity={0.35} />
      <spotLight castShadow position={[-4, -4, 7]} angle={0.42} penumbra={0.6} intensity={180} color={teamPaint[selectedTeam]} />
      <spotLight position={[4, 2, 4]} angle={0.5} intensity={100} color="#00f0ff" />
      <Environment preset="city" />
      <Suspense fallback={<SciFiLoader />}>
        <CarMesh selectedTeam={selectedTeam} modelUrl={modelUrl} />
      </Suspense>
      <OrbitControls makeDefault enablePan={false} minDistance={3.5} maxDistance={10} target={[0, 0, 0.25]} />
    </Canvas>
  </div>;
}

useGLTF.preload(hostedModelUrl);
