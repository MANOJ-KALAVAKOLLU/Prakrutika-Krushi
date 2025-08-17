import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-weather',
  imports: [FormsModule],
  templateUrl: './weather.html',
  styleUrl: './weather.css'
})
export class Weather {
  city: string = '';
  apiKey: string = '7c9b948165ce447cd063a7729a530ae9';
  coord: any = '';
  weather: any = '';
  main: any = '';
  wind: any = '';
  sys: any = '';
  name: string = '';
  d:boolean=false;
  constructor(public hc: HttpClient) {}

  get() {
    this.d=true
    this.hc.get(`https://api.openweathermap.org/data/2.5/weather?q=${this.city}&appid=${this.apiKey}&units=metric`)
      .subscribe((res: any) => {
        this.coord = res.coord;
        this.weather = res.weather;
        this.main = res.main;
        this.wind = res.wind;
        this.sys = res.sys;
        this.name = res.name;
        this.city='';
      });
    }
}
