import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BarChartComponent } from './bar-chart/bar-chart.component';
import { LineChartComponent } from './line-chart/line-chart.component';
import { PieChartComponent } from './pie-chart/pie-chart.component';
import { TablasComponent } from './tablas/tablas.component';
import { IonicModule } from '@ionic/angular';
import { TablasPipePipe } from '../pipes/tablas-pipe-pipe';



@NgModule({
  declarations: [BarChartComponent, LineChartComponent, PieChartComponent, TablasComponent, TablasPipePipe],
  imports: [
    CommonModule,
    IonicModule
  ],
  exports: [BarChartComponent, LineChartComponent, PieChartComponent, TablasComponent],
})
export class ComponentesModule { }
