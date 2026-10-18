import { Component, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import {
  CONFIRMATION_STATUS_OPTIONS,
  EmployeeRepresentation,
  INACTIVE_STATUS_OPTIONS,
  TERMINATION_TYPE_OPTIONS
} from '../services/api/module/employee-representation';
import { EmployeeService } from '../services/api/employee/employee.service';
import { DepartmentService } from '../services/api/department/department.service';
import { DesignationService } from '../services/api/designation/designation.service';
import { ShiftService } from '../services/api/shift/shift.service';
import swal from 'sweetalert';

@Component({
  selector: 'app-employee-official',
  templateUrl: './employee-official.component.html',
  styleUrls: ['./employee-official.component.scss']
})
export class EmployeeOfficialComponent {

  @ViewChild('officialFormModal') officialFormModal!: TemplateRef<any>;
  private modalRef?: NgbModalRef;

  officialObj: EmployeeRepresentation = {};
  employees: Array<any> = [];
  selectedEmployeeId: any;
  searchText = '';

  departments: any[] = [];
  designations: any[] = [];
  shifts: any[] = [];
  sections: any[] = [];
  jobTypes: any[] = [];
  schemes: any[] = [];
  buildings: any[] = [];
  floors: any[] = [];
  lines: any[] = [];
  bankBranches: any[] = [];

  addScheme = (name: string) => ({ name });

  confirmationStatuses = CONFIRMATION_STATUS_OPTIONS;
  terminationTypes = TERMINATION_TYPE_OPTIONS;
  inactiveStatuses = INACTIVE_STATUS_OPTIONS;

  constructor(
    private employeeService: EmployeeService,
    private departmentService: DepartmentService,
    private designationService: DesignationService,
    private shiftService: ShiftService,
    private modalService: NgbModal
  ) {}

  ngOnInit(): void {
    this.GetAllEmployees();
    this.GetAllDepartments();
    this.GetAllDesignations();
    this.GetAllShifts();
  }

  get filteredEmployees(): any[] {
    const q = (this.searchText || '').trim().toLowerCase();
    if (!q) {
      return this.employees;
    }
    return this.employees.filter(row =>
      String(row.eeid || '').toLowerCase().includes(q) ||
      String(row.label || '').toLowerCase().includes(q) ||
      String(row.nic || '').toLowerCase().includes(q)
    );
  }

  SaveOfficial(): void {
    if (!this.selectedEmployeeId) {
      swal("Select employee", "Choose an employee before saving official details.", "warning");
      return;
    }

    const payload = this.officialPayload();
    this.employeeService.createEmployee(payload, 'Update')
      .subscribe({
        next: (): void => {
          this.modalRef?.close();
          this.GetAllEmployees();
          swal("Sucessfull!", "Employee official details have been updated!", "success");
        },
        error: () => {
          swal("Failed", "Could not update employee official details.", "error");
        }
      });
  }

  EditEmployee(row: any) {
    this.selectedEmployeeId = row.id;
    this.applyOfficial(row);
    this.modalRef = this.modalService.open(this.officialFormModal, {
      backdrop: 'static',
      size: 'xl',
      scrollable: true,
      windowClass: 'employee-form-window'
    });
  }

  GetAllEmployees() {
    this.employeeService.GetAllEmployees().subscribe(allData => {
      const list = allData?.data?.dataList || [];
      this.employees = list.map((row: any) => ({
        ...row,
        name: row?.fullName || [row?.firstName, row?.surname].filter(Boolean).join(' '),
        label: this.employeeLabel(row)
      }));
    });
  }

  GetAllDepartments() {
    this.departmentService.GetAllDepartments().subscribe(allData => {
      this.departments = allData?.data?.dataList || [];
    });
  }

  GetAllDesignations() {
    this.designationService.GetAllDesignations().subscribe(allData => {
      this.designations = allData?.data?.dataList || [];
    });
  }

  GetAllShifts() {
    this.shiftService.GetAllShifts().subscribe(allData => {
      this.shifts = allData?.data?.dataList || [];
    });
  }

  lookupName(list: any[], id: any, labelKey: string): string {
    const row = (list || []).find(item => item.id == id);
    return row ? row[labelKey] : '';
  }

  private applyOfficial(row: any) {
    this.officialObj = {
      id: row.id,
      eeid: row.eeid,
      fullName: row.fullName,
      firstName: row.firstName,
      surname: row.surname,
      doj: row.doj,
      doc: row.doc,
      confirmationStatus: row.confirmationStatus,
      deptSerialId: row.deptSerialId,
      sectSerialId: row.sectSerialId,
      desigSerialId: row.desigSerialId,
      jtSerialId: row.jtSerialId,
      grade: row.grade,
      scheme: row.scheme,
      buildingSerialId: row.buildingSerialId,
      floorSerialId: row.floorSerialId,
      lineSerialId: row.lineSerialId,
      shiftSerialId: row.shiftSerialId,
      basicSalary: row.basicSalary,
      preOtAllowed: row.preOtAllowed,
      postOtAllowed: row.postOtAllowed,
      allowedOtHrs: row.allowedOtHrs,
      lateDeduct: row.lateDeduct,
      epfEntitled: row.epfEntitled,
      epfNumber: row.epfNumber,
      etfNumber: row.etfNumber,
      bankAccNo: row.bankAccNo,
      bankCode: row.bankCode,
      bankBranchSerialId: row.bankBranchSerialId,
      addAttendance: row.addAttendance,
      dot: row.dot,
      terminationType: row.terminationType,
      terminationReason: row.terminationReason,
      lastWorkDate: row.lastWorkDate,
      serviceLtrIssued: row.serviceLtrIssued,
      notes: row.notes,
      inactiveStatus: row.inactiveStatus,
      active: row.active,
      attendanceBonus: row.attendanceBonus,
      attendanceBonusAllowed: row.attendanceBonusAllowed,
      companyPhone2: row.companyPhone2
    };
    if (row.scheme && !this.schemes.some(item => item.name === row.scheme)) {
      this.schemes = [...this.schemes, { name: row.scheme }];
    }
  }

  private officialPayload(): EmployeeRepresentation {
    const e = this.officialObj;
    return {
      id: this.selectedEmployeeId,
      doj: e.doj,
      doc: e.doc,
      confirmationStatus: e.confirmationStatus,
      deptSerialId: e.deptSerialId,
      sectSerialId: e.sectSerialId,
      desigSerialId: e.desigSerialId,
      jtSerialId: e.jtSerialId,
      grade: e.grade,
      scheme: e.scheme,
      buildingSerialId: e.buildingSerialId,
      floorSerialId: e.floorSerialId,
      lineSerialId: e.lineSerialId,
      shiftSerialId: e.shiftSerialId,
      basicSalary: e.basicSalary,
      preOtAllowed: e.preOtAllowed,
      postOtAllowed: e.postOtAllowed,
      allowedOtHrs: e.allowedOtHrs,
      lateDeduct: e.lateDeduct,
      epfEntitled: e.epfEntitled,
      epfNumber: e.epfNumber,
      etfNumber: e.etfNumber,
      bankAccNo: e.bankAccNo,
      bankCode: e.bankCode,
      bankBranchSerialId: e.bankBranchSerialId,
      addAttendance: e.addAttendance,
      dot: e.dot,
      terminationType: e.terminationType,
      terminationReason: e.terminationReason,
      lastWorkDate: e.lastWorkDate,
      serviceLtrIssued: e.serviceLtrIssued,
      notes: e.notes,
      inactiveStatus: e.inactiveStatus,
      active: e.active,
      attendanceBonus: e.attendanceBonus,
      attendanceBonusAllowed: e.attendanceBonusAllowed,
      companyPhone2: e.companyPhone2
    };
  }

  private employeeLabel(row: any): string {
    const name = row?.fullName || [row?.firstName, row?.surname].filter(Boolean).join(' ');
    return [row?.eeid, name].filter(Boolean).join(' · ');
  }
}
