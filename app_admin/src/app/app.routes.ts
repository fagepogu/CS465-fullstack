import { inject } from '@angular/core';
import { CanActivateFn, Router, Routes } from '@angular/router';
import { AddTrip } from './add-trip/add-trip';
import { TripListing } from './trip-listing/trip-listing';
import { EditTrip } from './edit-trip/edit-trip';
import { Login } from './login/login';
import { AuthenticationService } from './services/authentication.service';

const staffOnly: CanActivateFn = () => inject(AuthenticationService).isLoggedIn() ||
  inject(Router).createUrlTree(['/login']);

export const routes: Routes = [
  { path: 'add-trip', component: AddTrip, canActivate: [staffOnly] },
  { path: 'edit-trip/:tripCode', component: EditTrip, canActivate: [staffOnly] },
  { path: 'login', component: Login },
  { path: '', component: TripListing, pathMatch: 'full', canActivate: [staffOnly] },
  { path: '**', redirectTo: '' }
];
