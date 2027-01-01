import { Component, OnInit } from '@angular/core';
import { UserService } from '../user.service';
import { User } from 'src/user';
import { FormGroup, FormControl, FormArray, FormBuilder } from "@angular/forms";
import { Router } from '@angular/router';
import { HotelService } from '../hotel.service';
import { CartaoMBService } from '../cartao-mb.service';
import { Hotel } from 'src/hotel';
import { CartaoMB } from 'src/cartaoMB';
import { Reserva } from 'src/reserva';
import { Quarto } from 'src/quarto';
import { calcularPreco, paraInput } from '../reservas.util';

@Component({
  selector: 'app-cliente-reservas',
  templateUrl: './cliente-reservas.component.html',
  styleUrls: ['./cliente-reservas.component.css','editarReserva.css','livro.css']
})
export class ClienteReservasComponent implements OnInit {

  alterarDatas=true;
  cartaoMB: CartaoMB ={
    _id: "",
    numero: "",
    nome: "",
    prazoAno: 0,
    prazoMes: 0,
    cvv: "",
    userEmail: "",
  }
  clienteAtual: User = {
    _id: "",
    nome: "",
    email: "",
    password: "",
    indicativo: "",
    telefone: "",
    nif: "",
    morada: [],
    cartaoMB: [],
    reservas: []
  }
  reserva: Reserva = {
    _id: "",
    userEmail: "",
    emailReserva: "",
    indicativoReserva: "",
    nifReserva: "",
    nomeReserva: "",
    telefoneReserva: "",
    quarto: null,
    morada: null,
    metodoDePagamento: null,
    checkIn: null,
    checkOut: null,
    preco: 0
  }
  atualizarReservaSucesso = false;
  atualizarReservaErro = false;
  precoAntigo = 0;
  precoNovaReserva = 0;
  quartoEdicao: Quarto;
  reservaEdicao: Reserva = {
    _id: "",
    userEmail: "",
    emailReserva: "",
    indicativoReserva: "",
    nifReserva: "",
    nomeReserva: "",
    telefoneReserva: "",
    quarto: null,
    morada: null,
    metodoDePagamento: null,
    checkIn: null,
    checkOut: null,
    preco: 0
  }
  alterarDadosPagamento = false;
  editar = false;
  quartos: Quarto[] = [];
  reservas: Reserva[] = [];
  cartoesUser: CartaoMB[] = [];
  down = [];
  precoFiltro: Number = 0;
  dataFiltro: Date = new Date(1900, 2, 1);
  checkIn: Date = new Date(2000);
  hotel: Hotel;
  filtrar: FormGroup;
  datasForm: FormGroup;
  pagamentoForm: FormGroup;
  checkInNovaReserva= "";
  checkOutNovaReserva= "";
  cartaoId= "";
  message="";
  datasErro= false;
  confirmarCartao = false;

  constructor(
    private userService: UserService,
    private formBuilder: FormBuilder,
    private hotelService: HotelService,
    private cartaoMbService: CartaoMBService
  ) { 
    this.filtrar = this.formBuilder.group({
      precoFiltro: this.formBuilder.control(this.precoFiltro),
      dataFiltro: this.formBuilder.control(""),
    });
    this.datasForm = this.formBuilder.group({
      dataCheckIn: this.formBuilder.control(""),
      dataCheckOut: this.formBuilder.control(""),
    });
  }

  ngOnInit(): void {
    this.getReservas();
    this.getCartoes();
  }

  updateFiltro(formData){
    this.precoFiltro = formData.precoFiltro;
    this.dataFiltro = formData.dataFiltro || new Date(1900, 2, 1);
  }

  dataNice(data){
    if(new Date(data).getTime() >= new Date(this.dataFiltro).getTime()){
      return true;
    }else{
      return false;
    }
  }

  getCartoes(){
    this.cartaoMbService.getCartaoEmail(localStorage.getItem('userAtual')).subscribe(listCartao => {
      this.cartoesUser = listCartao as CartaoMB[];
    });
  }

