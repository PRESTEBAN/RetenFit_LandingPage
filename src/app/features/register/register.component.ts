import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  enviado = false;

  registroForm = new FormGroup({
    gymName: new FormControl(''),
    managerName: new FormControl(''),
    email: new FormControl(''),
    whatsappPhone: new FormControl(''),
    activeMembersRange: new FormControl(''),
    password: new FormControl('')
  });
}