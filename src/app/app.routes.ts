import { Routes } from '@angular/router';
import { ConferenceList } from './Component/conference-list/conference-list';
import { Friends } from './Component/friends/friends';
import { Notification } from './Component/notification/notification';
import { Profile } from './Component/profile/profile';
import { InscriptionConference } from './Component/inscription-conference/inscription-conference';

const inscriptionChild = [
  { path: 'inscription/:id/:title', component: InscriptionConference },
];

export const routes: Routes = [
  // page par défaut au démarrage
  { path: '', redirectTo: 'accueil', pathMatch: 'full' },

  // pages avec child route : InscriptionConference se charge DANS ConferenceList
  { path: 'accueil', component: ConferenceList, children: inscriptionChild },
  { path: 'confs', component: ConferenceList, children: inscriptionChild },

  // routes statiques
  { path: 'profile', component: Profile },
  { path: 'friends', component: Friends },
  { path: 'notifications', component: Notification },

  // lazy loading : le composant n'est téléchargé que quand on visite /add
  {
    path: 'add',
    loadComponent: () =>
      import('./Component/add-conference/add-conference').then((m) => m.AddConference),
  },

  // route paramétrée accessible aussi directement par l'URL
  { path: 'inscription/:id/:title', component: InscriptionConference },

  // faux path : TOUJOURS EN DERNIER
  { path: '**', redirectTo: 'accueil' },
];