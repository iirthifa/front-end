import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import swal from 'sweetalert';
import { DepartmentRepresentation } from '../services/api/module/department-representation';
import { DepartmentService } from '../services/api/department/department.service';
import { LookupService } from '../services/api/lookup/lookup.service';

@Component({
  selector: 'app-department',
  templateUrl: './department.component.html',
  styleUrls: ['./department.component.scss']
})
export class DepartmentComponent implements OnInit {

  @ViewChild('departmentFormModal') departmentFormModal!: TemplateRef<any>;
  private modalRef?: NgbModalRef;

  departmentObj: DepartmentRepresentation = {};
  departments: any[] = [];
  employees: any[] = [];
  statuses: any[] = [];
  searchText = '';
  isEditDepartment = false;

  constructor(
    private departmentService: DepartmentService,
    private modalService: NgbModal,
    private lookupService: LookupService
  ) {}

  ngOnInit(): void {
    this.isEditDepartment = false;
    this.GetAllDepartments();
    this.loadEmployees();
    this.loadStatuses();
  }

  loadEmployees(): void {
    this.lookupService.getEmployees().subscribe({
      next: res => this.employees = res?.data?.dataList || [],
      error: err => console.error('Could not load employees', err)
    });
  }

  loadStatuses(): void {
    this.lookupService.getDepartmentStatuses().subscribe({
      next: res => this.statuses = res?.data?.dataList || [],
      error: err => console.error('Could not load statuses', err)
    });
  }

  getStatusName(id?: number | null): string {
    return this.statuses.find(s => s.id === id)?.name ?? '';
  }

  get filteredDepartments(): any[] {
    const q = (this.searchText || '').trim().toLowerCase();
    if (!q) {
      return this.departments;
    }
    return this.departments.filter(row =>
      String(row.deptCode || '').toLowerCase().includes(q) ||
      String(row.deptName || '').toLowerCase().includes(q) ||
      String(row.headEmployeeName || '').toLowerCase().includes(q)
    );
  }

  openAddModal(): void {
    this.ClearForm();
    this.openModal();
  }

  openEditModal(row: any): void {
    this.departmentObj = { ...row };
    this.isEditDepartment = true;
    this.openModal();
  }

  SaveDepartment(): void {
    const type = this.isEditDepartment ? 'Update' : 'Add';
    this.departmentService.createDepartment(this.departmentPayload(), type).subscribe({
      next: () => {
        this.modalRef?.close();
        this.GetAllDepartments();
        this.ClearForm();
        swal('Successful!',
          type === 'Add' ? 'Department details have been added!' : 'Department details have been updated!',
          'success');
      },
      error: err => {
        console.error(err);
        swal('Failed', err?.error?.message || 'Could not save department details.', 'error');
      }
    });
  }

  GetDepartmentById(ID: any): void {
    this.departmentService.GetDepartmentById(ID).subscribe(res => {
      this.openEditModal(res.data.dataList[0]);
    });
  }

  GetAllDepartments(): void {
    this.departmentService.GetAllDepartments().subscribe(res => {
      this.departments = res?.data?.dataList || [];
    });
  }

  DeleteById(ID: any): void {
    swal({
      title: 'Are you sure',
      text: 'That you want to delete this department?',
      icon: 'warning',
      dangerMode: true,
    }).then(willDelete => {
      if (!willDelete) { return; }
      this.departmentService.DeleteDepartmentById(ID).subscribe({
        next: () => {
          this.GetAllDepartments();
          if (this.departmentObj.dept_serial_id == ID) {
            this.ClearForm();
          }
          swal('Deleted!', 'Department has been deleted!', 'success');
        },
        error: err => swal('Failed', err?.error?.message || 'Could not delete this department.', 'error')
      });
    });
  }

  ClearForm(): void {
    this.departmentObj = {};
    this.isEditDepartment = false;
  }

  private openModal(): void {
    this.modalRef = this.modalService.open(this.departmentFormModal, {
      backdrop: 'static',
      size: 'xl',
      scrollable: true,
      windowClass: 'department-form-window'
    });
  }

  private departmentPayload(): DepartmentRepresentation {
    const e = this.departmentObj;
    const payload: DepartmentRepresentation = {
      deptName: e.deptName,
      deptCode: e.deptCode,
      description: e.description,
      headEmployeeId: e.headEmployeeId,
      statusId: e.statusId
    };
    if (this.isEditDepartment) {
      payload.dept_serial_id = e.dept_serial_id;
    }
    return payload;
  }
}