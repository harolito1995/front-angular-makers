import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoanService } from '../../../core/services/loan.service';

@Component({
  selector: 'app-loan-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './loan-form.html',
  styleUrl: './loan-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoanForm {

  private fb = inject(FormBuilder);
  private loanService = inject(LoanService);

  form = this.fb.nonNullable.group({
    amount: [0, [Validators.required, Validators.min(1)]],
    term: [0, [Validators.required, Validators.min(1)]],
    userId: [1, Validators.required]
  });

  save() {

    if (this.form.invalid) return;

    this.loanService.createLoan(this.form.getRawValue())
      .subscribe(() => {

        this.loanService.loadLoans();

        this.form.reset({
          amount: 0,
          term: 0,
          userId: 1
        });

      });

  }
}
