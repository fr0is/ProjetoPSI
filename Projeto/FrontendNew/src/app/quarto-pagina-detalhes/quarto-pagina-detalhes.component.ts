import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HotelService } from '../hotel.service';
import { Quarto } from 'src/quarto';
import { FormGroup, FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-quarto-pagina-detalhes',
  templateUrl: './quarto-pagina-detalhes.component.html',
  styleUrls: ['./quarto-pagina-detalhes.component.css']
})
export class QuartoPaginaDetalhesComponent implements OnInit {

  quarto: Quarto = {
    _id: "",
    servicos:[],
    indice: 0,
    tipo: "",
    nrQuartos: 0,
    precoAlta: 0,
    precoBaixa: 0,
    hotel:"",
    foto:"",
  };
  reservaForm: FormGroup;
  constructor(    
    private route: ActivatedRoute,
    private hotelService: HotelService,
    private formBuilder: FormBuilder,
    ) {
      this.reservaForm = this.formBuilder.group({
        checkInReserva: this.formBuilder.control(null),
        checkOutReserva: this.formBuilder.control(null),
        quartoReserva: this.formBuilder.control("")
      })
     }

  ngOnInit(): void {
    this.showQuarto();
  }

  showQuarto() {
    const id = this.route.snapshot.paramMap.get("id");
    if (id) {
      this.hotelService.getHotelQuarto(id).subscribe(results => {
        this.quarto = results;
      });
    }else{
      alert("Quarto não encontrado");
    }
  }

  reservar(reservaData){
    const checkIn = new Date(reservaData.checkInReserva);
    const checkOut = new Date(reservaData.checkOutReserva);
    if(checkIn < new Date()){
      alert("A data de check-in não pode ser anterior ou igual à data atual!");
    }else if(checkOut <= checkIn){
      alert("A data de check-out tem de ser depois da data de check-in!");
    }else{
      localStorage.setItem('quartoR', this.quarto.tipo);
      localStorage.setItem('checkInR',(reservaData.checkInReserva));
      localStorage.setItem('checkOutR',(reservaData.checkOutReserva));
      window.location.href = 'hoteisPSI/' + sessionStorage.getItem('hotelNome') + '/reservar';
    }
  }

}
