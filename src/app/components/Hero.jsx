"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import * as THREE from "three";

/* ---------------- ROTATING TEXT ---------------- */
const words = ["Rewards", "Engagement", "Loyalty", "Payouts"];

function RotatingText() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className="relative inline-block text-cyan-400">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="absolute left-0"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>

      <span className="invisible">{words[0]}</span>
    </span>
  );
}

/* ---------------- 3D CUBE WITH 6 SIDES TEXT ---------------- */
function Cube() {
  const createTexture = (text) => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;

    const ctx = canvas.getContext("2d");

    // background
    ctx.fillStyle = "#18274b";
    ctx.fillRect(0, 0, 512, 512);

    // glow text
    ctx.fillStyle = "#f9f9f9";
    ctx.font = "bold 42px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 256, 256);

    return new THREE.CanvasTexture(canvas);
  };

  const materials = [
    new THREE.MeshBasicMaterial({ map: createTexture("Myntra 30% OFF") }),
    new THREE.MeshBasicMaterial({ map: createTexture("Flipkart SALE") }),
    new THREE.MeshBasicMaterial({ map: createTexture("Amazon BIG BILLION") }),
    new THREE.MeshBasicMaterial({ map: createTexture("IDFC BANK ZERO") }),
    new THREE.MeshBasicMaterial({ map: createTexture("BUDGETREE REWARD") }),
    new THREE.MeshBasicMaterial({ map: createTexture("PINE LABS PAY") }),
  ];

  return (
    <mesh position={[0, 0, 0]}>
      {/* 🔥 SMALL + CLEAN CUBE */}
      <boxGeometry args={[3, 3, 3]} />

      {materials.map((mat, i) => (
        <primitive attach={`material-${i}`} object={mat} key={i} />
      ))}
    </mesh>
  );
}

/* ---------------- HERO SECTION ---------------- */
export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center px-6 md:px-10 pt-24 gap-10 relative overflow-hidden">

      {/* glow background */}
      <div className="absolute w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-cyan-500/20 blur-3xl rounded-full top-10 left-10"></div>

      {/* LEFT SIDE */}
      <div className="w-full md:w-1/2 text-center md:text-left z-10">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight"
        >
          Powering modern growth with{" "}
          <RotatingText />
        </motion.h1>

        <p className="text-gray-400 mt-5 text-sm md:text-lg">
          Enterprise SaaS platform for Loyalty, Rewards, Voucher & Payroll automation.
        </p>

        {/* buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center md:justify-start">
          <button 
          onClick={() =>
            document.getElementById("demo")?.scrollIntoView({ 
              behavior: "smooth",
            })
            }
          className="bg-blue-500 px-6 py-3 rounded-full hover:scale-105 transition">
            Book Demo
          </button>
          

          <button className="border border-white/20 px-6 py-3 rounded-full hover:border-cyan-400 transition">
            Contact Sales
          </button>
        </div>

        {/* stats */}
        <div className="flex flex-wrap gap-4 mt-10 text-xs md:text-sm text-gray-400 justify-center md:justify-start">
          <p>🚀 10M+ Rewards</p>
          <p>⚡ 99.99% Uptime</p>
          <p>🌍 175+ Countries</p>
        
        </div>


      </div>

      {/* RIGHT SIDE 3D */}
      <div className="w-full md:w-1/2 h-[450px] sm:h-[500px] md:h-[550px] z-10 overflow-hidden">

        <Canvas camera={{ position: [6, 4, 8], fov: 55 }}>

          <ambientLight intensity={1.5} />
          <directionalLight position={[2, 2, 2]} />

          <Float speed={3} rotationIntensity={2}>
            <Cube />
          </Float>

          <OrbitControls
            enableZoom={false}
            autoRotate
            autoRotateSpeed={2}
          />

        </Canvas>

      </div>

    </section>
  );
}


