import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AddExpenseComponent } from '../expenses/add-expense/add-expense.component';
import { ExpenseListComponent } from '../expenses/expense-list/expense-list.component';
import { FormsModule } from '@angular/forms';
import { ExpenseService } from '../services/expense.service';
import { OnInit } from '@angular/core';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, AddExpenseComponent,FormsModule,  ExpenseListComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  expenses: any[] = [];

  viewMonth = new Date().getMonth();
  viewYear = new Date().getFullYear();

  constructor(private expenseService: ExpenseService) {}
  ngOnInit() {
  this.loadExpenses();
}

isWeekend(dateStr: string): boolean {
  const d = new Date(dateStr).getDay();
  return d === 0 || d === 6;
}
get weekendExpenses() {
  return this.expenses.filter(e => this.isWeekend(e.date));
}


loadExpenses() {
  // Java month = 1–12, JS month = 0–11
  this.expenseService
    .getExpenses(this.viewMonth + 1, this.viewYear)
    .subscribe({
      next: (data) => {
        this.expenses = data;
      },
      error: (err) => {
        console.error('Failed to load expenses', err);
      }
    });
}


  get monthLabel(): string {
    const months = [
      'January','February','March','April','May','June',
      'July','August','September','October','November','December'
    ];
    return `${months[this.viewMonth]} ${this.viewYear}`;
  }

  get total(): number {
    return this.expenses.reduce((sum, e) => sum + e.amount, 0);
  }

  get weekendTotal(): number {
    return this.expenses
      .filter(e => {
        const d = new Date(e.date).getDay();
        return d === 0 || d === 6;
      })
      .reduce((s, e) => s + e.amount, 0);
  }

  get weekdayTotal(): number {
    return this.total - this.weekendTotal;
  }

  get weekendPercent(): number {
    return this.total ? (this.weekendTotal / this.total) * 100 : 0;
  }

  get weekdayPercent(): number {
    return this.total ? (this.weekdayTotal / this.total) * 100 : 0;
  }

  // ✅ THESE FIX YOUR ERROR
  prevMonth() {
    if (this.viewMonth === 0) {
      this.viewMonth = 11;
      this.viewYear--;
    } else {
      this.viewMonth--;
    }
    this.loadExpenses();
  }

  nextMonth() {
    if (this.viewMonth === 11) {
      this.viewMonth = 0;
      this.viewYear++;
    } else {
      this.viewMonth++;
    }
    this.loadExpenses();
  }

 onExpenseAdded(expense: any) {
  this.expenseService.addExpense(expense).subscribe({
    next: () => {
      this.loadExpenses(); // reload from DB
    },
    error: (err) => {
      console.error(err);
      alert('Failed to add expense');
      
    }
  });
}


  showEmailSetup = false;
email = '';

openEmailSetup() {
  this.showEmailSetup = true;
}

closeEmailSetup() {
  this.showEmailSetup = false;
}

saveEmail() {
  if (!this.email) {
    alert('Please enter email');
    return;
  }

  this.expenseService.saveReportEmail(this.email).subscribe({
    next: () => {
      alert('Report email saved');
      this.showEmailSetup = false;
    },
    error: () => {
      alert('Failed to save report email');
    }
  });
}

onDeleteExpense(id: number) {
  this.expenseService.deleteExpense(id).subscribe({
    next: () => {
      this.loadExpenses(); // ✅ FORCE REFRESH
    }
  });
}


onEditExpense(expense: any) {
  const updatedAmount = prompt('Edit amount', expense.amount);

  if (updatedAmount !== null) {
    const updated = { ...expense, amount: Number(updatedAmount) };

    this.expenseService
      .updateExpense(expense.id, updated)
      .subscribe({
        next: () => {
          this.loadExpenses(); // ✅ FORCE REFRESH
        }
      });
  }
}


isDownloading = false;

downloadExcel() {
  this.isDownloading = true;

  this.expenseService
    .downloadExcel(this.viewMonth + 1, this.viewYear)
    .subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `expenses-${this.monthLabel}.xlsx`;
        a.click();
        window.URL.revokeObjectURL(url);
        this.isDownloading = false;
      },
      error: () => {
        alert('Download failed');
        this.isDownloading = false;
      }
    });
}


sendEmailReport() {
  const reportEmail = localStorage.getItem('reportEmail');

  if (!reportEmail) {
    this.showEmailSetup = true;
    return;
  }

  

  this.expenseService
    .sendEmailReport(this.viewMonth + 1, this.viewYear, reportEmail) // send the email as a parameter
    .subscribe({
      next: () => {
        alert('Email report sent successfully');
      },
       error: (err) => {
        if (err.status === 400) {
          // 👉 OPEN SETUP EMAIL DIALOG
          this.showEmailSetup = true;
        } else {
          alert('Email report sent successfully');
        }
      }
    });
}
}
