import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { RouterModule } from '@angular/router';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { StudentComponent } from './component/student/student.component';
import { CourseComponent } from './component/course/course.component';
import { TeacherComponent } from './component/teacher/teacher.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DashboardComponent } from './component/dashboard/dashboard.component';
import { ClassComponent } from './component/class/class.component';
import { ForbiddenComponent } from './component/forbidden/forbidden.component';
import { AuthGuard } from './component/auth/auth.guard';
import { AuthInterceptor } from './component/auth/auth.interceptor';
import { InstituteLoginComponent } from './component/institute-login/institute-login.component';
import { RegisterComponent } from './component/register/register.component';
import { PrivilegeComponent } from './component/privilege/privilege.component';
import { QualificationComponent } from './component/qualification/qualification.component';
import { DepartmentComponent } from './component/department/department.component';
import { EmployeePersonalComponent } from './component/employee-personal/employee-personal.component';
import { EmployeeOfficialComponent } from './component/employee-official/employee-official.component';
import { CalendarComponent } from './component/calendar/calendar.component';
import { NgSelectModule } from '@ng-select/ng-select';
import { DesignationComponent } from './component/designation/designation.component';


@NgModule({
  declarations: [
    AppComponent,
    StudentComponent,
    CourseComponent,
    TeacherComponent,
    DashboardComponent,
    ClassComponent,
    ForbiddenComponent,
    InstituteLoginComponent,
    RegisterComponent,
    PrivilegeComponent,
    QualificationComponent,
    DepartmentComponent,
    EmployeePersonalComponent,
    EmployeeOfficialComponent,
    CalendarComponent,
    DesignationComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    NgbModule,
    NgSelectModule,
    RouterModule,
    ReactiveFormsModule
  ],
  providers: [
    AuthGuard,
    {
      provide:HTTP_INTERCEPTORS,
      useClass:AuthInterceptor,
      multi:true
    }],
  bootstrap: [AppComponent]
})
export class AppModule { }
