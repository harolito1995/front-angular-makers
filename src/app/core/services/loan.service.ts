import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Loan } from '../../models/loan.model';

@Injectable({
  providedIn: 'root'
})
export class LoanService {

  private http = inject(HttpClient);

  readonly loans = signal<Loan[]>([]);

  loadLoans() {

    this.http.get<Loan[]>(
      'http://localhost:8080/api/loans'
    ).subscribe(loans => {

      this.loans.set(loans);

    });

  }

  createLoan(loan: Loan) {

    return this.http.post<Loan>(
      'http://localhost:8080/api/loans',
      loan
    );

  }

}