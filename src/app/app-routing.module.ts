import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LoginComponent } from './components/login/login.component';

import { ProductReadComponent } from './components/product/product-read/product-read.component';
import { ProductCreateComponent } from './components/product/product-create/product-create.component';
import { ProductUpdateComponent } from './components/product/product-update/product-update.component';

import { ClienteReadComponent } from './components/cliente/cliente-read/cliente-read.component';
import { ClienteCreateComponent } from './components/cliente/cliente-create/cliente-create.component';
import { ClienteUpdateComponent } from './components/cliente/cliente-update/cliente-update.component';

import { FornecedorReadComponent } from './components/fornecedor/fornecedor-read/fornecedor-read.component';
import { FornecedorCreateComponent } from './components/fornecedor/fornecedor-create/fornecedor-create.component';
import { FornecedorUpdateComponent } from './components/fornecedor/fornecedor-update/fornecedor-update.component';

import { VendaReadComponent } from './components/venda/venda-read/venda-read.component'; // sem create separado

import { DashboardComponent } from './components/dashboard/dashboard.component';

import { FormaPagamentoReadComponent } from './components/formaPagamento/forma-pagamento-read/forma-pagamento-read.component';
import { FormaPagamentoCreateComponent } from './components/formaPagamento/forma-pagamento-create/forma-pagamento-create.component';
import { FormaPagamentoUpdateComponent } from './components/formaPagamento/forma-pagamento-update/forma-pagamento-update.component';

import { NavComponent } from './components/template/nav/nav.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: NavComponent,
    children: [
      { path: 'home', component: DashboardComponent },

      // Produtos
      { path: 'products', component: ProductReadComponent },
      { path: 'products/create', component: ProductCreateComponent },
      { path: 'products/update/:id', component: ProductUpdateComponent },

      // Clientes
      { path: 'clientes', component: ClienteReadComponent },
      { path: 'clientes/create', component: ClienteCreateComponent },
      { path: 'clientes/update/:id', component: ClienteUpdateComponent },

      // Fornecedores
      { path: 'fornecedores', component: FornecedorReadComponent },
      { path: 'fornecedores/create', component: FornecedorCreateComponent },
      { path: 'fornecedores/update/:id', component: FornecedorUpdateComponent },

      // Forma de Pagamento
      { path: 'fpagamentos', component: FormaPagamentoReadComponent },
      { path: 'fpagamentos/create', component: FormaPagamentoCreateComponent },
      { path: 'fpagamentos/update/:id', component: FormaPagamentoUpdateComponent },

      // Venda - apenas read, com criação embutida
      { path: 'vendas', component: VendaReadComponent },

      // Default
      { path: '', redirectTo: 'home', pathMatch: 'full' },
    ],
  },
  { path: '**', redirectTo: '' }, // fallback para qualquer rota inválida
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
