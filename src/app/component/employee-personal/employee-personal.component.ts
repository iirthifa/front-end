import { Component, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import {
  BLOOD_GROUP_OPTIONS,
  EmployeeRepresentation,
  GENDER_OPTIONS,
  MARITAL_STATUS_OPTIONS,
  PARENT_STATUS_OPTIONS,
  TITLE_OPTIONS
} from '../services/api/module/employee-representation';
import { EmployeeService } from '../services/api/employee/employee.service';
import swal from 'sweetalert';

@Component({
  selector: 'app-employee-personal',
  templateUrl: './employee-personal.component.html',
  styleUrls: ['./employee-personal.component.scss']
})
export class EmployeePersonalComponent {

  @ViewChild('personalFormModal') personalFormModal!: TemplateRef<any>;
  private modalRef?: NgbModalRef;

  employeeObj: EmployeeRepresentation = {};
  employees: Array<any> = [];
  searchText = '';

  type: string;
  isEditEmployee = false;

  titles = TITLE_OPTIONS;
  genders = GENDER_OPTIONS;
  bloodGroups = BLOOD_GROUP_OPTIONS;
  maritalStatuses = MARITAL_STATUS_OPTIONS;
  parentStatuses = PARENT_STATUS_OPTIONS;

  nationalities: any[] = [];
  ethnicities: any[] = [];
  religions: any[] = [];
  districts: any[] = [];
  divSections: any[] = [];
  gnds: any[] = [];
  pollingCenters: any[] = [];
  policeStations: any[] = [];
  transportRoutes: any[] = [];

  constructor(
    private employeeService: EmployeeService,
    private modalService: NgbModal
  ) {}

  ngOnInit(): void {
    this.isEditEmployee = false;
    this.GetAllEmployees();
  }

  get filteredEmployees(): any[] {
    const q = (this.searchText || '').trim().toLowerCase();
    if (!q) {
      return this.employees;
    }
    return this.employees.filter(row =>
      String(row.eeid || '').toLowerCase().includes(q) ||
      String(row.fullName || '').toLowerCase().includes(q) ||
      String(row.firstName || '').toLowerCase().includes(q) ||
      String(row.surname || '').toLowerCase().includes(q) ||
      String(row.nic || '').toLowerCase().includes(q) ||
      String(row.phone1 || '').toLowerCase().includes(q)
    );
  }

  openAddModal(): void {
    this.ClearForm();
    this.openModal();
  }

  openEditModal(row: any): void {
    this.employeeObj = { ...row };
    this.isEditEmployee = true;
    this.openModal();
  }

  SaveEmployee(): void {
    this.type = this.isEditEmployee == false ? 'Add' : 'Update';
    const payload = this.personalPayload();
    this.employeeService.createEmployee(payload, this.type)
      .subscribe({
        next: (): void => {
          this.modalRef?.close();
          this.GetAllEmployees();
          this.ClearForm();
          swal("Sucessfull!", this.type == 'Add'
            ? "Employee personal details have been Adedd!"
            : "Employee personal details have been updated!", "success");
        },
        error: () => {
          swal("Failed", "Could not save employee personal details.", "error");
        }
      });
  }

  GetEmployeeById(ID: any) {
    this.employeeService.GetEmployeesById(ID).subscribe(allData => {
      this.openEditModal(allData.data.dataList[0]);
    });
  }

  GetAllEmployees() {
    this.employeeService.GetAllEmployees().subscribe(allData => {
      this.employees = allData?.data?.dataList || [];
    });
  }

  DeleteById(ID: any) {
    swal({
      title: "Are you sure",
      text: "That you want to Delete this Employee?",
      icon: "warning",
      dangerMode: true,
    })
    .then(willDelete => {
      if (willDelete) {
        this.employeeService.DeleteEmployeeById(ID).subscribe({
          next: () => {
            this.GetAllEmployees();
            if (this.employeeObj.id == ID) {
              this.ClearForm();
            }
            swal("Deleted!", "Employee has been deleted!", "success");
          },
          error: () => {
            swal("Failed", "Could not delete this employee.", "error");
          }
        });
      }
    });
  }

  ClearForm() {
    this.employeeObj = {};
    this.isEditEmployee = false;
  }

  private openModal(): void {
    this.modalRef = this.modalService.open(this.personalFormModal, {
      backdrop: 'static',
      size: 'xl',
      scrollable: true,
      windowClass: 'employee-form-window'
    });
  }

  displayName(row: any): string {
    if (row?.fullName) {
      return row.fullName;
    }
    return [row?.firstName, row?.surname].filter(Boolean).join(' ');
  }

  private personalPayload(): EmployeeRepresentation {
    const e = this.employeeObj;
    const payload: EmployeeRepresentation = {
      imageName: e.imageName,
      empRef: e.empRef,
      empProxId: e.empProxId,
      title: e.title,
      firstName: e.firstName,
      surname: e.surname,
      nameWithInitials: e.nameWithInitials,
      callName: e.callName,
      fullName: e.fullName,
      nic: e.nic,
      tin: e.tin,
      phone1: e.phone1,
      phone2: e.phone2,
      personalEmail: e.personalEmail,
      companyPhone: e.companyPhone,
      companyEmail: e.companyEmail,
      dob: e.dob,
      gender: e.gender,
      bloodGroup: e.bloodGroup,
      nationalitySerialId: e.nationalitySerialId,
      ethnicitySerialId: e.ethnicitySerialId,
      religionSerialId: e.religionSerialId,
      maritalStatus: e.maritalStatus,
      childrenCount: e.childrenCount,
      emergencyContact: e.emergencyContact,
      emergencyContactNumber: e.emergencyContactNumber,
      permaAddress1: e.permaAddress1,
      permaAddress2: e.permaAddress2,
      permaAddress3: e.permaAddress3,
      districtSerialId: e.districtSerialId,
      divSectSerialId: e.divSectSerialId,
      gndSerialId: e.gndSerialId,
      electorateResidence: e.electorateResidence,
      pollingSerialId: e.pollingSerialId,
      distanceToPollingCenter: e.distanceToPollingCenter,
      permaMoh: e.permaMoh,
      policeStationSerialId: e.policeStationSerialId,
      currAddress1: e.currAddress1,
      currAddress2: e.currAddress2,
      currAddress3: e.currAddress3,
      currDistrictSerialId: e.currDistrictSerialId,
      currDivSectSerialId: e.currDivSectSerialId,
      currGndSerialId: e.currGndSerialId,
      currMoh: e.currMoh,
      currPoliceStationSerialId: e.currPoliceStationSerialId,
      transportRouteSerialId: e.transportRouteSerialId,
      fartherName: e.fartherName,
      fatherContactNo: e.fatherContactNo,
      fatherNic: e.fatherNic,
      fatherStatus: e.fatherStatus,
      motherName: e.motherName,
      motherContactNo: e.motherContactNo,
      motherNic: e.motherNic,
      motherStatus: e.motherStatus,
      nominee1Name: e.nominee1Name,
      nominee1Address1: e.nominee1Address1,
      nominee1Address2: e.nominee1Address2,
      nominee1Address3: e.nominee1Address3,
      nominee1Nic: e.nominee1Nic,
      nominee1Contact1: e.nominee1Contact1,
      nominee1Contact2: e.nominee1Contact2,
      nominee1Remarks: e.nominee1Remarks,
      nominee2Name: e.nominee2Name,
      nominee2Address1: e.nominee2Address1,
      nominee2Address2: e.nominee2Address2,
      nominee2Address3: e.nominee2Address3,
      nominee2Nic: e.nominee2Nic,
      nominee2Contact1: e.nominee2Contact1,
      nominee2Contact2: e.nominee2Contact2,
      nominee2Remarks: e.nominee2Remarks
    };
    if (this.isEditEmployee) {
      payload.id = e.id;
    }
    return payload;
  }
}
