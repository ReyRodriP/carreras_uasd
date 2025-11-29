import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { ToastrService } from 'ngx-toastr';
import { User } from '../../interfaces/user';
import { UserServices } from '../../services/user-services';
import { HttpErrorResponse } from '@angular/common/http';
import { Errors } from '../../services/errors';


@Component({
  selector: 'app-register',
  imports: [RouterLink, FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register implements OnInit{
  name: string = '';
  lastname: string = '';
  credential: string = '';
  email: string = '';
  password: string = '';
  repeatPassword:string = '';

  constructor(private toast: ToastrService, private _userService: UserServices, private router: Router, private _errorService: Errors){}
  ngOnInit(): void {
    
  }

  addUser(){
    if(this.name == '' || this.lastname == '' || this.credential == '' || this.email == '' || this.password == '' || this.repeatPassword == '') {
      this.toast.error("Todos los campos son obligatorios", "Error");
      return
    } 

    if(this.password != this.repeatPassword) {
      this.toast.warning('Claves diferentes', "Warning")
    }

    const user: User = {
      name: this.name,
      lastname: this.lastname,
      email: this.email,
      password: this.password,
      credential: this.credential
    }

    this._userService.signIn(user).subscribe({
      next: (v) => {
          this.toast.success(`Hola ${this.name}`)
          this.router.navigate(['/login'])
      },
      error: (e: HttpErrorResponse) => {
        this._errorService.messageError(e)
      },
      complete: () => console.info('complete')
    })

  //   this._userService.signIn(user).subscribe(data => {
  //     this.toast.success(`Hola ${this.name}`)
  //   }, (event: HttpErrorResponse) => {
  //     if(event.error.msg) {
  //       this.toast.error("Error al crear usuario", "Error")
  //     } else {
  //       this.toast.error("Existe un error en el servidor", "Error")
  //     }
      
  //   }
  // )
  }
}
