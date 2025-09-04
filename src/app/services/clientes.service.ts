import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Constant } from '../constants/constants';


@Injectable({
  providedIn: 'root'
})
export class ClienteService {

  constructor(
    private readonly http: HttpClient
  ) { }


  public obtenerClientes():Observable<any>{
      return this.http.get<any>( `${Constant.clientePath}`)
  }
}
