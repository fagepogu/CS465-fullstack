import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-edit-trip',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTrip {
  private service = inject(TripDataService);
  private router = inject(Router);
  private changeDetector = inject(ChangeDetectorRef);
  private code = inject(ActivatedRoute).snapshot.paramMap.get('tripCode') ?? '';
  loaded = false;
  error = '';
  saving = false;
  editForm = inject(FormBuilder).nonNullable.group({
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

  ngOnInit(): void {
    this.service.getTrip(this.code).subscribe({
      next: ([trip]) => {
        if (!trip) {
          this.error = 'Trip not found.';
          this.changeDetector.markForCheck();
          return;
        }
        const length = /(\d+)\s*night.*?(\d+)\s*day/i.exec(trip.length);
        this.editForm.patchValue({
          ...trip, category: trip.category ?? 'Beaches',
          nights: Number(length?.[1] ?? 0), days: Number(length?.[2] ?? 1),
          start: String(trip.start).slice(0, 10), perPerson: Number(trip.perPerson)
        });
        this.loaded = true;
        this.changeDetector.markForCheck();
      },
      error: error => {
        this.error = error.error?.message ?? 'Unable to load this trip.';
        this.changeDetector.markForCheck();
      }
    });
  }
  onSubmit(): void {
    if (this.editForm.invalid || this.saving || !this.loaded) return;
    this.error = '';
    this.saving = true;
    const { nights, days, start, perPerson, ...fields } = this.editForm.getRawValue();
    const trip = {
      ...fields, start: new Date(start), perPerson: perPerson.toFixed(2),
      length: nights + ' nights / ' + days + ' days'
    } as Trip;
    this.service.updateTrip(trip, this.code).subscribe({
      next: () => { this.router.navigate(['/']); },
      error: error => {
        this.saving = false;
        this.error = error.error?.message ?? 'Unable to save this trip.';
        this.changeDetector.markForCheck();
      }
    });
  }
}
