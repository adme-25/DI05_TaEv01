import { Component, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';
import { Chart, registerables, ChartType } from 'chart.js';
import { ApiService } from 'src/app/servicios/api-service';

@Component({
  selector: 'app-line-chart',
  templateUrl: './line-chart.component.html',
  styleUrls: ['./line-chart.component.scss'],
  standalone: false
})
export class LineChartComponent  implements OnInit {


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
        this.actualizarChartLine();
      }
    });
  }

  public inicializarChart(){
    console.log("Inicaliza line-chart");
    const categorias = this.apiData.map(datos => datos.categoria);
    const datosCategorias = this.apiData.map(datos => datos.totalResults);
 
    const data = {
      labels: categorias,
      datasets: [{
        label: "categorias",
        data: datosCategorias,
        fill: false,
        //backgroundColor: this.backgroundColorCategorias,
        borderColor: 'rgb(75, 192, 192)',
        tension: 0.1
      }]
    };

    // Creamos la gráfica
    const canvas = this.render.createElement('canvas');
    this.render.setAttribute(canvas, 'id', 'lineChart');
  
    // Añadimos el canvas al div con id "chartContainer"
    const container = this.elem.nativeElement.querySelector('#contenedor-linechart');
    this.render.appendChild(container, canvas);

    // Creamos la gráfica
    this.chart = new Chart(canvas, {
      type: 'line' as ChartType, // tipo de la gráfica 
      data: data, // datos 
      options: { // opciones de la gráfica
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
              boxWidth: 5,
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
  

  public actualizarChartLine() {
    console.log("Actualiza line-chart");
    const datasets=[{
        label: "Resultados totales por categoría",
        data: this.apiData.map(row => row.totalResults),
        fill: false, 
        borderColor: 'rgb(75, 192, 192)',
        tension: 0.1
      }];

      this.chart.data.labels =  this.apiData.map(row => row.categoria);
      console.log("actualizar lineChart labels: " + this.chart.data.labels.toString);
      this.chart.data.datasets = datasets;
      console.log("LineChart: apiData.Length: " + this.apiData.length);
      this.chart.update();
  }
}
