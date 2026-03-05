import { Component, OnInit } from '@angular/core';
import * as THREE from 'three';

@Component({
  selector: 'app-indicador',
  standalone: true,
  templateUrl: './indicador.html',
  styleUrls: ['./indicador.css']
})
export class IndicadorComponent implements OnInit {
  ngOnInit() {
    setTimeout(() => {
      this.hacerIndicador();
    }, 100);
  }

  hacerIndicador() {
    const escena = new THREE.Scene();
    const camara = new THREE.PerspectiveCamera(50, 1, 0.1, 1000);
    camara.position.z = 3;
    
    const renderizador = new THREE.WebGLRenderer({ alpha: true });
    renderizador.setSize(100, 100);
    
    const contenedor = document.getElementById('indicador');
    if (contenedor) {
      contenedor.innerHTML = '';
      contenedor.appendChild(renderizador.domElement);
    }
    
    const geometria = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshBasicMaterial({ color: 0xff0000 });
    const cubo = new THREE.Mesh(geometria, material);
    escena.add(cubo);
    
    const animar = () => {
      requestAnimationFrame(animar);
      cubo.rotation.x += 0.01;
      cubo.rotation.y += 0.01;
      renderizador.render(escena, camara);
    };
    animar();
  }
}