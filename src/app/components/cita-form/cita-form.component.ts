import { Component, EventEmitter, OnInit, Input, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonInput, IonItem, IonLabel, IonButton, IonTextarea } from '@ionic/angular/standalone';
import { Cita } from 'src/app/models/cita.model';

@Component({
  selector: 'app-cita-form',
  templateUrl: './cita-form.component.html',
  styleUrls: ['./cita-form.component.scss'],
  standalone: true,
  imports: [ReactiveFormsModule, IonInput, IonItem, IonLabel, IonButton,
     IonTextarea]
})

export class CitaFormComponent {

  @Input() cita?: Cita;
  @Output() citaSubmitted = new EventEmitter<Cita>();

  citaForm = new FormGroup({
    text: new FormControl('', [Validators.required, Validators.minLength(5)]),
    autor: new FormControl('', [Validators.required, Validators.minLength(2)])
  })

  ngOnInit() {
    if (this.cita) {
      this.citaForm.patchValue({
        text: this.cita.text,
        autor: this.cita.autor
      });
    }
  }

  onSubmit() {
    if (this.citaForm.valid) {
      const citaData: Cita = {
        ...this.cita,
        text: this.citaForm.value.text!,
        autor: this.citaForm.value.text!
      };
      this.citaSubmitted.emit(citaData);
      this.citaForm.reset();
    }
  }
}