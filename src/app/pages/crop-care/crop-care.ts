import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChatTextPipe } from '../../chat-text-pipe';
import { Api } from '../../api';

@Component({
  selector: 'app-crop-care',
  imports: [FormsModule,ChatTextPipe],
  templateUrl: './crop-care.html',
  styleUrl: './crop-care.css'
})
export class CropCare {
  inp:string='';
  loading:boolean=false;
  conversion:any[]=[];
  constructor(public api:Api){}
  ask(){
    this.loading=true;
    this.api.getData(this.inp).subscribe((res:any)=>{
      this.loading=false;
      let obj={
        user:this.inp,
        ai:res.choices[0].message.content
      }
      this.conversion.push(obj);
      this.inp='';
    })
  }
}
