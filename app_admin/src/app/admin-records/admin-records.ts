import { Component, DestroyRef, inject } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { EMPTY, catchError, switchMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TripDataService } from '../services/trip-data.service';

interface RecordRow {
  _id: string;
  name?: string;
  email?: string;
  tripCode?: string;
  membernumber?: number;
  totalprice?: number;
  createdAt?: string;
}

@Component({
  imports: [CurrencyPipe, DatePipe],
  template: `
    <h1>{{ section }}</h1>
    @if (error) { <p role="alert">{{ error }}</p> }
    @if (section === 'Users') {
      <ul>@for (row of rows; track row._id) { <li>{{ row.name }} · {{ row.email }}</li> }
      @empty { <li>No users to display.</li> }</ul>
    } @else {
      <ul>@for (row of rows; track row._id) {
        <li>{{ row.tripCode }} · Member {{ row.membernumber }} · {{ row.totalprice | currency }} · {{ row.createdAt | date }}</li>
      } @empty { <li>No reservations to display.</li> }</ul>
    }
  `
})
export class AdminRecords {
  private http = inject(HttpClient);
  private data = inject(TripDataService);
  private destroy = inject(DestroyRef);
  section = '';
  error = '';
  rows: RecordRow[] = [];

  constructor() {
    inject(ActivatedRoute).data.pipe(switchMap(data => {
      this.section = data['section'];
      this.rows = [];
      this.error = '';
      return this.http.get<RecordRow[]>(this.data.baseUrl + '/admin/' + this.section.toLowerCase())
        .pipe(catchError(() => {
          this.error = 'Unable to load ' + this.section.toLowerCase() + '.';
          return EMPTY;
        }));
    }), takeUntilDestroyed(this.destroy)).subscribe(rows => { this.rows = rows; });
  }
}
