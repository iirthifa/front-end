import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HolidayService {

  private baseUrl : string= 'http://localhost:8010/api/v1/holiday';

  constructor(
    private http:HttpClient
  ) { }

  createHoliday(holiday:any,type:any):Observable<any>{
      if(type=='Add'){
        return this.http.post(this.baseUrl,holiday);
      }else{
        return this.http.put(this.baseUrl+"/"+holiday.id,holiday);
    }

  }

  GetAllHolidays():Observable<any>{
    return this.http.get(this.baseUrl);
  }

  GetHolidaysById(ID:any):Observable<any>{
    return this.http.get(this.baseUrl+"/"+ID);
  }

  DeleteHolidayById(ID:any):Observable<any>{
    return this.http.delete(this.baseUrl+"/"+ID)
  }


}
