import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { Conference } from '../../Models/conference';

@Component({
  selector: 'app-confdetails',
  imports: [DatePipe, RouterLink],
  templateUrl: './confdetails.html',
  styleUrl: './confdetails.css',
})
export class Confdetails {
  conference = input<Conference | null>(null);

  remainingPlaces(conf: Conference): number {
    return conf.maxParticipants - conf.nbParticipants;
  }
}