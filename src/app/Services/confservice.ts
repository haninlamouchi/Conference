import { Injectable } from '@angular/core';
import { Conference } from '../Models/conference';

@Injectable({
  providedIn: 'root',
})
export class Confservice {
  conferences: Conference[] = [
    {
      id: 1,
      title: 'Angular 21 Conference',
      description: 'Signals, control flow natif et composants standalone.',
      date: new Date('2027-11-15T09:00:00'),
      place: 'Tunis',
      maxParticipants: 100,
      nbParticipants: 75, // 25 places restantes -> vert
    },
    {
      id: 2,
      title: 'Signals Workshop',
      description: 'Atelier pratique sur les signals.',
      date: new Date('2027-11-30T14:00:00'),
      place: 'Ariana',
      maxParticipants: 50,
      nbParticipants: 44, // 6 places restantes -> orange
    },
    {
      id: 3,
      title: 'Web Conference',
      description: 'Les nouveautés du développement web.',
      date: new Date('2027-11-20T10:00:00'),
      place: 'Sousse',
      maxParticipants: 80,
      nbParticipants: 80, // complet -> rouge
    },
    {
      id: 4,
      title: 'TypeScript Day',
      description: 'Conférence passée : ne doit pas apparaître.',
      date: new Date('2026-03-10T09:00:00'),
      place: 'Tunis',
      maxParticipants: 50,
      nbParticipants: 30, // passée -> filtrée
    },
  ];
  getConferences(): Conference[] {
    return this.conferences;
  }
  getsize(): number {
    return this.conferences.length;
  }
}