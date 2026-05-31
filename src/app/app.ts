import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class AppComponent {

  user = {
    name: '',
    surname: '',
    email: '',
    age: null
  };

  users: any[] = [];

  addUser(form: NgForm) {
    this.users.push({ ...this.user });

    this.user = {
      name: '',
      surname: '',
      email: '',
      age: null
    };

    form.resetForm();
  }
}