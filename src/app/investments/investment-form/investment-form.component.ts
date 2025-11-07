import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MockPortfolioService } from '../../core/mock-portfolio.service';

@Component({
  selector: 'app-investment-form',
  templateUrl: './investment-form.component.html',
  styleUrls: ['./investment-form.component.scss']
})
export class InvestmentFormComponent {
  reviewMode = false;

  form = this.fb.group({
    assetType: ['', Validators.required],
    quantity: [null, [Validators.required, Validators.min(1)]],
    purchasePrice: [null, [Validators.required, Validators.min(0.01)]],
    purchaseDate: ['', Validators.required]
  });

  constructor(private fb: FormBuilder, private service: MockPortfolioService) {}

  get f() { return this.form.controls; }

  onSubmit() {
    if (this.form.valid) this.reviewMode = true;
    else this.form.markAllAsTouched();
  }

  confirmSubmit() {
    this.service.addInvestment(this.form.value as any);
    this.form.reset();
    this.reviewMode = false;
    alert('Investment added successfully!');
  }
}