  changeSucessoReserva(){
    this.atualizarReservaSucesso = !this.atualizarReservaSucesso;
    window.location.href = 'hoteisPSI/' + sessionStorage.getItem('hotelNome')+'/cliente/reservas';
  }

  changeErroReserva(){
    this.atualizarReservaErro = !this.atualizarReservaErro;
    window.location.href = 'hoteisPSI/' + sessionStorage.getItem('hotelNome')+'/cliente/reservas';
  }

  changeDatasErro(){
    this.datasErro = !this.datasErro;
  }

  getReservas(){
    this.userService.getUserReservas(localStorage.getItem('userAtual')).subscribe(listReservas => {
      this.reservas = listReservas as Reserva[];
      for(let i = 0; i < this.reservas.length; i++){
        this.hotelService.getHotelQuarto(this.reservas[i].quarto.quarto).subscribe(results => {
          this.quartos[i] = results;
          this.down[i] = false;
        });
      }
    });
  }

  format(s) {
    return s.toString().replace(/\d{4}(?=.)/g, '$& ');
  }

  showDropdown(i){
    this.down[i] = !this.down[i];
  }

  onItemChangeCMB(valor){
    this.cartaoId = valor;
  }

  confirmarReserva(){
    this.cartaoId = this.reservaEdicao.metodoDePagamento ? this.reservaEdicao.metodoDePagamento._id : "";
    this.updateReserva();
  }

  delete(reserva){
    if(!confirm("Tem a certeza que quer cancelar esta reserva?")){
      return;
    }
    this.userService.apagarReserva(reserva).subscribe(result => {
      if(result.message === "success"){
        this.down = [];
        this.getReservas();
      }else{
        alert("Ocorreu um erro a cancelar a reserva!");
      }
    });
  }

  edit(reserva, quarto){
    this.editar = true;
    this.alterarDatas = true;
    this.confirmarCartao = false;
    this.cartaoId = "";
    this.quartoEdicao = quarto;
    this.precoAntigo = reserva.preco;
    this.reservaEdicao = { ...reserva };
    this.checkInNovaReserva = paraInput(reserva.checkIn);
    this.checkOutNovaReserva = paraInput(reserva.checkOut);
    this.datasForm.setValue({ dataCheckIn: this.checkInNovaReserva, dataCheckOut: this.checkOutNovaReserva });
    this.atualizarPreco();
  }

  fecharEdicao(){
    this.editar = false;
  }

  change(datasValue){
    const checkIn = new Date(datasValue.dataCheckIn);
    const checkOut = new Date(datasValue.dataCheckOut);
    if(checkIn > new Date() && checkIn < checkOut){
      this.reservaEdicao.checkIn = checkIn;
      this.reservaEdicao.checkOut = checkOut;
      this.reservaEdicao.preco = this.precoNovaReserva;
      this.alterarDatas = false;
      this.confirmarCartao = true;
    } else{
      this.datasErro = true;
    }
  }

  mudaCI(data){
    this.checkInNovaReserva = data;
    this.atualizarPreco();
  }

  mudaCO(data){
    this.checkOutNovaReserva = data;
    this.atualizarPreco();
  }

  atualizarPreco(){
    this.precoNovaReserva = calcularPreco(this.quartoEdicao, this.checkInNovaReserva, this.checkOutNovaReserva);
  }

  updateReserva(){
    if(!this.cartaoId){
      alert("Escolha um cartão!");
      return;
    }
    const reserva = {
      ...this.reservaEdicao,
      quarto: this.reservaEdicao.quarto._id,
      // a morada pode entretanto ter sido apagada
      morada: this.reservaEdicao.morada ? this.reservaEdicao.morada._id : undefined,
      metodoDePagamento: this.cartaoId
    };
    this.userService.updateReserva(reserva).subscribe(result => {
      this.editar = false;
      if(result.message === "success"){
        this.atualizarReservaSucesso = true;
      }else{
        this.atualizarReservaErro = true;
      }
    });
  }
}
