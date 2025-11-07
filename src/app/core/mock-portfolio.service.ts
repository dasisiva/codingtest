import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Investment {
  id: number;
  assetType: string;
  quantity: number;
  purchasePrice: number;
  purchaseDate: string;
}

@Injectable({ providedIn: 'root' })
export class MockPortfolioService {
  private investments$ = new BehaviorSubject<Investment[]>([]);

  getInvestments(): Observable<Investment[]> {
    return this.investments$.asObservable();
  }

  addInvestment(investment: Investment): void {
    const current = this.investments$.value;
    this.investments$.next([...current, { ...investment, id: current.length + 1 }]);
  }
}
