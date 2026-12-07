import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgClass, DatePipe, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../Models/conference';
import { Confdetails } from '../confdetails/confdetails';
import { Confservice } from '../../Services/confservice';

@Component({
  selector: 'app-conference-list',
  imports: [NgClass, DatePipe, UpperCasePipe, FormsModule, Confdetails, RouterOutlet],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  conferencesSer = inject(Confservice);

  searchText: string = '';
  selectedConference: Conference | null = null;

  conferences: Conference[] = this.conferencesSer.conferences;

  // conférences à venir, filtrées par le titre saisi
  get filteredConferences(): Conference[] {
    const now = new Date();
    const search = this.searchText.trim().toLowerCase();

    return this.conferences.filter(
      (c) => c.date > now && c.title.toLowerCase().includes(search),
    );
  }

  remainingPlaces(conf: Conference): number {
    return conf.maxParticipants - conf.nbParticipants;
  }

  // inscription seulement : aucune redirection
  register(conf: Conference) {
    if (this.remainingPlaces(conf) > 0) {
      conf.nbParticipants++;
    }
  }

  select(conf: Conference) {
    this.selectedConference = conf;
  }
}