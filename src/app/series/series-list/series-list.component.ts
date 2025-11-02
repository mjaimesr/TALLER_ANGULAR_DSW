import { Component, OnInit } from '@angular/core';
import { Serie } from '../serie';
import { SeriesService } from '../series.service';

@Component({
  selector: 'app-series-list',
  standalone: false,
  templateUrl: './series-list.component.html',
  styleUrl: './series-list.component.css',
})
export class SeriesListComponent implements OnInit {
  series: Array<Serie> = [];
  selectedSerie?: Serie;

  constructor(private seriesService: SeriesService) {}

  getSeriesList() {
    this.seriesService.getSeries().subscribe((data) => {
      this.series = data;
    });
  }

  ngOnInit() {
    this.getSeriesList();
  }
  
    getAverageSeasons(): number {
    if (this.series.length === 0) return 0;
    const totalSeasons = this.series.reduce((sum, serie) => sum + serie.seasons, 0);
    return parseFloat((totalSeasons / this.series.length).toFixed(2));
  }
  
  onSelectSerie(serie: Serie): void {
    this.selectedSerie = serie;
  }
}
