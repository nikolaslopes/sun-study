"use client";

import { OrbitControls } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { useLayoutEffect, useRef } from "react";
import { DoubleSide, type DirectionalLight } from "three";

import { furniture } from "@/data/furniture";
import { ceiling, room } from "@/data/room";
import { openingSpan, type Opening, type Vec } from "@/sun/geometry";

type RoomViewProps = {
  opening: Opening;
  altitude: number;
  azimuth: number;
  point: Vec;
  lit: boolean;
};

const wallColor = "#f4efe6";
const wallThickness = 0.08;

function WallBox({
  x,
  y,
  z,
  width,
  height,
  depth,
}: {
  x: number;
  y: number;
  z: number;
  width: number;
  height: number;
  depth: number;
}) {
  if (width <= 0 || height <= 0 || depth <= 0) return null;

  return (
    <mesh position={[x, y, z]} castShadow receiveShadow>
      <boxGeometry args={[width, height, depth]} />
      <meshStandardMaterial color={wallColor} roughness={0.92} />
    </mesh>
  );
}

function WindowWall({ opening }: { opening: Opening }) {
  const { start, end } = openingSpan(room, opening);
  const head = opening.sill + opening.height;
  const span = end - start;

  if (opening.wall === "north" || opening.wall === "south") {
    const z = opening.wall === "north" ? -wallThickness / 2 : room.depth + wallThickness / 2;
    const leftWidth = start;
    const rightWidth = room.width - end;
    return (
      <group>
        <WallBox
          x={leftWidth / 2}
          y={ceiling / 2}
          z={z}
          width={leftWidth}
          height={ceiling}
          depth={wallThickness}
        />
        <WallBox
          x={end + rightWidth / 2}
          y={ceiling / 2}
          z={z}
          width={rightWidth}
          height={ceiling}
          depth={wallThickness}
        />
        <WallBox
          x={start + span / 2}
          y={opening.sill / 2}
          z={z}
          width={span}
          height={opening.sill}
          depth={wallThickness}
        />
        <WallBox
          x={start + span / 2}
          y={head + (ceiling - head) / 2}
          z={z}
          width={span}
          height={ceiling - head}
          depth={wallThickness}
        />
        <mesh position={[start + span / 2, opening.sill + opening.height / 2, z]}>
          <planeGeometry args={[span, opening.height]} />
          <meshStandardMaterial color="#9eb4be" transparent opacity={0.45} side={DoubleSide} />
        </mesh>
      </group>
    );
  }

  const x = opening.wall === "west" ? -wallThickness / 2 : room.width + wallThickness / 2;
  const near = start;
  const far = room.depth - end;
  return (
    <group>
      <WallBox
        x={x}
        y={ceiling / 2}
        z={near / 2}
        width={wallThickness}
        height={ceiling}
        depth={near}
      />
      <WallBox
        x={x}
        y={ceiling / 2}
        z={end + far / 2}
        width={wallThickness}
        height={ceiling}
        depth={far}
      />
      <WallBox
        x={x}
        y={opening.sill / 2}
        z={start + span / 2}
        width={wallThickness}
        height={opening.sill}
        depth={span}
      />
      <WallBox
        x={x}
        y={head + (ceiling - head) / 2}
        z={start + span / 2}
        width={wallThickness}
        height={ceiling - head}
        depth={span}
      />
      <mesh
        position={[x, opening.sill + opening.height / 2, start + span / 2]}
        rotation={[0, Math.PI / 2, 0]}
      >
        <planeGeometry args={[span, opening.height]} />
        <meshStandardMaterial color="#9eb4be" transparent opacity={0.45} side={DoubleSide} />
      </mesh>
    </group>
  );
}

function SolidWall({ wall }: { wall: "north" | "east" | "south" | "west" }) {
  if (wall === "north" || wall === "south") {
    const z = wall === "north" ? -wallThickness / 2 : room.depth + wallThickness / 2;
    return (
      <WallBox
        x={room.width / 2}
        y={ceiling / 2}
        z={z}
        width={room.width}
        height={ceiling}
        depth={wallThickness}
      />
    );
  }

  const x = wall === "west" ? -wallThickness / 2 : room.width + wallThickness / 2;
  return (
    <WallBox
      x={x}
      y={ceiling / 2}
      z={room.depth / 2}
      width={wallThickness}
      height={ceiling}
      depth={room.depth}
    />
  );
}

function SunLight({ altitude, azimuth }: { altitude: number; azimuth: number }) {
  const light = useRef<DirectionalLight>(null);
  const { scene } = useThree();
  const radians = (degrees: number) => (degrees * Math.PI) / 180;
  const alt = radians(Math.max(altitude, 0));
  const az = radians(azimuth);
  const distance = 14;
  const horizontal = Math.cos(alt);
  const x = room.width / 2 + distance * Math.sin(az) * horizontal;
  const y = Math.max(distance * Math.sin(alt), 0.4);
  const z = room.depth / 2 - distance * Math.cos(az) * horizontal;

  useLayoutEffect(() => {
    const target = light.current?.target;
    if (!target) return;
    target.position.set(room.width / 2, 0, room.depth / 2);
    scene.add(target);
    return () => {
      scene.remove(target);
    };
  }, [scene]);

  return (
    <directionalLight
      ref={light}
      position={[x, y, z]}
      intensity={altitude > 0 ? 3.2 : 0}
      castShadow
      shadow-mapSize={[1024, 1024]}
      shadow-camera-near={1}
      shadow-camera-far={40}
      shadow-camera-left={-6}
      shadow-camera-right={6}
      shadow-camera-top={6}
      shadow-camera-bottom={-6}
      shadow-bias={-0.001}
    />
  );
}

