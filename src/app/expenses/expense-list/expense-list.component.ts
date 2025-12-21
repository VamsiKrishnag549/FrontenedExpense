import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-expense-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './expense-list.component.html',
  styleUrls: ['./expense-list.component.css']
})
export class ExpenseListComponent {

  @Input() expenses: any[] = [];
  @Input() monthLabel!: string;


  @Output() deleteExpense = new EventEmitter<number>();
  @Output() editExpense = new EventEmitter<any>();

  onDelete(id: number) {
    this.deleteExpense.emit(id);
  }

  onEdit(expense: any) {
    this.editExpense.emit(expense);
  }
}
