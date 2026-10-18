import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DesignationService {

  private baseUrl : string= 'http://localhost:8010/api/v1/designation';

  constructor(
    private http:HttpClient
  ) { }

  GetAllDesignations():Observable<any>{
    return this.http.get(this.baseUrl);
  }

}
