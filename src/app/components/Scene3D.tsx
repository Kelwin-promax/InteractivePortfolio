"use client";

"use client";

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ProjectExhibit {
  id: string;
  title: string;
  description: string;
  tags: string[];
  position: [number, number, number];
  color: string;
}

const projects: ProjectExhibit[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'Built a scalable marketplace with 50k+ daily active users',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    position: [-8, 1.5, -5],
    color: '#ff006e'
  },
  {
    id: '2',
    title: 'AI Design Tool',
    description: 'Created an AI-powered design assistant using machine learning',
    tags: ['Python', 'TensorFlow', 'React'],
    position: [8, 1.5, -5],
    color: '#8338ec'
  },
  {
    id: '3',
    title: 'Real-time Collaboration',
    description: 'WebSocket-based collaborative editing for teams',
    tags: ['WebSockets', 'Redis', 'TypeScript'],
    position: [0, 1.5, -12],
    color: '#00f5ff'
  },
  {
    id: '4',
    title: 'Mobile Health App',
    description: 'Fitness tracking app with 100k+ downloads',
    tags: ['React Native', 'Firebase', 'HealthKit'],
    position: [-8, 1.5, 5],
    color: '#ffbe0b'
  },
  {
    id: '5',
    title: 'Blockchain Wallet',
    description: 'Secure cryptocurrency wallet with multi-chain support',
    tags: ['Web3.js', 'Solidity', 'Next.js'],
    position: [8, 1.5, 5],
    color: '#fb5607'
  }
];

interface Scene3DProps {
  onProjectHover: (project: ProjectExhibit | null) => void;
  onProjectClick: (project: ProjectExhibit) => void;
}

