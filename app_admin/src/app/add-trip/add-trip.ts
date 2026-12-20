import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-add-trip',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './add-trip.html',
  styleUrl: './add-trip.css'
})
export class AddTrip {
  private service = inject(TripDataService);
  private router = inject(Router);
  loaded = true;
  error = '';
  saving = false;
  addForm = inject(FormBuilder).nonNullable.group({
    code: ['', Validators.required],
    name: ['', Validators.required],
    nights: [0, [Validators.required, Validators.min(0)]],
    days: [1, [Validators.required, Validators.min(1)]],
    start: ['', Validators.required],
    resort: ['', Validators.required],
    perPerson: [0, [Validators.required, Validators.min(0)]],
    category: ['Beaches', Validators.required],
    image: ['', Validators.required],
    description: ['', Validators.required]
  });

  onSubmit(): void {
    if (this.addForm.invalid || this.saving || !this.loaded) return;
    this.error = '';
    this.saving = true;
    const { nights, days, start, perPerson, ...fields } = this.addForm.getRawValue();
    const trip = {
      ...fields, start: new Date(start), perPerson: perPerson.toFixed(2),
      length: nights + ' nights / ' + days + ' days'
    } as Trip;
    this.service.addTrip(trip).subscribe({
      next: () => { this.router.navigate(['/']); },
      error: error => {
        this.saving = false;
        this.error = error.error?.message ?? 'Unable to save this trip.';
      }
    });
  }
}
