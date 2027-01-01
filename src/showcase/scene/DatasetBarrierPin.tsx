import { Html, useCursor } from "@react-three/drei";
import { useState } from "react";
import { flyTo } from "../cityStore";
import { DATASET_BARRIER, projectDatasetBarrier } from "../datasetBarrier";
import { LOGO_BLUE } from "../palette";

type Props = {
  project: (lon: number, lat: number) => readonly [number, number];
};

/**
 * The checked-in Wellesley barrier on the glass city.
 * It is the illustrative seed in the dataset, not an AI detection.
 */
export function DatasetBarrierPin({ project }: Props) {
  const [x, z] = projectDatasetBarrier(project);
  const [hot, setHot] = useState(false);
  useCursor(hot);

  const focus = () => flyTo(x, z, { distance: 26, overhead: true });

  return (
    <group name="dataset-barrier" position={[x, 0, z]}>
      <mesh
        name={DATASET_BARRIER.id}
        position={[0, 2.45, 0]}
        onClick={(event) => {
          event.stopPropagation();
          focus();
        }}
        onPointerOver={(event) => {
          event.stopPropagation();
          setHot(true);
        }}
        onPointerOut={() => setHot(false)}
      >
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color={LOGO_BLUE}
          emissive={LOGO_BLUE}
          emissiveIntensity={hot ? 0.95 : 0.7}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[0, 1.15, 0]} raycast={() => null}>
        <cylinderGeometry args={[0.045, 0.045, 2.3, 8]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.09, 0]} raycast={() => null}>
        <ringGeometry args={[0.7, 0.95, 32]} />
        <meshBasicMaterial color={LOGO_BLUE} toneMapped={false} />
      </mesh>
      <Html position={[0, 3.15, 0]} center zIndexRange={[4, 0]}>
        <button type="button" className="dataset-barrier" onClick={focus}>
          <strong>Illustrative barrier</strong>
          <span>{DATASET_BARRIER.locationLabel}</span>
          <span>Not a field survey. Not an AI detection.</span>
        </button>
      </Html>
    </group>
  );
}