export function Scene3D({ onProjectHover, onProjectClick }: Scene3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef({
    moveForward: false,
    moveBackward: false,
    moveLeft: false,
    moveRight: false,
    canJump: false,
    velocity: new THREE.Vector3(),
    direction: new THREE.Vector3(),
    rotation: { x: 0, y: 0 }
  });
  const projectMeshesRef = useRef<Map<string, THREE.Mesh>>(new Map());
  const raycasterRef = useRef(new THREE.Raycaster());
  const mouseRef = useRef(new THREE.Vector2());
  const [isLocked, setIsLocked] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0e27);
    scene.fog = new THREE.Fog(0x0a0e27, 1, 50);
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 1.6, 10);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xff006e, 2, 20);
    pointLight1.position.set(-10, 5, -5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x8338ec, 2, 20);
    pointLight2.position.set(10, 5, -5);
    scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(0x00f5ff, 2, 20);
    pointLight3.position.set(0, 5, -15);
    scene.add(pointLight3);

    // Floor
    const floorGeometry = new THREE.PlaneGeometry(100, 100, 20, 20);
    const floorMaterial = new THREE.MeshStandardMaterial({
      color: 0x1a1f3a,
      wireframe: true,
      emissive: 0x00f5ff,
      emissiveIntensity: 0.1
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    scene.add(floor);

    // Ceiling
    const ceilingGeometry = new THREE.PlaneGeometry(100, 100, 10, 10);
    const ceilingMaterial = new THREE.MeshStandardMaterial({
      color: 0x0a0e27,
      wireframe: true,
      emissive: 0xff006e,
      emissiveIntensity: 0.05
    });
    const ceiling = new THREE.Mesh(ceilingGeometry, ceilingMaterial);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = 10;
    scene.add(ceiling);

    // Walls
    const wallMaterial = new THREE.MeshStandardMaterial({
      color: 0x1a1f3a,
      wireframe: true,
      emissive: 0x8338ec,
      emissiveIntensity: 0.1
    });

    const wallGeometry = new THREE.PlaneGeometry(100, 10);

    const backWall = new THREE.Mesh(wallGeometry, wallMaterial);
    backWall.position.set(0, 5, -20);
    scene.add(backWall);

    const leftWall = new THREE.Mesh(wallGeometry, wallMaterial);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-15, 5, 0);
    scene.add(leftWall);

    const rightWall = new THREE.Mesh(wallGeometry, wallMaterial);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(15, 5, 0);
    scene.add(rightWall);

    // Project exhibits
    projects.forEach(project => {
      const group = new THREE.Group();

      // Pedestal
      const pedestalGeometry = new THREE.CylinderGeometry(1, 1.2, 0.5, 8);
      const pedestalMaterial = new THREE.MeshStandardMaterial({
        color: 0x2a2f4a,
        metalness: 0.8,
        roughness: 0.2
      });
      const pedestal = new THREE.Mesh(pedestalGeometry, pedestalMaterial);
      pedestal.position.y = -0.5;
      group.add(pedestal);

      // Main exhibit (rotating crystal)
      const crystalGeometry = new THREE.OctahedronGeometry(0.8, 0);
      const crystalMaterial = new THREE.MeshStandardMaterial({
        color: project.color,
        emissive: project.color,
        emissiveIntensity: 0.5,
        metalness: 0.9,
        roughness: 0.1,
        transparent: true,
        opacity: 0.8
      });
      const crystal = new THREE.Mesh(crystalGeometry, crystalMaterial);
      crystal.userData = { project, type: 'exhibit' };
      group.add(crystal);

      // Glow ring
      const ringGeometry = new THREE.TorusGeometry(1, 0.05, 16, 100);
      const ringMaterial = new THREE.MeshBasicMaterial({
        color: project.color,
        transparent: true,
        opacity: 0.6
      });
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = -0.2;
      group.add(ring);

      group.position.set(...project.position);
      scene.add(group);
      projectMeshesRef.current.set(project.id, crystal);
    });

    // Floating particles
    const particleCount = 200;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 50;
      particlePositions[i * 3 + 1] = Math.random() * 10;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 50;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: 0x00f5ff,
      size: 0.05,
      transparent: true,
      opacity: 0.6
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Pointer lock
    const canvas = renderer.domElement;
    canvas.addEventListener('click', () => {
      canvas.requestPointerLock();
    });

    document.addEventListener('pointerlockchange', () => {
      setIsLocked(document.pointerLockElement === canvas);
    });

    // Mouse movement
    const onMouseMove = (event: MouseEvent) => {
      if (document.pointerLockElement === canvas) {
        const movementX = event.movementX || 0;
        const movementY = event.movementY || 0;

        controlsRef.current.rotation.y -= movementX * 0.002;
        controlsRef.current.rotation.x -= movementY * 0.002;

        controlsRef.current.rotation.x = Math.max(
          -Math.PI / 2,
          Math.min(Math.PI / 2, controlsRef.current.rotation.x)
        );
      } else {
        mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
      }
    };

    document.addEventListener('mousemove', onMouseMove);

    // Keyboard controls
    const onKeyDown = (event: KeyboardEvent) => {
      switch (event.code) {
        case 'KeyW':
        case 'ArrowUp':
          controlsRef.current.moveForward = true;
          break;
        case 'KeyS':
        case 'ArrowDown':
          controlsRef.current.moveBackward = true;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          controlsRef.current.moveLeft = true;
          break;
        case 'KeyD':
        case 'ArrowRight':
          controlsRef.current.moveRight = true;
          break;
      }
    };

    const onKeyUp = (event: KeyboardEvent) => {
      switch (event.code) {
        case 'KeyW':
        case 'ArrowUp':
          controlsRef.current.moveForward = false;
          break;
        case 'KeyS':
        case 'ArrowDown':
          controlsRef.current.moveBackward = false;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          controlsRef.current.moveLeft = false;
          break;
        case 'KeyD':
        case 'ArrowRight':
          controlsRef.current.moveRight = false;
          break;
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('keyup', onKeyUp);

    // Click to interact
    const onClick = () => {
      if (document.pointerLockElement !== canvas) return;

      raycasterRef.current.setFromCamera(new THREE.Vector2(0, 0), camera);
      const intersects = raycasterRef.current.intersectObjects(
        Array.from(projectMeshesRef.current.values())
      );

      if (intersects.length > 0) {
        const project = intersects[0].object.userData.project;
        if (project) {
          onProjectClick(project);
        }
      }
    };

    canvas.addEventListener('click', onClick);

    // Animation loop
    let prevTime = performance.now();
    const velocity = controlsRef.current.velocity;
    const direction = controlsRef.current.direction;

    const animate = () => {
      requestAnimationFrame(animate);

      const time = performance.now();
      const delta = (time - prevTime) / 1000;

      // Update camera rotation
      camera.rotation.order = 'YXZ';
      camera.rotation.y = controlsRef.current.rotation.y;
      camera.rotation.x = controlsRef.current.rotation.x;

      // Movement
      velocity.x -= velocity.x * 10.0 * delta;
      velocity.z -= velocity.z * 10.0 * delta;

      direction.z = Number(controlsRef.current.moveForward) - Number(controlsRef.current.moveBackward);
      direction.x = Number(controlsRef.current.moveRight) - Number(controlsRef.current.moveLeft);
      direction.normalize();

      if (controlsRef.current.moveForward || controlsRef.current.moveBackward) {
        velocity.z -= direction.z * 40.0 * delta;
      }
      if (controlsRef.current.moveLeft || controlsRef.current.moveRight) {
        velocity.x -= direction.x * 40.0 * delta;
      }

      camera.translateX(velocity.x * delta);
      camera.translateZ(velocity.z * delta);

      // Keep camera within bounds
      camera.position.x = Math.max(-12, Math.min(12, camera.position.x));
      camera.position.z = Math.max(-15, Math.min(12, camera.position.z));

      // Rotate crystals
      projectMeshesRef.current.forEach(mesh => {
        mesh.rotation.y += 0.01;
        mesh.rotation.x = Math.sin(time * 0.001) * 0.2;
      });

      // Animate particles
      particles.rotation.y += 0.0002;

      // Raycasting for hover
      if (document.pointerLockElement === canvas) {
        raycasterRef.current.setFromCamera(new THREE.Vector2(0, 0), camera);
      } else {
        raycasterRef.current.setFromCamera(mouseRef.current, camera);
      }

      const intersects = raycasterRef.current.intersectObjects(
        Array.from(projectMeshesRef.current.values())
      );

      if (intersects.length > 0) {
        const project = intersects[0].object.userData.project;
        onProjectHover(project);
        document.body.style.cursor = 'pointer';
      } else {
        onProjectHover(null);
        document.body.style.cursor = 'default';
      }

      renderer.render(scene, camera);
      prevTime = time;
    };

    animate();

    // Resize handler
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('keyup', onKeyUp);
      document.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('click', onClick);
      containerRef.current?.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, [onProjectHover, onProjectClick]);

  return (
    <div ref={containerRef} className="fixed inset-0">
      {!isLocked && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="bg-black/50 backdrop-blur-sm px-8 py-4 rounded-lg border border-[#00f5ff]/30">
            <p className="text-[#00f5ff] font-['Share_Tech_Mono'] text-sm">
              Click to enter • WASD to move • Mouse to look
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
