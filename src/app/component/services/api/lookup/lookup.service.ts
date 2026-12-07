import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LookupService {

  constructor(private http: HttpClient) {}

  getNationalities(): Observable<any> {
    return this.http.get<any[]>('http://localhost:8010/api/v1/nationality');
  }

  getDistricts(): Observable<any> {
    return this.http.get<any[]>('http://localhost:8010/api/v1/district');
  }

  getDivisionalSecretriats(): Observable<any> {
    return this.http.get<any[]>('http://localhost:8010/api/v1/divisionalSecretariat');
  }

  getGnDivisions(): Observable<any> {
    return this.http.get<any[]>('http://localhost:8010/api/v1/gnDivision');
  }

  getPoliceStations(): Observable<any> {
    return this.http.get<any[]>('http://localhost:8010/api/v1/policeStation');
  }

  getPollingDivisions(): Observable<any> {
    return this.http.get<any[]>('http://localhost:8010/api/v1/pollingDevision');
  }

  getMohs(): Observable<any> {
    return this.http.get<any[]>('http://localhost:8010/api/v1/moh');
  }

  getEmployees(): Observable<any> {
    return this.http.get<any[]>('http://localhost:8010/api/v1/employee');
  }

  getDepartmentStatuses(): Observable<any> {
    return this.http.get<any[]>('http://localhost:8010/api/v1/department/status');
  }
}