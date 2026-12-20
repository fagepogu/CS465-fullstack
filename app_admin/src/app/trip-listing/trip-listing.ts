import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';
import { TripCard } from '../trip-card/trip-card';

@Component({
  selector: 'app-trip-listing',
  imports: [FormsModule, RouterLink, TripCard],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css'
})
export class TripListing implements OnInit {
  private service = inject(TripDataService);
  private changeDetector = inject(ChangeDetectorRef);
  readonly removing = new Set<string>();
  trips: Trip[] = [];
  categories = ['Beaches', 'Cruises', 'Mountains'];
  category = 'Beaches';
  query = '';
  page = 1;
  pageSize = 6;
  message = '';

  ngOnInit(): void {
    this.service.getTrips().subscribe({
      next: trips => {
        this.trips = trips;
        this.changeDetector.markForCheck();
      },
      error: () => {
        this.message = 'Unable to load trips.';
        this.changeDetector.markForCheck();
      }
    });
  }

  count(category: string): number {
    return this.trips.filter(trip => (trip.category ?? 'Beaches') === category).length;
  }

  get filtered(): Trip[] {
    const query = this.query.trim().toLowerCase();
    return this.trips.filter(trip => (trip.category ?? 'Beaches') === this.category &&
      [trip.code, trip.name, trip.resort].some(value => value.toLowerCase().includes(query)));
  }

  get visible(): Trip[] {
    const start = (this.page - 1) * this.pageSize;
    return this.filtered.slice(start, start + this.pageSize);
  }

  remove(trip: Trip): void {
    if (this.removing.has(trip._id) || !confirm('Remove ' + trip.name + ' from the trip catalog?')) return;
    this.message = '';
    this.removing.add(trip._id);
    this.service.removeTrip(trip.code).pipe(
      finalize(() => this.removing.delete(trip._id))
    ).subscribe({
      next: () => {
        this.trips = this.trips.filter(item => item._id !== trip._id);
        this.page = Math.min(this.page, Math.max(1, Math.ceil(this.filtered.length / this.pageSize)));
        this.message = trip.name + ' was removed.';
        this.changeDetector.markForCheck();
      },
      error: error => {
        this.message = error.error?.message ?? 'Unable to remove this trip.';
        this.changeDetector.markForCheck();
      }
    });
  }
}
