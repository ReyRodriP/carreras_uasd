import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { UserServices } from '../../services/user-services';
import { ToastrService } from 'ngx-toastr';
import { User } from '../../interfaces/user';
import { HttpErrorResponse } from '@angular/common/http';
import { Errors } from '../../services/errors';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [RouterLink, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email: string = ''
  password: string = ''

  constructor(
    private _userService: UserServices,
    private toast: ToastrService,
    private router: Router,
    private _errorService: Errors
  ) {}

  logIn() {
     if(this.email == '' || this.password == '') {
      this.toast.error("Todos los campos son obligatorios", "Error");
      return
    } 

    const user: User = {
          email: this.email,
          password: this.password,
    }
    
    this._userService.logIn(user).subscribe({
      next: (token) => {
          console.log(token)
          this.toast.success(`Hola ${this.email}`, 'Bienvenido')
          this.router.navigate(['/home'])
          localStorage.setItem('myToke', token)
      },
      error: (e: HttpErrorResponse) => {
        this._errorService.messageError(e)
      },
    })
  }
}
