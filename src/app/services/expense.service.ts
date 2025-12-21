import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ExpenseService {

  private baseUrl = 'http://localhost:8080/api/expenses';

  constructor(private http: HttpClient) {}

  // ➕ ADD EXPENSE
  addExpense(expense: any): Observable<any> {
    return this.http.post<any>(this.baseUrl, expense);
  }

  // 📅 GET EXPENSES BY MONTH
  getExpenses(month: number, year: number): Observable<any[]> {
    const params = new HttpParams()
      .set('month', month.toString()) // 🔴 important
      .set('year', year.toString());  // 🔴 important

    return this.http.get<any[]>(this.baseUrl, { params });
  }

  // ✏️ UPDATE EXPENSE
  updateExpense(id: number, expense: any): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/${id}`, expense);
  }

  // 🗑️ DELETE EXPENSE
  deleteExpense(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  // ⬇️ DOWNLOAD EXCEL
  downloadExcel(month: number, year: number) {
  return this.http.get(
    `${this.baseUrl}/download`,
    {
      params: { month, year },
      responseType: 'blob'
    }
  );
}

sendEmailReport(month: number, year: number, email: string) {
  return this.http.post(
    `${this.baseUrl}/email?month=${month}&year=${year}&email=${email}`,
    {}
  );
}

saveReportEmail(email: string) {
  return this.http.post(
    'http://localhost:8080/api/users/report-email',
    null,
    { params: { reportEmail: email } }
  );
}

}
