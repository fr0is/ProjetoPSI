import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class QuartoService {

  baseUrl = environment.apiUrl;
  quartosUrl = this.baseUrl + 'quartos';
  instanceUrl = this.baseUrl + 'quartoInstance/';

  constructor(private http: HttpClient) { }

  getQuartos() {
    return this.http.get(this.quartosUrl);
  }

  getInstances(id){
    const url = this.instanceUrl + id;
    return this.http.get(url);
  }

}