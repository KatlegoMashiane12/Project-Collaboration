import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { User } from './services/user';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {

  constructor(private User:User){} ////Check this one again if called correctlty 

  user = {
    name: '',
    surname: '',
    email: '',
    age: null
  
  };

  users: any[] = [];

  addUser() {
    this.User.addUser(this.user).subscribe({
      next: (response) => {
        console.log('User saved:', response);
      
    this.users.push({ ...this.user });

    this.user = {
      name: '',
      surname: '',
      email: '',
      age: null
    };
  },
  error: (error) => {
    console.error('Error saving user:', error);
  }
});
}
}