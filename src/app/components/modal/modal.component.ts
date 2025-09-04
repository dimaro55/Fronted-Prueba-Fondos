import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClienteService } from 'src/app/services/clientes.service';
import { FondosService } from '../../services/fondos.service';
import { Fondo } from 'src/app/interfaces/fondo.interface';
import { Cliente } from 'src/app/interfaces/cliente.interface';
import { TransaccionService } from 'src/app/services/transaccion.service';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.css']
})
export class ModalComponent implements OnInit {

  @Output() closeModal = new EventEmitter<void>();


  public transaccionForm!: FormGroup;

  public fondos: Fondo[] = [];

  public clientes: Cliente[] = [];
  
  tipoNotificacion = [
    { id: 'EMAIL', name: 'Email' },
    { id: 'SMS', name: 'SMS' },
    { id: 'PUSH', name: 'Notificación Push' }
  ];

   constructor
   (private readonly fb: FormBuilder,
    private readonly transaccionService: TransaccionService,
    private readonly clienteService: ClienteService,
    private readonly FondosService: FondosService

   ) {}

   ngOnInit(): void {
    this.transaccionForm = this.fb.group({
      fundId: ['', Validators.required],
      clientId: ['', Validators.required],
      amount: ['', [Validators.required, Validators.min(1)]],
      methodNotification: ['', Validators.required],
      type: ['VINCULACION']
    });
    this.obtenerClientes();
    this.obtenerFondos();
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

  guardar(): void {
     this.transaccionService.guardarTransaccion(this.transaccionForm.value).subscribe(
      {
        next: (data: any)=>{
          this.closeModal.emit();
        }
      }
    )
   
  }
}
