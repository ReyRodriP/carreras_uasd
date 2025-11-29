import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { User } from '../interfaces/user';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserServices {
  private AppUrl: string
  private ApiUrl: string
  constructor(private Http: HttpClient) {
    this.AppUrl = environment.apiUrl
    this.ApiUrl = 'api/user'
  }

  signIn(user: User): Observable<any>{
    return this.Http.post(`${this.AppUrl}${this.ApiUrl}/register`, user)
  }

  logIn(user: User): Observable<string>{
    return this.Http.post<string>(`${this.AppUrl}${this.ApiUrl}/logIn`, user)
  }
}

