import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class ExpenseService {

   // ✅ SAFE: readonly constants
  private readonly BASE_URL = `${environment.apiUrl}/api/expenses`;
  private readonly USER_URL = `${environment.apiUrl}/api/users`;

  constructor(private http: HttpClient) {}

  // ➕ ADD EXPENSE
  addExpense(expense: any): Observable<any> {
    return this.http.post<any>(this.BASE_URL, expense);
  }

  // 📅 GET EXPENSES BY MONTH
  getExpenses(month: number, year: number): Observable<any[]> {
    const params = new HttpParams()
      .set('month', month.toString()) // 🔴 important
      .set('year', year.toString());  // 🔴 important

    return this.http.get<any[]>(this.BASE_URL, { params });
  }

  // ✏️ UPDATE EXPENSE
  updateExpense(id: number, expense: any): Observable<any> {
    return this.http.put<any>(`${this.BASE_URL}/${id}`, expense);
  }

  // 🗑️ DELETE EXPENSE
  deleteExpense(id: number): Observable<void> {
    return this.http.delete<void>(`${this.BASE_URL}/${id}`);
  }

  // ⬇️ DOWNLOAD EXCEL
  downloadExcel(month: number, year: number) {
  return this.http.get(
    `${this.BASE_URL}/download`,
    {
      params: { month, year },
      responseType: 'blob'
    }
  );
}

sendEmailReport(month: number, year: number, email: string) {
  return this.http.post(
    `${this.BASE_URL}/email?month=${month}&year=${year}&email=${email}`,
    {}
  );
}

saveReportEmail(email: string) {
  return this.http.post(
    `${this.USER_URL}/report-email`,
    null,
    { params: { reportEmail: email } }
  );
}

}
