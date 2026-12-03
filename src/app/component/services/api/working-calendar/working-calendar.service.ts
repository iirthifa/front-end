import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WorkingCalendarService {

  private baseUrl : string= 'http://localhost:8010/api/v1/workingCalendar';

  constructor(
    private http:HttpClient
  ) { }

  createWorkingCalendar(day:any,type:any):Observable<any>{
      if(type=='Add'){
        return this.http.post(this.baseUrl,day);
      }else{
        return this.http.put(this.baseUrl+"/"+day.id,day);
    }

  }

  GetAllWorkingCalendars():Observable<any>{
    return this.http.get(this.baseUrl);
  }

}
