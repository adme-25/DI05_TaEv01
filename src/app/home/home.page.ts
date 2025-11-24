import { Component, OnInit } from '@angular/core';
import { ApiService } from '../servicios/api-service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit{
    categorias: string[] = [
    "business",
    "entertainment",
    "general",
    "technology",
    "health",
    "science",
    "sports"
  ];

    //Estas 3 variables se pasarán por parámetro al componente bar-chart
  backgroundColorCat: string[] = [
    'rgba(255, 99, 132, 0.2)',
    'rgba(255, 159, 64, 0.2)',
    'rgba(255, 205, 86, 0.2)',
    'rgba(75, 192, 192, 0.2)',
    'rgba(54, 162, 235, 0.2)',
    'rgba(153, 102, 255, 0.2)',
    'rgba(201, 203, 207, 0.2)'
  ];

  borderColorCat: string[] =[
    'rgb(255, 99, 132)',
    'rgb(255, 159, 64)',
    'rgb(255, 205, 86)',
    'rgb(75, 192, 192)',
    'rgb(54, 162, 235)',
    'rgb(153, 102, 255)',
    'rgb(201, 203, 207)'
  ];
  borderColorLine: string[] = ['rgb(75, 192, 192)'];

  tipoDeChartSeleccionado: string = "bar-chart";
  
  constructor(private gestionApi: ApiService) {}

  ngOnInit() {
    //Mediante el array de categorias, llamamos a la API una vez por cada categoría.
    this.categorias.forEach(categoria => {
      this.gestionApi.cargarCategoria(categoria);
      console.log("home oninit:" + categoria.toString());
    });
  
  }

    CambioSegmento(event: any){
    this.tipoDeChartSeleccionado = event.detail.value;
    
    this.categorias.forEach(categoria => {
        this.gestionApi.cargarCategoria(categoria);
        console.log("home onchange:" + categoria.toString());
      });
    }
  }

