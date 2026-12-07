import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DepartmentService {

  private baseUrl = 'http://localhost:8010/api/v1/department';

  constructor(private http: HttpClient) {}

  createDepartment(department: any, type: 'Add' | 'Update'): Observable<any> {
    const body = this.clean(department);
    if (type === 'Add') {
      return this.http.post(this.baseUrl, body);
    }
    return this.http.put(`${this.baseUrl}/${body.dept_serial_id}`, body);
  }

  private clean(source: any): any {
    const body: any = {};
    Object.keys(source || {}).forEach(key => {
      const value = source[key];
      if (value !== undefined && value !== null) {
        body[key] = value;
      }
    });
    return body;
  }

  GetAllDepartments(): Observable<any> {
    return this.http.get(this.baseUrl);
  }

  GetDepartmentById(ID: any): Observable<any> {
    return this.http.get(`${this.baseUrl}/${ID}`);
  }

  DeleteDepartmentById(ID: any): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${ID}`);
  }
}