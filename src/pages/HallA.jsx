import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";

const exhibits = [
  {
    id: 1,
    name: "Ancient Sculpture",
    img: "https://images.squarespace-cdn.com/content/v1/5ac530cff2e6b1f8c1cee361/51360933-6811-482d-956d-360cf38ec3ee/Ancient+Sculptures+CSMVS+Mumbai.png",
    year: "1800 BC",
    description: "A rare ancient sculpture from the Mesopotamian civilization.",
  },
  {
    id: 2,
    name: "Vintage Painting",
    img: "https://5.imimg.com/data5/SELLER/Default/2025/3/495165990/MK/IR/QN/117124341/indian-sculpture.jpg",
    year: "1890",
    description: "An exquisite oil painting showcasing the late Renaissance style.",
  },
  {
    id: 3,
    name: "Historic Artifact",
    img: "https://www.artzolo.com/cdn/shop/articles/famous-historic-sculptures-of-the-indian-subcontinent-artzolo-com_5df2538e-9a1e-4763-a88a-329eaff78d4d.jpg?v=1737702184",
    year: "1500 AD",
    description: "A historic artifact representing cultural heritage.",
  },
];

export default function HallA() {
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
      "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/4k/museum_of_ethnography_4k.hdr",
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
