import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_KEY } from '../environments';

@Injectable({
  providedIn: 'root'
})
export class Api {
  constructor(public hc:HttpClient){}
  getData(msg:string){
    const headers = {
       Authorization: `Bearer ${API_KEY}`,
       'Content-Type': 'application/json',
    }
    const body = JSON.stringify({
      model: 'qwen/qwen3-30b-a3b-instruct-2507',
      messages: [
        {
          role: 'user',
          content:'Based on natural farming answer me' + msg,
        },
      ],
    });
   return this.hc.post('https://openrouter.ai/api/v1/chat/completions',body,{headers:headers})
  }
}
