import { Component, OnInit } from '@angular/core';
import * as THREE from 'three';

@Component({
  selector: 'app-fondos',
  standalone: true,
  templateUrl: './fondos.html',
  styleUrls: ['./fondos.css']
})
export class FondosComponent implements OnInit {
  ngOnInit() {
    const scene = new THREE.Scene();
  
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 0, 0.1);

    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);

    const geometry = new THREE.SphereGeometry(500, 60, 40);
    geometry.scale(-1, 1, 1);

    const texture = new THREE.TextureLoader().load('https://threejs.org/examples/textures/2294472375_24a3b8ef46_o.jpg');
    const material = new THREE.MeshBasicMaterial({ map: texture });
    
    const sphere = new THREE.Mesh(geometry, material);
    scene.add(sphere);
    
    document.addEventListener('mousemove', (event) => {
      const mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      const mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
      
      sphere.rotation.y += mouseX * 0.01;
      sphere.rotation.x += mouseY * 0.01;
    });
    
    function animate() {
      requestAnimationFrame(animate);
      renderer.render(scene, camera);
    }
    animate();
  }
}