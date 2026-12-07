import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { Confservice } from '../../Services/confservice';

// validateur d'un champ : la date ne doit pas être dans le passé
const futureDateValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  if (!control.value) {
    return null; // le cas « vide » est géré par Validators.required
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return new Date(control.value) < today ? { pastDate: true } : null;
};

// validateur du groupe : compare deux champs entre eux
const participantsValidator: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
  const max = group.get('maxParticipants')?.value;
  const nb = group.get('nbParticipants')?.value;

  if (max === null || nb === null) {
    return null;
  }

  return nb > max ? { participantsExceed: true } : null;
};

@Component({
  selector: 'app-add-conference',
  imports: [ReactiveFormsModule],
  templateUrl: './add-conference.html',
  styleUrl: './add-conference.css',
})
export class AddConference {
  private confservice = inject(Confservice);

  categories = this.confservice.categories;
  successMessage: string = '';

  form = new FormGroup(
    {
      title: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(3)],
      }),
      description: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(10)],
      }),
      category: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required],
      }),
      place: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required],
      }),
      date: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, futureDateValidator],
      }),
      maxParticipants: new FormControl<number | null>(null, [
        Validators.required,
        Validators.min(1),
        Validators.max(1000),
      ]),
      nbParticipants: new FormControl<number | null>(0, [Validators.required, Validators.min(0)]),
    },
    { validators: participantsValidator },
  );

  // raccourcis pour le template
  get title() {
    return this.form.controls.title;
  }
  get description() {
    return this.form.controls.description;
  }
  get category() {
    return this.form.controls.category;
  }
  get place() {
    return this.form.controls.place;
  }
  get date() {
    return this.form.controls.date;
  }
  get maxParticipants() {
    return this.form.controls.maxParticipants;
  }
  get nbParticipants() {
    return this.form.controls.nbParticipants;
  }

  onSubmit() {
    // formulaire invalide : on affiche toutes les erreurs et on s'arrête
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    console.log(value);

    this.confservice.addConference({
      title: value.title,
      description: value.description,
      category: value.category,
      place: value.place,
      date: new Date(value.date),
      maxParticipants: value.maxParticipants!,
      nbParticipants: value.nbParticipants!,
    });

    this.successMessage = `La conférence « ${value.title} » a été ajoutée à la liste.`;
    this.form.reset({ nbParticipants: 0 });
  }
}