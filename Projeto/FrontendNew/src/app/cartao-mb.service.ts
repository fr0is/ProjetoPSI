import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { CartaoMB } from 'src/cartaoMB';

@Injectable({
  providedIn: 'root'
})
export class CartaoMBService {

  baseUrl = environment.apiUrl;
  usersUrl = this.baseUrl + 'users/';
  createUrl = this.usersUrl + 'cartao/create';
  updateUrl = this.usersUrl + 'update';

  constructor(private http: HttpClient) { }

  createCartao(cartao: CartaoMB) {
    return this.http.post<{ message: string }>(this.createUrl, cartao);
  }

  getCartao(id){
    const url = this.usersUrl + 'reserva/' + id;
    return this.http.get<CartaoMB>(url);
  }

  getCartaoEmail(email){
    const url = this.usersUrl + email + '/cartoes';
    return this.http.get(url);
  }

  apagarCartao(cartaoMB: CartaoMB){
    const url = this.usersUrl + 'cartao/delete';
    return this.http.post<{message: string}>(url, cartaoMB);
  }

}