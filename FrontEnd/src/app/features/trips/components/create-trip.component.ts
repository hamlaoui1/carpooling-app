
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { TripService } from '../../../core/services/trip.service';
import { AuthService } from '../../../core/services/auth.service';
import { CreateTripRequest } from '../../../core/models/trip.model';
import { VehicleService, Vehicle } from '../../../core/services/vehicle.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-create-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './create-trip.component.html',
  styleUrl: './create-trip.component.css'
})
export class CreateTripComponent implements OnInit {
  tripForm!: FormGroup;
  loading = signal(false);
  loadingVehicles = signal(false);
  vehicles = signal<Vehicle[]>([]);
  currentUser = signal<any>(null);

  minDateTime: string = '';
  isEditing = signal(false);
  tripId = signal<number | null>(null);

  constructor(
    private fb: FormBuilder,
    private tripService: TripService,
    private vehicleService: VehicleService,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    // Get current user for role check
    const user = this.authService.getCurrentUser();
    this.currentUser.set(user);

    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    this.minDateTime = now.toISOString().slice(0, 16);

    this.tripForm = this.fb.group({
      villeDepart: ['', Validators.required],
      villeArrivee: ['', Validators.required],
      dateHeure: ['', Validators.required],
      voitureId: ['', Validators.required],
      placesDisponibles: [1, [Validators.required, Validators.min(1)]],
      prixParPlace: [0, [Validators.required, Validators.min(0)]]
    });

    this.loadUserVehicles();

    // Check for edit mode
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditing.set(true);
      this.tripId.set(+id);
      this.loadTripDetails(+id);
    }
  }

  loadTripDetails(id: number): void {
    this.loading.set(true);
    this.tripService.getTripById(id).subscribe({
      next: (trip) => {
        this.tripForm.patchValue({
          villeDepart: trip.villeDepart,
          villeArrivee: trip.villeArrivee,
          dateHeure: trip.dateHeure,
          placesDisponibles: trip.placesDisponibles,
          prixParPlace: trip.prixParPlace,
          voitureId: trip.voiture?.id
        });
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error loading trip', err);
        this.toastr.error('Failed to load trip details', 'Error');
        this.loading.set(false);
      }
    });
  }

  loadUserVehicles(): void {
    this.loadingVehicles.set(true);
    const currentUser = this.authService.getCurrentUser();

    if (!currentUser) {
      this.loadingVehicles.set(false);
      return;
    }

    this.vehicleService.getAllVehicles().subscribe({
      next: (vehicles) => {
        const myVehicles = vehicles.filter(v => v.conducteur?.id === currentUser.id);
        this.vehicles.set(myVehicles);
        this.loadingVehicles.set(false);
      },
      error: (error) => {
        console.error('Load vehicles error:', error);
        this.toastr.error('Failed to load vehicles', 'Error');
        this.loadingVehicles.set(false);
      }
    });
  }

  get villeDepart() { return this.tripForm.get('villeDepart')!; }
  get villeArrivee() { return this.tripForm.get('villeArrivee')!; }
  get dateHeure() { return this.tripForm.get('dateHeure')!; }
  get voitureId() { return this.tripForm.get('voitureId')!; }
  get placesDisponibles() { return this.tripForm.get('placesDisponibles')!; }
  get prixParPlace() { return this.tripForm.get('prixParPlace')!; }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.tripForm.get(fieldName);
    return field ? (field.invalid && (field.dirty || field.touched)) : false;
  }

  onSubmit(): void {
    if (this.tripForm.invalid) {
      Object.keys(this.tripForm.controls).forEach(key => {
        this.tripForm.get(key)?.markAsTouched();
      });
      this.toastr.warning('Please fill in all required fields correctly.', 'Invalid Form');
      return;
    }

    this.loading.set(true);

    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) {
      this.toastr.error('User not authenticated', 'Error');
      this.loading.set(false);
      return;
    }

    const formValue = this.tripForm.value;
    const tripData: any = {
      villeDepart: formValue.villeDepart,
      villeArrivee: formValue.villeArrivee,
      dateHeure: formValue.dateHeure + ':00',
      placesDisponibles: formValue.placesDisponibles,
      prixParPlace: formValue.prixParPlace,
      voitureId: parseInt(formValue.voitureId)
    };

    const request = this.isEditing()
      ? this.tripService.updateTrip(this.tripId()!, tripData)
      : this.tripService.createTrip(tripData);

    request.subscribe({
      next: (trip) => {
        this.loading.set(false);
        const msg = this.isEditing() ? 'Trip updated successfully!' : 'Trip created successfully!';
        this.toastr.success(msg, 'Success');
        setTimeout(() => {
          this.router.navigate(['/trips/my-trips']);
        }, 2000);
      },
      error: (error: any) => {
        this.loading.set(false);
        const message = error.error?.message || error.error || (this.isEditing() ? 'Failed to update trip.' : 'Failed to create trip.');
        this.toastr.error(message, 'Error');
        console.error('Trip operation error:', error);
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/dashboard']);
  }
}
