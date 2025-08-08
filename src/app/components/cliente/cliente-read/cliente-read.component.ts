import { Component, OnInit } from '@angular/core';
import { ClienteService } from '../clientes.service';
import { ClienteDTO } from '../clienteDTO.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cliente-read',
  templateUrl: './cliente-read.component.html',
  styleUrls: ['./cliente-read.component.css']
})
export class ClienteReadComponent implements OnInit {

  clientes: ClienteDTO[] = [];
  displayedColumns = [
    'cliId',
    'cliNome',
    'cliCpf',
    'conEmail',
    'conCelular',
    'conTelefoneComercial',
    'endRua',
    'endNumero',
    'endCidade',
    'endCep',
    'endEstado',
    'action'
  ];

  constructor(private clienteService: ClienteService, private router: Router) {}

  ngOnInit(): void {
    this.loadClientes();
  }

  loadClientes(): void {
    this.clienteService.read().subscribe(clientes => {
      this.clientes = clientes;
    });
  }

  novoCliente(): void {
    this.router.navigate(['/clientes/create']);
  }
}
