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
    { name: 'Conferences', path: '/confs' },
    { name: 'Friends', path: '/friends' },
    { name: 'Notifications', path: '/notifications' },
    { name: 'Profile', path: '/profile' },
  ];

  get length() {
    return this.confservice.getsize();
  }
}