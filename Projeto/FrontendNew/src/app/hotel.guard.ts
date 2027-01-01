import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { HotelService } from './hotel.service';
import { Hotel } from 'src/hotel';

// Descobre o hotel pelo nome que esta' no URL, para os links diretos funcionarem
// (e nao so' depois de clicar num hotel na pagina inicial).
@Injectable({
  providedIn: 'root'
})
export class HotelGuard implements CanActivate {

  constructor(private hotelService: HotelService, private router: Router) { }

  canActivate(route: ActivatedRouteSnapshot): Observable<boolean | UrlTree> {
    return this.hotelService.getHoteis().pipe(map(lista => {
      const hotel = (lista as Hotel[]).find(h => h.nome === route.params.nomeHotel);
      if (!hotel) {
        return this.router.parseUrl('/hoteisPSI');
      }
      sessionStorage.setItem('hotelNome', hotel.nome);
      sessionStorage.setItem('hotelAtual', hotel._id);
      return true;
    }));
  }
}
