import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar,
   IonToggle, IonLabel, IonItem, IonButton, IonButtons } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonContent, IonHeader, IonTitle, IonToolbar, IonToggle,
     IonLabel, IonItem, IonButton, IonButtons, RouterLink]
})

export class SettingsPage {
  allowDeleteInHome: boolean = false;

  saveSettings() {
    //esto después tengo que cambiarlo a preferences
    console.log('configuracion guardada: ', { allowDeleteInHome: this.allowDeleteInHome});
  }
}