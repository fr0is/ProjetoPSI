import { Component, OnInit } from '@angular/core';
import { Options, LabelType } from 'ng5-slider';

import { Quarto } from '../../quarto';
import { HotelService } from '../hotel.service';
import { FormGroup, FormControl, FormArray, FormBuilder, Validators } from "@angular/forms";
import { QuartoService } from '../quarto.service';
import { calcularPreco, sobrepoe } from '../reservas.util';


@Component({
  selector: 'app-quartos-pesquisa',
  templateUrl: './quartos-pesquisa.component.html',
  styleUrls: ['./quartos-pesquisa.component.css','./filtroReserva.css']
})
export class QuartosPesquisaComponent implements OnInit {
  quartos: Quarto[] = [];
  quartoInstances: any[][] = [];
  reservaForm: FormGroup;
  datasValidas = true;
  precoFinal = [];
  showPreco = false;
  dataCheckInFalta= false;
  quartosDisponiveis = [];
  minValue: number = 100;
  maxValue: number = 450;
  options: Options = {
    floor: 0,
    ceil: 500,
    step: 50,
    translate: (value: number, label: LabelType): string => {
      switch (label) {
        case LabelType.Low:     
          return value + '€';
        case LabelType.High:
          return value + '€';
        default:
          return '€' + value;
      }
    }
  }
  datasValidasToday = true;
  checkIn = null;
  checkOut = null;

  epoca = 0;
  EpBaixa(){
    this.epoca =1;
  }
  
  EpAlta(){
    this.epoca =0;
  }
  

  constructor(
    private hotelService: HotelService,
    private formBuilder: FormBuilder,
    private quartoService: QuartoService
    ) {
    this.reservaForm = this.formBuilder.group({
      checkInReserva: this.formBuilder.control(this.checkIn),
      checkOutReserva: this.formBuilder.control(this.checkOut),
      quartoReserva: this.formBuilder.control("")
    })
   }

  ngOnInit(): void {
   this.showQuartos();
  }

  showQuartos() {
    this.hotelService.getHotelQuartos(sessionStorage.getItem("hotelAtual")).subscribe(quartoList => {
      this.quartos = quartoList as Quarto[];
      this.quartosDisponiveis = this.quartos.map(quarto => quarto.nrQuartos);
      this.quartos.forEach((quarto, i) => {
        this.quartoService.getInstances(quarto._id).subscribe(listInstances => {
          this.quartoInstances[i] = listInstances as any[];
          this.atualizar();
        });
      });
    });
  }

  setQuarto(quarto){
    localStorage.setItem('quartoR',(quarto.tipo));
  }

  reservar(reservaData){
    this.compareTwoDates();
    if(this.datasValidas && this.checkIn && this.checkOut){
      localStorage.setItem('checkInR',(reservaData.checkInReserva));
      localStorage.setItem('checkOutR',(reservaData.checkOutReserva));
      this.reservaForm.reset();
      window.location.href = 'hoteisPSI/' + sessionStorage.getItem('hotelNome') + '/reservar';
    }
  }

  compareTwoDates(){
    if(new Date(this.reservaForm.controls['checkOutReserva'].value)<=new Date(this.reservaForm.controls['checkInReserva'].value)){
       this.datasValidas = false;
    }else{
      this.datasValidas = true;
    }
  }

  compareDatesToToday(date){
    this.datasValidasToday = new Date(date) > new Date();
    return this.datasValidasToday;
  }

  mudaCheckOut(newDate){
    this.checkOut = null;
    if(newDate && this.compareDatesToToday(newDate)){
      this.datasValidas = !this.checkIn || new Date(newDate) > new Date(this.checkIn);
      if(this.datasValidas){
        this.checkOut = newDate;
        this.dataCheckInFalta = !this.checkIn;
      }
    }
    this.atualizar();
  }

  mudaCheckIn(newDate){
    this.checkIn = null;
    if(newDate && this.compareDatesToToday(newDate)){
      this.datasValidas = !this.checkOut || new Date(newDate) < new Date(this.checkOut);
      if(this.datasValidas){
        this.checkIn = newDate;
        this.dataCheckInFalta = false;
      }
    }
    this.atualizar();
  }

  // Atualiza os precos e os quartos livres para as datas escolhidas
  atualizar(){
    this.showPreco = !!(this.checkIn && this.checkOut);
    if(!this.showPreco){
      this.quartosDisponiveis = this.quartos.map(quarto => quarto.nrQuartos);
      return;
    }
    this.precoFinal = this.quartos.map(quarto => calcularPreco(quarto, this.checkIn, this.checkOut));
    this.quartosDisponiveis = this.quartos.map((quarto, i) => this.quartoInstances[i] ? this.quartoInstances[i].filter(instance =>
      !instance.reservas.some(reserva => sobrepoe(reserva, this.checkIn, this.checkOut))
    ).length : 0);
  }

  changeStateDateErro(){
    this.datasValidas = !this.datasValidas;
  }

  changeStateDateErroToday(){
    this.datasValidasToday = !this.datasValidasToday;
  }

  changeStateDateErroCI(){
    this.dataCheckInFalta = !this.dataCheckInFalta;
  }

}
