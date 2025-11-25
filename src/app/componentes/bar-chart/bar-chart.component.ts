import { Component, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';
import { Chart, ChartType, registerables } from 'chart.js';
import { ApiService } from 'src/app/servicios/api-service';

@Component({
  selector: 'app-bar-chart',
  templateUrl: './bar-chart.component.html',
  styleUrls: ['./bar-chart.component.scss'],
  standalone: false
})
export class BarChartComponent  implements OnInit {
  
  @Input() backgroundColorCategorias: string[] = [];
  @Input() borderColorCategorias: string[] = [];

  public apiData: {categoria: string; totalResults: number}[] = [];
  public chart!: Chart;

  constructor(private elem: ElementRef, private render: Renderer2, public gestionApi: ApiService) {
    Chart.register(...registerables);
   }

  ngOnInit() {
    console.log("Ejecuta bar-chart");
    this.inicializarChart();

    this.gestionApi.limpiarCategorias();
    //Nos suscribimos al observable de tipo BehaviorSubject y cuando este emita un valor, recibiremos una notificación con el nuevo valor.
    this.gestionApi.datos$.subscribe((datos) => {
      if (datos != undefined) {
        
        //Cuando recibimos un valor actualizamos los arrays de nombre y valor de categorias, para guardar el nombre y su valor en las mismas posiciones del array.
        this.apiData.push(datos);

        //Actualizamos el chart con los nuevos valores cada vez que recibimos un valor.
        this.actualizarChart();
      }
    });
  }

  public inicializarChart(){
    const datasetsByCategoria: {
        label: string;
        data: number[];
        backgroundColor: string[];
        borderColor: string[];
        borderWidth: number;
    }[] = [];
  
    // Si el gráfico no está inicializado, entonces la creamos sin datos ni colores
    if (!this.chart) { 
      // Creamos la gráfica (canvas)
      const canvas = this.render.createElement('canvas');
      //Le añadimos una id al canvas
      this.render.setAttribute(canvas, 'id', 'bar-chart');
    
      // Añadimos el canvas al div con id "contenedor-barchart"
      const container = this.elem.nativeElement.querySelector('#contenedor-barchart');
      //Añadimos el canvas al container
      this.render.appendChild(container, canvas);

      this.chart = new Chart(canvas, {
        type: 'bar' as ChartType,
        data: {
          labels: [],
          datasets: datasetsByCategoria
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: {
              beginAtZero: true
            }
          },
          plugins: {
            legend: {
              labels: {
                boxHeight: 10,
                boxWidth: 10,
                font: {
                  size: 16,
                  weight: 'bold',
                },
              },
            }
          },
        }
      });
    } 
    //Importante añadirle el ancho y alto al canvas
    this.chart.canvas.width = 100;
    this.chart.canvas.height = 100;
  }

  public actualizarChart() {
    console.log("Actualiza bar-chart");
    const datasetsByCompany: { [key: string]: { 
      label: string; 
      data: number[]; 
      backgroundColor: string[]; 
      borderColor: string[]; 
      borderWidth: number } } = {};

    this.apiData.forEach((row: { categoria: string; totalResults: number }, index: number) => {
      const categoria = row.categoria;
      const totalResult = row.totalResults;
      const indice = index;

      if (!datasetsByCompany[categoria]) {
        datasetsByCompany[categoria] = {
          label: 'Valores de ' + categoria,
          data: [],
          backgroundColor: [this.backgroundColorCategorias[indice]],
          borderColor: [this.borderColorCategorias[indice]],
          borderWidth: 1
        };
      }
      datasetsByCompany[categoria].data[indice] = totalResult;
      datasetsByCompany[categoria].backgroundColor[indice] = this.backgroundColorCategorias[indice];
      datasetsByCompany[categoria].borderColor[indice] = this.borderColorCategorias[indice];
    });

    this.chart.data.labels = [];
    this.apiData.forEach((row: { categoria: string; totalResults: number }) => {
      if (this.chart.data.labels){
        this.chart.data.labels.push(row.categoria);
      }
      
    });
    console.log(" BAR_Data.Length: " + this.apiData.length);
    this.chart.data.datasets = Object.values(datasetsByCompany);
    this.chart.update(); 
  }

}
