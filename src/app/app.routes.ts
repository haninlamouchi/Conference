import { Routes } from '@angular/router';
import { ConferenceList } from './Component/conference-list/conference-list';
import { Friends } from './Component/friends/friends';
import { Notification } from './Component/notification/notification';
import { Profile } from './Component/profile/profile';

export const routes: Routes = [
  { path: 'confs', component: ConferenceList },
  { path: 'friends', component: Friends },
  { path: 'notifications', component: Notification },
  { path: 'profile', component: Profile },

];