import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { LoanService } from '../../../core/services/loan.service';
import { LoanForm } from '../loan-form/loan-form';

@Component({
  selector: 'app-loan-list',
  standalone: true,
  imports: [LoanForm],
  templateUrl: './loan-list.html',
  styleUrl: './loan-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoanListComponent implements OnInit {

  loanService = inject(LoanService);

  ngOnInit(): void {

    this.loanService.loadLoans();

  }
}
