
import { Component, OnInit } from '@angular/core';
import { MockPortfolioService, Investment } from '../../core/mock-portfolio.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {

    investments: Investment[] = [];

  constructor(private portfolio: MockPortfolioService) {}

  ngOnInit(): void {
    this.portfolio.getInvestments().subscribe(data => this.investments = data);
  }
  
}
