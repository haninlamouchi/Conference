import { Injectable } from '@angular/core';
import { Conference } from '../Models/conference';

@Injectable({
  providedIn: 'root',
})
export class Confservice {
  // catégories proposées dans le formulaire d'ajout
  categories: string[] = ['Web', 'Mobile', 'IA', 'Cloud', 'DevOps'];

  conferences: Conference[] = [
    {
      id: 1,
      title: 'Angular 21 Conference',
      description: 'Signals, control flow natif et composants standalone.',
      category: 'Web',
      date: new Date('2027-11-15T09:00:00'),
      place: 'Tunis',
      maxParticipants: 100,
      nbParticipants: 75, // 25 places restantes -> vert
    },
    {
      id: 2,
      title: 'Signals Workshop',
      description: 'Atelier pratique sur les signals.',
      category: 'Web',
      date: new Date('2027-11-30T14:00:00'),
      place: 'Ariana',
      maxParticipants: 50,
      nbParticipants: 44, // 6 places restantes -> orange
    },
    {
      id: 3,
      title: 'Web Conference',
      description: 'Les nouveautés du développement web.',
      category: 'Web',
      date: new Date('2027-11-20T10:00:00'),
      place: 'Sousse',
      maxParticipants: 80,
      nbParticipants: 80, // complet -> rouge
    },
    {
      id: 4,
      title: 'TypeScript Day',
      description: 'Conférence passée : ne doit pas apparaître.',
      category: 'Web',
      date: new Date('2026-03-10T09:00:00'),
      place: 'Tunis',
      maxParticipants: 50,
      nbParticipants: 30, // passée -> filtrée
    },
  ];

  getConferences(): Conference[] {
    return this.conferences;
  }

  // nombre de conférences à venir (badge de la navbar)
  getsize(): number {
    const now = new Date();
    return this.conferences.filter((c) => c.date > now).length;
  }

  getById(id: number): Conference | undefined {
    return this.conferences.find((c) => c.id === id);
  }

  // +1 participant ; renvoie false si la conférence est complète ou introuvable
  addParticipant(id: number): boolean {
    const conf = this.getById(id);

    if (!conf || conf.nbParticipants >= conf.maxParticipants) {
      return false;
    }

    conf.nbParticipants++;
    return true;
  }

  // ajout d'une conférence : l'id est généré par le service
  addConference(data: Omit<Conference, 'id'>): void {
    const id = Math.max(0, ...this.conferences.map((c) => c.id)) + 1;
    this.conferences.push({ id, ...data });
  }
}