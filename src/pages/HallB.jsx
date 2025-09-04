import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";

const exhibits = [
  {
    id: 1,
    name: "The Art of War",
    img: "https://imageio.forbes.com/specials-images/imageserve/644adee74fa0e85ec655c173/0x0.jpg?format=jpg&height=900&width=1600&fit=bounds",
    year: "5th Century BC",
    description: "An ancient Chinese military treatise attributed to Sun Tzu, exploring strategy and tactics.",
  },
  {
    id: 2,
    name: "Codex Leicester",
    img: "https://b1803394.smushcdn.com/1803394/wp-content/uploads/2023/09/codex-leicester-review-header-1-990x557.jpg?lossy=1&strip=1&webp=1",
    year: "1508",
    description: "A collection of scientific writings by Leonardo da Vinci, focusing on water, astronomy, and geology.",
  },
  {
    id: 3,
    name: "First Folio",
    img: "https://media.cnn.com/api/v1/images/stellar/prod/201015113229-01-shakespeare-first-folio-auction-crop.jpg?q=w_4678,h_2632,x_0,y_0,c_fill",
    description: "The first collected edition of Shakespeare’s plays, a cornerstone of English literature.",
  },
];


export default function HallB() {
  const mountRef = useRef(null);
  const [selectedExhibit, setSelectedExhibit] = useState(null);

  useEffect(() => {
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 1, 3);

    
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
   

    if (mountRef.current) {
      mountRef.current.innerHTML = ""; // Clear old canvas
      mountRef.current.appendChild(renderer.domElement);
    }

    
    const sphereGeometry = new THREE.SphereGeometry(500, 60, 40);
    sphereGeometry.scale(-1, 1, 1);

    const rgbeLoader = new RGBELoader();
    rgbeLoader.load(
      "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/4k/sculpture_exhibition_4k.hdr",
      (texture) => {
        texture.mapping = THREE.EquirectangularReflectionMapping;

        const sphereMaterial = new THREE.MeshBasicMaterial({ map: texture });
        const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
        scene.add(sphere);

        // Animate sphere rotation
        const animate = () => {
          requestAnimationFrame(animate);

          // Rotate the sphere around Y-axis
          sphere.rotation.y += 0.0008;

          controls.update();
          renderer.render(scene, camera);
        };
        animate();
      }
    );

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.enableZoom = false;
    
controls.rotateSpeed = -0.25;

    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(5, 10, 5);
    scene.add(light);

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full min-h-screen">
      <div ref={mountRef} />

      {!selectedExhibit && (
  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 flex gap-6 z-20">
    {exhibits.map((exhibit) => (
      <div
        key={exhibit.id}
        className="bg-white/80 shadow-lg backdrop-blur-md rounded-xl p-3 w-44 cursor-pointer hover:scale-105 transition"
        onClick={() => setSelectedExhibit(exhibit)}
      >
        <img
          src={exhibit.img}
          alt={exhibit.name}
          className="w-full h-24 object-cover rounded-lg"
        />
        <h3 className="text-center text-black font-bold mt-2">
          {exhibit.name}
        </h3>
      </div>
    ))}
  </div>
)}


      {/* Exhibit Details Modal */}
      {selectedExhibit && (
  <div
    className="fixed inset-0 flex items-center justify-center z-50"
    style={{
      backgroundColor: selectedExhibit.bg || "rgba(0,0,0,0.6)", // fallback to semi-black if no color
      opacity: 0.9, // control transparency
    }}
  >
    <div className="bg-white p-6 rounded-xl shadow-xl max-w-md w-full">
      <img
        src={selectedExhibit.img}
        alt={selectedExhibit.name}
        className="w-full h-40 object-cover rounded-lg"
      />
      <h2 className="text-2xl font-bold mt-4">{selectedExhibit.name}</h2>
      <p className="text-gray-600 mt-2">{selectedExhibit.description}</p>
      <p className="text-sm text-gray-500 mt-2">
        Year: {selectedExhibit.year}
      </p>
      <button
        onClick={() => setSelectedExhibit(null)}
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Close
      </button>
    </div>
  </div>
)}

    </div>
  );
}
