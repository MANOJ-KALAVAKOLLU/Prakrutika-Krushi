import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { CropPlan } from './pages/crop-plan/crop-plan';
import { CropCare } from './pages/crop-care/crop-care';
import { Weather } from './pages/weather/weather';
import { Paddy } from './crops/paddy/paddy';
import { GroundNut } from './crops/ground-nut/ground-nut';
import { GreenGram } from './crops/green-gram/green-gram';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'crop-plan',component:CropPlan,children:[
        {path:'paddy',component:Paddy},
        {path:'ground-nut',component:GroundNut},
        {path:'green-gram',component:GreenGram}
    ]},
    {path:'crop-care',component:CropCare},
    {path:'weather',component:Weather}
];
