import { Component } from '@angular/core';
import { UsersService } from '../../services/users.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './create.html'
})
export class CreateComponent {

  name = '';
  email = '';

  constructor(private usersService: UsersService) {}

  createUser() {
    this.usersService.createUser({
      name: this.name,
      email: this.email
    }).subscribe(() => {
      this.name = '';
      this.email = '';
      alert("Usuário criado!");
    });
  }

}