import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ShiftService {

  private baseUrl : string= 'http://localhost:8010/api/v1/shift';

  constructor(
    private http:HttpClient
  ) { }

  GetAllShifts():Observable<any>{
    return this.http.get(this.baseUrl);
  }

}
