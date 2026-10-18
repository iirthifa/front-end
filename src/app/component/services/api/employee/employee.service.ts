import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private baseUrl : string= 'http://localhost:8010/api/v1/employee';

  constructor(
    private http:HttpClient
  ) { }

  createEmployee(employee:any,type:any):Observable<any>{
      const body = this.clean(employee);
      if(type=='Add'){
        return this.http.post(this.baseUrl,body);
      }else{
        return this.http.put(this.baseUrl+"/"+body.id,body);
    }

  }

  private readonly blankDates = new Set(['dob', 'doj', 'doc', 'dot', 'lastWorkDate']);
  private readonly blankNumbers = new Set([
    'childrenCount', 'distanceToPollingCenter', 'basicSalary', 'allowedOtHrs', 'attendanceBonus'
  ]);

  private clean(source: any): any {
    const body: any = {};
    Object.keys(source || {}).forEach(key => {
      const value = source[key];
      if (value === undefined || value === null) {
        return;
      }
      if (value === '' && (this.blankDates.has(key) || this.blankNumbers.has(key))) {
        return;
      }
      if (value === '' && typeof value === 'string' && key.toLowerCase().endsWith('serialid')) {
        return;
      }
      body[key] = value;
    });
    return body;
  }

  GetAllEmployees():Observable<any>{
    return this.http.get(this.baseUrl);
  }

  GetEmployeesById(ID:any):Observable<any>{
    return this.http.get(this.baseUrl+"/"+ID);
  }

  DeleteEmployeeById(ID:any):Observable<any>{
    return this.http.delete(this.baseUrl+"/"+ID)
  }


}
