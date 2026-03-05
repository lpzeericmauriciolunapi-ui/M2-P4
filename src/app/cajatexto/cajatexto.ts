import { Component, OnInit, Input } from '@angular/core';
import * as THREE from 'three';

@Component({
  selector: 'app-cajatexto',
  standalone: true,
  templateUrl: './cajatexto.html',
  styleUrls: ['./cajatexto.css']
})
export class CajatextoComponent implements OnInit {
  @Input() placeholder: string = '';
  @Input() icono: string = '';

  ngOnInit() {
    this.hacerCaja();
  }

  hacerCaja() {
    const escena = new THREE.Scene();
    const camara = new THREE.PerspectiveCamera(50, 300/80, 0.1, 1000);
    camara.position.z = 5;
    
    const luz1 = new THREE.PointLight(0xffffff, 1);
    luz1.position.set(2, 2, 5);
    escena.add(luz1);
    
    const luz2 = new THREE.PointLight(0xffffff, 0.5);
    luz2.position.set(-2, -2, 5);
    escena.add(luz2);
    
    const renderizador = new THREE.WebGLRenderer({ alpha: false });
    renderizador.setSize(300, 80);
    renderizador.setClearColor(0x2c3e50);
    
    document.getElementById(`caja-${this.icono}`)?.appendChild(renderizador.domElement);
    
    const geometria = new THREE.BoxGeometry(4, 1, 0.3);
    const material = new THREE.MeshPhongMaterial({ color: 0x3498db });
    const caja = new THREE.Mesh(geometria, material);
    escena.add(caja);
    
    const iconoGeo = new THREE.SphereGeometry(0.3, 16, 16);
    const iconoMat = new THREE.MeshPhongMaterial({ color: 0xf1c40f });
    const icono3d = new THREE.Mesh(iconoGeo, iconoMat);
    icono3d.position.set(-1.5, 0, 0.2);
    caja.add(icono3d);
    
    for (let i = 0; i < 8; i++) {
      const puntoGeo = new THREE.SphereGeometry(0.05, 8, 8);
      const puntoMat = new THREE.MeshPhongMaterial({ color: 0xecf0f1 });
      const punto = new THREE.Mesh(puntoGeo, puntoMat);
      punto.position.set(-0.5 + i * 0.3, 0, 0.2);
      caja.add(punto);
    }
    
    renderizador.domElement.addEventListener('mouseenter', () => {
      caja.scale.set(1.1, 1.1, 1.1);
      caja.material.color.setHex(0xe67e22);
      caja.position.y = 0.2;
    });
    
    renderizador.domElement.addEventListener('mouseleave', () => {
      caja.scale.set(1, 1, 1);
      caja.material.color.setHex(0x3498db);
      caja.position.y = 0;
    });
    
    const animar = () => {
      requestAnimationFrame(animar);
      renderizador.render(escena, camara);
    };
    animar();
  }
}