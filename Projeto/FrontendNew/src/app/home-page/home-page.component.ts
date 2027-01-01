import { Component, OnInit, HostListener } from '@angular/core';
import { HotelService } from '../hotel.service';
import { Hotel } from 'src/hotel';

@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.css']
})
export class HomePageComponent implements OnInit {
  
  hoteis: Hotel[] = [];
  fotos: string[] = [];
  screenWidth: number;

  constructor(private hotelService: HotelService) {
    this.getScreenSize();
  }

  ngOnInit(): void {
    this.showHoteis();
  }

  @HostListener('window:resize', ['$event'])
  getScreenSize(event?) {
        this.screenWidth = window.innerWidth;
  }

  showHoteis() {
    this.hotelService.getHoteis().subscribe(hoteisList => {
      this.hoteis = hoteisList as Hotel[];
      // Escolhida uma vez so': uma foto aleatoria no template mudaria a cada atualizacao do ecra
      this.fotos = this.hoteis.map(hotel => hotel.fotos[this.generateRandomNumber(hotel.fotos.length)]);
    });
  }

  setHotelNomeId(nome, id){
    sessionStorage.setItem('hotelNome', nome);
    sessionStorage.setItem('hotelAtual', id);
  }

  generateRandomNumber(length){
    return Math.floor(Math.random() * length); 
  }

}
