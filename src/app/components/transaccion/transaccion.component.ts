import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Cliente } from 'src/app/interfaces/cliente.interface';
import { Fondo } from 'src/app/interfaces/fondo.interface';
import { Transaccion } from 'src/app/interfaces/transaccion.interface';
import { ClienteService } from 'src/app/services/clientes.service';
import { FondosService } from 'src/app/services/fondos.service';
import { TransaccionService } from 'src/app/services/transaccion.service';



@Component({
  selector: 'app-transaccion',
  templateUrl: './transaccion.component.html',
  styleUrls: ['./transaccion.component.css']
})
export class TransaccionComponent implements OnInit {

  public showModal: boolean = false;

public transacciones: Transaccion[] = [];
 fondos: Fondo[] = [];
 clientes: Cliente[] = [];

constructor
  (
  private readonly transaccionService: TransaccionService,
  private readonly clienteService: ClienteService,
  private readonly FondosService: FondosService
  ) {}


  ngOnInit(): void {
    this.obtenerTransacciones();
    this.obtenerClientes();
    this.obtenerFondos();

  }

  public obtenerTransacciones(){
    this.transaccionService.obtenerTransacciones().subscribe(
      {
        next: (data: any)=>{
          this.transacciones = data;
        }
      }
    )
  }

    public obtenerClientes(){
     this.clienteService.obtenerClientes().subscribe(
      {
        next: (data: any)=>{
          this.clientes = data;
        }
      }
    )
  }

    public obtenerFondos(){
     this.FondosService.obtenerFondos().subscribe(
      {
        next: (data: any)=>{
          this.fondos = data;
        }
      }
    )
  }

  public obtenerClientePorId(id:string):any{
    return this.clientes.find(cliente => cliente.id === id);
  }

  public obtenerFondoPorId(id:string):any{
    return this.fondos.find(fondo => fondo.id === id);
  }

  openModal(){
    this.showModal = true;
  }

  closeModal(){
    this.showModal = false;
    this.obtenerTransacciones();
  }

}