function TableLegs({ item }: { item: (typeof furniture)[number] }) {
  return (
    <group>
      <mesh
        position={[item.x + item.width / 2, item.height - 0.03, item.y + item.depth / 2]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[item.width, 0.06, item.depth]} />
        <meshStandardMaterial color="#c4a07a" />
      </mesh>
      {[
        [item.x + 0.06, item.y + 0.06],
        [item.x + item.width - 0.06, item.y + 0.06],
        [item.x + 0.06, item.y + item.depth - 0.06],
        [item.x + item.width - 0.06, item.y + item.depth - 0.06],
      ].map(([legX, legZ]) => (
        <mesh key={`${legX}-${legZ}`} position={[legX, (item.height - 0.06) / 2, legZ]} castShadow>
          <boxGeometry args={[0.05, item.height - 0.06, 0.05]} />
          <meshStandardMaterial color="#8d6b45" />
        </mesh>
      ))}
    </group>
  );
}

function Furnishings() {
  return (
    <group>
      {furniture.map((item) => {
        const x = item.x + item.width / 2;
        const z = item.y + item.depth / 2;
        if (item.kind === "bed") {
          return (
            <group key={item.id}>
              <mesh position={[x, item.height / 2, z]} castShadow receiveShadow>
                <boxGeometry args={[item.width, item.height, item.depth]} />
                <meshStandardMaterial color="#e4d6c4" />
              </mesh>
              <mesh position={[x, item.height + 0.06, item.y + item.depth - 0.28]} castShadow>
                <boxGeometry args={[item.width - 0.2, 0.12, 0.36]} />
                <meshStandardMaterial color="#f6f1e8" />
              </mesh>
            </group>
          );
        }

        if (item.kind === "table") {
          return <TableLegs key={item.id} item={item} />;
        }

        if (item.kind === "chair") {
          return (
            <group key={item.id}>
              <mesh position={[x, 0.45, z]} castShadow receiveShadow>
                <boxGeometry args={[item.width, 0.06, item.depth]} />
                <meshStandardMaterial color="#c4a07a" />
              </mesh>
              <mesh position={[x, 0.66, item.y + 0.04]} castShadow>
                <boxGeometry args={[item.width, 0.42, 0.06]} />
                <meshStandardMaterial color="#8d6b45" />
              </mesh>
              {[
                [item.x + 0.05, item.y + 0.05],
                [item.x + item.width - 0.05, item.y + 0.05],
                [item.x + 0.05, item.y + item.depth - 0.05],
                [item.x + item.width - 0.05, item.y + item.depth - 0.05],
              ].map(([legX, legZ]) => (
                <mesh key={`${legX}-${legZ}`} position={[legX, 0.21, legZ]} castShadow>
                  <boxGeometry args={[0.04, 0.42, 0.04]} />
                  <meshStandardMaterial color="#8d6b45" />
                </mesh>
              ))}
            </group>
          );
        }

        const color =
          item.kind === "wardrobe" ? "#8d6b45" : item.kind === "shelf" ? "#c4a07a" : "#d2b48c";
        return (
          <mesh key={item.id} position={[x, item.height / 2, z]} castShadow receiveShadow>
            <boxGeometry args={[item.width, item.height, item.depth]} />
            <meshStandardMaterial color={color} />
          </mesh>
        );
      })}
    </group>
  );
}

export function RoomView({ opening, altitude, azimuth, point, lit }: RoomViewProps) {
  return (
    <Canvas
      shadows
      className="h-full w-full"
      dpr={[1, 1.5]}
      camera={{ position: [2, 11.5, 4.75], fov: 42 }}
      gl={{ antialias: true }}
    >
      <color attach="background" args={["#e7e1d4"]} />
      <ambientLight intensity={0.55} />
      <hemisphereLight args={["#fff4e2", "#d9d0c4", 0.45]} />
      <SunLight altitude={altitude} azimuth={azimuth} />
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[room.width / 2, 0, room.depth / 2]}
        receiveShadow
      >
        <planeGeometry args={[room.width, room.depth]} />
        <meshStandardMaterial color="#f7f3ea" />
      </mesh>
      {(["north", "east", "south", "west"] as const).map((wall) =>
        wall === opening.wall ? (
          <WindowWall key={wall} opening={opening} />
        ) : (
          <SolidWall key={wall} wall={wall} />
        ),
      )}
      <Furnishings />
      <mesh position={[point.x, 0.05, point.y]}>
        <sphereGeometry args={[0.08, 24, 16]} />
        <meshStandardMaterial color={lit ? "#c24d2c" : "#f7f3ea"} />
      </mesh>
      <mesh position={[point.x, 0.012, point.y]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.1, 0.14, 24]} />
        <meshStandardMaterial color="#c24d2c" />
      </mesh>
      <OrbitControls
        makeDefault
        target={[room.width / 2, 0, 2.2]}
        enablePan={false}
        minDistance={7}
        maxDistance={16}
        minPolarAngle={0.15}
        maxPolarAngle={0.72}
      />
    </Canvas>
  );
}
