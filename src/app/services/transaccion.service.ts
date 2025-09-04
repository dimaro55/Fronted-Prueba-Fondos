import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Constant } from '../constants/constants';
import { Transaccion } from '../interfaces/transaccion.interface';


@Injectable({
  providedIn: 'root'
})
export class TransaccionService {

  constructor(
    private readonly http: HttpClient
  ) { }


  public obtenerTransacciones():Observable<any>{
    return this.http.get<any>( `${Constant.transaccionPath}`)
  }

  public guardarTransaccion(transaccion: Transaccion): Observable<any> {
    return this.http.post<any>(`${Constant.transaccionPath}`, transaccion);
  }

}
