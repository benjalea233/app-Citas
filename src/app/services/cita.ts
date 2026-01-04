import { Injectable } from '@angular/core';
import { Cita } from '../models/cita.model'

@Injectable({
  providedIn: 'root',
})

export class CitaService {
  private citas: Cita[] = [
    {
        id: 1, 
        text: "No he encontrado a otro bicho humano más repugnante que aquel parásito que no quiere amar, pero sí ser amado y vivir del amor",
        autor: "Friedrich Nietzsche"
    },
    {
      id: 2,
        text: "Para que el mal triunfe solo se necesita que los hombres buenos no hagan nada",
        autor: "Edmund Burke"
    },
    {
        id: 3,
        text: "En tiempos de tiranía e injusticia, cuando la ley oprime al pueblo, el forajido ocupa su lugar en la historia",
        autor: "Robin Hood (2010)"
    },
    {
        id: 4,
        text: "Bueno es saber algo de las costumbres de otros pueblos, para juzgar las del propio con mejor acierto, y no creer que todo lo que sea contrario a nuestras modas es ridículo y opuesto a la razón, como suelen hacer los que no han visto nada",
        autor: "René Descartes"
    },
    {
        id: 5,
        text: "no tengo por qué estar de acuerdo con lo que pienso",
        autor: "Carlos Caszely"
    },
    {
        id: 6,
        text: "Amo demasiado a mi país para ser nacionalista",
        autor: "Albert Camus"
    },
  ];

  getRandomCita(): Cita {
    const randomIndex = Math.floor(Math.random() * this.citas.length);
    return this.citas[randomIndex];
  }

  getAllCitas(): Cita[] {
    return [...this.citas];
  }

  addCita(cita: Cita): void {
    const newId = this.citas.length > 0 ? Math.max(...this.citas.map(q => q.id || 0)) + 1 : 1;
    this.citas.push({ ...cita, id: newId });
  }

  deleteCita(id: number): void {
    this.citas = this.citas.filter(cita => cita.id !== id);
  }
}