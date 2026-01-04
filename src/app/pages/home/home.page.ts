import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonCard,
   IonCardHeader, IonCardTitle, IonCardContent, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { trashOutline, refreshOutline } from 'ionicons/icons';
import { CitaService } from 'src/app/services/cita';
import { Cita } from 'src/app/models/cita.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonCard, IonCardHeader,
     IonCardTitle, IonCardContent, IonIcon, RouterLink, CommonModule, FormsModule]
})
export class HomePage implements OnInit {

  randomCita: Cita | null = null;
  allowDelete: boolean = false; //Esto hay que cambiarlo a settings en la parte 2
  //ojalá los comentarios fueran más brillantes para acordarme
  //se podrán poner anotaciones tipo indice?

  constructor(private citaService: CitaService) {
    addIcons({ trashOutline, refreshOutline });
   }

  ngOnInit() {
    this.loadRandomCita()
  }

  loadRandomCita() {
    this.randomCita = this.citaService.getRandomCita();
  }

  deleteCita() {
    if (this.randomCita?.id && this.allowDelete) {
      this.citaService.deleteCita(this.randomCita.id);
      this.loadRandomCita();
    }
  }
}