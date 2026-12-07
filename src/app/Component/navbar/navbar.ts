import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Confservice } from '../../Services/confservice';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private confservice = inject(Confservice);

  links = [
    { name: 'Accueil', path: '/accueil' },
    { name: 'Profil', path: '/profile' },
    { name: 'Conférences', path: '/confs' },
    { name: 'Amis', path: '/friends' },
    { name: 'Notifications', path: '/notifications' },
    { name: 'Ajouter', path: '/add' },
  ];

  get length() {
    return this.confservice.getsize();
  }
}