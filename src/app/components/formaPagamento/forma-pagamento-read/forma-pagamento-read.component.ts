import { Component, OnInit } from '@angular/core';
import { FormaPagamentoService } from '../forma-pagamento.service';
import { FormaPagamento } from '../formaPagamento.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forma-pagamento-read',
  templateUrl: './forma-pagamento-read.component.html',
  styleUrls: ['./forma-pagamento-read.component.css']
})
export class FormaPagamentoReadComponent implements OnInit {

  formasPagamento: FormaPagamento[] = [];
  displayedColumns = ['fpgId', 'fpgDescricao', 'action'];

  constructor(
    private formaPagamentoService: FormaPagamentoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadFormasPagamento();
  }

  loadFormasPagamento(): void {
    this.formaPagamentoService.read().subscribe(fpgs => {
      this.formasPagamento = fpgs;
    });
  }

  novaFormaPagamento(): void {
    this.router.navigate(['/fpagamentos/create']);
  }
}
