import { Component, inject } from '@angular/core';
import { NgClass, DatePipe, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../Models/conference';
import { Confdetails } from '../confdetails/confdetails';
import { Confservice } from '../../Services/confservice';

@Component({
  
  selector: 'app-conference-list',
  imports: [NgClass, DatePipe, UpperCasePipe, FormsModule, Confdetails],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  // le composant demande le service à Angular (injection de dépendances)
  conferencesSer = inject(Confservice);

  searchText: string = '';
  selectedConference: Conference | null = null;

  // les données viennent maintenant du service
  conferences: Conference[] = this.conferencesSer.conferences;

  // conférences à venir, filtrées par le titre saisi
  get filteredConferences(): Conference[] {
    const now = new Date();
    const search = this.searchText.trim().toLowerCase();

    return this.conferences.filter(
      (c) => c.date > now && c.title.toLowerCase().includes(search)
    );
  }

  remainingPlaces(conf: Conference): number {
    return conf.maxParticipants - conf.nbParticipants;
  }

  register(conf: Conference) {
    if (this.remainingPlaces(conf) > 0) {
      conf.nbParticipants++;
    }
  }

  // Prosit 2 : sélection envoyée au composant enfant
  select(conf: Conference) {
    this.selectedConference = conf;
  }

  closeDetails() {
    this.selectedConference = null;
  }
}