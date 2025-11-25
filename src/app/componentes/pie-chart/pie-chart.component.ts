import { Component, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';
import { Chart, registerables, ChartType, Colors } from 'chart.js';
import { ApiService } from 'src/app/servicios/api-service';

@Component({
  selector: 'app-pie-chart',
  templateUrl: './pie-chart.component.html',
  styleUrls: ['./pie-chart.component.scss'],
  standalone: false
})
export class PieChartComponent  implements OnInit {

  @Input() backgroundColorCategorias: string[] = [];
  @Input() borderColorCategorias: string[] = [];

  public apiData: {categoria: string; totalResults: number}[] = [];
  public chart!: Chart;

  constructor(private elem: ElementRef, private render: Renderer2, public gestionApi: ApiService) {
    Chart.register(...registerables);
   }

  ngOnInit() {

    console.log("Ejecuta line-chart");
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
    console.log("Inicaliza pie-chart");

    const datasetsByCategoria: {
        label: string;
        data: number[];
        backgroundColor: string[];
        borderColor: string[];
        borderWidth: number;
    }[] = [];

    // Creamos la gráfica
    const canvas = this.render.createElement('canvas');
    this.render.setAttribute(canvas, 'id', 'lineChart');
  
    // Añadimos el canvas al div con id "chartContainer"
    const container = this.elem.nativeElement.querySelector('#contenedor-piechart');
    this.render.appendChild(container, canvas);

    // Creamos la gráfica
    this.chart = new Chart(canvas, {
        type: 'pie' as ChartType,
        data: {
          labels: [],
          datasets: datasetsByCategoria
        },
      options: { // opciones de la gráfica
        plugins: {
          legend: {
            labels: {
              boxWidth: 10,
              boxHeight: 10,
              font: {
                size: 10,
                weight: 'bold'
              }
            },
          }
        },
      }
    });
    this.chart.canvas.width = 100;
    this.chart.canvas.height = 100;
  }
  

  public actualizarChart() {

    console.log("Actualiza pie-chart");

    // Labels
    this.chart.data.labels = this.apiData.map(row => row.categoria);

    // Valores
    const valores = this.apiData.map(row => row.totalResults);

    // Colores
    const colores = this.apiData.map((_, index) => this.backgroundColorCategorias[index]);
    const colors =  this.apiData.map((_, index) => this.borderColorCategorias[index]);

    // Un solo dataset
    this.chart.data.datasets = [{
      label: 'Resultados por categoría',
      data: valores,
      backgroundColor: colores,
      borderColor: this.apiData.map((_, index) => this.borderColorCategorias[index])
    }];

    this.chart.update();
    }

}
