import { Component, input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule , Validators} from '@angular/forms';

@Component({
  selector: 'app-inscription-conference',
  imports: [ReactiveFormsModule],
  templateUrl: './inscription-conference.html',
  styleUrl: './inscription-conference.css',
})
export class InscriptionConference {
  // les noms doivent être identiques aux paramètres de la route (:id et :title)
  params = input.required<string>()
  inscriptionForm = new FormGroup({
    name: new FormControl('',[Validators.required, Validators.minLength(3)]),
    email: new FormControl('',[Validators.required, Validators.email]),

  });
  get name() {
    return this.inscriptionForm.get('name');
  }
  get email() {
    return this.inscriptionForm.get('email');
  }
  showForm() {
    console.log(this.inscriptionForm.value);
  }
}