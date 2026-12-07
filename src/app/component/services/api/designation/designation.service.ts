import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DesignationService {

  private baseUrl : string= 'http://localhost:8010/api/v1/designation';

  constructor( private http:HttpClient ) { }

  createDesignation(designation: any, type: 'Add' | 'Update'): Observable<any> {
    const body = this.clean(designation);
    if (type === 'Add') {
      return this.http.post(this.baseUrl, body);
    }
    return this.http.put(`${this.baseUrl}/${body.desig_serial_id}`, body);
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

  GetAllDesignations(): Observable<any> {
    return this.http.get(this.baseUrl);
  }

  GetDesignationById(ID: any): Observable<any> {
    return this.http.get(`${this.baseUrl}/${ID}`);
  }

  DeleteDesignationById(ID: any): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${ID}`);
  }
}
