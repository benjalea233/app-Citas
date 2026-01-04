import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonList,
   IonItem, IonLabel, IonButton, IonIcon, IonButtons } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { trashOutline } from 'ionicons/icons';
import { CitaService } from 'src/app/services/cita';
import { Cita } from 'src/app/models/cita.model';
import { CitaFormComponent } from 'src/app/components/cita-form/cita-form.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-citas',
  templateUrl: './citas.page.html',
  styleUrls: ['./citas.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule,
     FormsModule, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem,
      IonLabel, IonButton, IonIcon, IonButtons, CitaFormComponent, RouterLink]
})

export class CitasPage implements OnInit {

  citas: Cita[] = [];

  constructor(private citaService: CitaService) {
    addIcons({ trashOutline });
   }

  ngOnInit() {
    this.loadCitas();
  }

  loadCitas() {
    this.citas = this.citaService.getAllCitas();
  }

  addCita(cita: Cita) {
    this.citaService.addCita(cita);
    this.loadCitas();
  }

  deleteCita(id: number) {
    this.citaService.deleteCita(id);
    this.loadCitas();
  }
}
