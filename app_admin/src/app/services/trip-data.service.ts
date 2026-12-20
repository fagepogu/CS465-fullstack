import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { Trip } from '../models/trip';

@Injectable({ providedIn: 'root' })
export class TripDataService {
  baseUrl = 'http://localhost:3000/api';
  private url = this.baseUrl + '/trips';
  private http = inject(HttpClient);

  login(user: User, password: string) {
    return this.http.post<AuthResponse>(this.baseUrl + '/login', { email: user.email, password });
  }

  getTrips() {
    return this.http.get<Trip[]>(this.url);
  }

  addTrip(trip: Trip) {
    return this.http.post<Trip>(this.url, trip);
  }

  getTrip(code: string) {
    return this.http.get<Trip[]>(this.url + '/' + encodeURIComponent(code));
  }

  updateTrip(trip: Trip, originalCode = trip.code) {
    return this.http.put<Trip>(this.url + '/' + encodeURIComponent(originalCode), trip);
  }

  removeTrip(code: string) {
    return this.http.delete<void>(this.url + '/' + encodeURIComponent(code));
  }
}
