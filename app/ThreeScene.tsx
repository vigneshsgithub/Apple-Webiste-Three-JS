// // my-next-app/app/components/ThreeScene.tsx
// "use client";

// import { useRef,useEffect } from "react";
// import * as THREE from "three";
// import { OrbitControls } from "three/addons/controls/OrbitControls.js";


// export default function ThreeScene(){
//     const mountRef = useRef<HTMLDivElement>(null);

//     useEffect(() =>{
//         if(!mountRef.current) return;

//         const scene = new THREE.Scene();
//         scene.background = new THREE.Color(0x000000);

//         const camera = new THREE.PerspectiveCamera(75, mountRef.current.clientWidth / mountRef.current.clientHeight, 0.1, 1000);
//         camera.position.z=5;

//         const renderer = new THREE.WebGLRenderer({antialias:true});
//         renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
//         mountRef.current.appendChild(renderer.domElement);

//         const controls = new OrbitControls(camera,renderer.domElement);
//         controls.enableDamping = true;
        

//         const geometry = new THREE.BoxGeometry(1,1,1);
//         const light = new THREE.DirectionalLight(0xffffff, 1);
//         light.position.set(5, 5, 5);
//         scene.add(light);
//         const cube = new THREE.Mesh(geometry , new THREE.MeshStandardMaterial({color:0xFFFFFF}));
//         scene.add(cube);

//         const animate = () =>{
//             cube.rotation.x += 0.01;
//             cube.rotation.y += 0.01;
//             renderer.render(scene,camera);
//             requestAnimationFrame(animate);
//             controls.update();
//         };
//         animate();

//         return () =>{
//             mountRef.current?.removeChild(renderer.domElement);
//             geometry.dispose();
//             renderer.dispose();
//         };
//     },[]);

//     return <div ref={mountRef} style={{width:"100vw", height:"100vh"}}/>;

// }

"use client";

import Hero from "./components/Hero";
import NavBar from "./components/NavBar";

const ThreeScene = () => {
    return (
        <main>
            <NavBar/>
            <Hero/>
        </main>
    )
}

export default ThreeScene;

