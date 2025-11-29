import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root',
})
export class Errors {
  constructor(private toast: ToastrService) {}

  messageError(e: HttpErrorResponse) {
    console.log('Error capturado:', e); 

    if (e.error && e.error.msg) {
      this.toast.error(e.error.msg, "Error"); 
      return;
    }

    // Si devolvió texto plano o un HTML
    if (typeof e.error === 'string') {
      this.toast.error(e.error, "Error desconocido");
      return;
    }

    // Si no se obtuvo respuesta del servidor
    if (e.status === 0) {
      this.toast.error("No hay conexión con el servidor", "Error de red");
      return;
    }

    // Fallback
    this.toast.error("Ha ocurrido un error inesperado", "Error");
  }
}
