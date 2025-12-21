import { Component, EventEmitter, Output, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-expense',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-expense.component.html',
  styleUrls: ['./add-expense.component.css']
})
export class AddExpenseComponent {

  @Input() viewMonth!: number; // 0–11
  @Input() viewYear!: number;

  @Output() expenseAdded = new EventEmitter<any>();

  date = '';
  category = 'Food';
  amount: number | null = null;
  description = '';

  categories = [
    'Food','Transport','Entertainment',
    'Shopping','Bills','Healthcare','Other'
  ];

  /** 🔒 Min & Max date for selected month */
  get minDate(): string {
    return `${this.viewYear}-${String(this.viewMonth + 1).padStart(2, '0')}-01`;
  }

  get maxDate(): string {
    const lastDay = new Date(this.viewYear, this.viewMonth + 1, 0).getDate();
    return `${this.viewYear}-${String(this.viewMonth + 1).padStart(2, '0')}-${lastDay}`;
  }

  addExpense() {
    if (!this.date || this.amount === null) {
      alert('Please enter date and amount');
      return;
    }

    const selectedDate = new Date(this.date);

// 🔥 FORCE UTC DATE (NO TIMEZONE SHIFT)
const yyyy = selectedDate.getFullYear();
const mm = String(selectedDate.getMonth() + 1).padStart(2, '0');
const dd = String(selectedDate.getDate()).padStart(2, '0');

const expense = {
  date: `${yyyy}-${mm}-${dd}`, // ✅ SAFE FORMAT
  category: this.category,
  amount: this.amount,
  description: this.description
};


    this.expenseAdded.emit(expense);

    // reset
    this.date = '';
    this.category = 'Food';
    this.amount = null;
    this.description = '';
  }
}
