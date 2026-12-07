import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import swal from 'sweetalert';
import { DesignationRepresentation } from '../services/api/module/designation-representation';
import { DesignationService } from '../services/api/designation/designation.service';

@Component({
  selector: 'app-designation',
  templateUrl: './designation.component.html',
  styleUrls: ['./designation.component.scss']
})
export class DesignationComponent implements OnInit {

  @ViewChild('designationFormModal') designationFormModal!: TemplateRef<any>;
  private modalRef?: NgbModalRef;

  designationObj: DesignationRepresentation = {};
  designations: any[] = [];
  searchText = '';
  isEditDesignation = false;

  constructor(
    private designationService: DesignationService,
    private modalService: NgbModal,
  ) {}

  ngOnInit(): void {
    this.isEditDesignation = false;
    this.GetAllDesignations();
  }

  get filteredDesignations(): any[] {
    const q = (this.searchText || '').trim().toLowerCase();
    if (!q) {
      return this.designations;
    }
    return this.designations.filter(row =>
      String(row.designationName || '').toLowerCase().includes(q) ||
      String(row.gradeLevel ?? '').includes(q)
    );
  }

  openAddModal(): void {
    this.ClearForm();
    this.openModal();
  }

  openEditModal(row: any): void {
    this.designationObj = { ...row };
    this.isEditDesignation = true;
    this.openModal();
  }

  SaveDesignation(): void {
    const type = this.isEditDesignation ? 'Update' : 'Add';
    this.designationService.createDesignation(this.designationPayload(), type).subscribe({
      next: () => {
        this.modalRef?.close();
        this.GetAllDesignations();
        this.ClearForm();
        swal('Successful!',
          type === 'Add' ? 'Designation details have been added!' : 'Designation details have been updated!',
          'success');
      },
      error: err => {
        console.error(err);
        swal('Failed', err?.error?.message || 'Could not save designation details.', 'error');
      }
    });
  }

  GetDesignationById(ID: any): void {
    this.designationService.GetDesignationById(ID).subscribe(res => {
      this.openEditModal(res.data.dataList[0]);
    });
  }

  GetAllDesignations(): void {
    this.designationService.GetAllDesignations().subscribe(res => {
      this.designations = res?.data?.dataList || [];
    });
  }

  DeleteById(ID: any): void {
    swal({
      title: 'Are you sure',
      text: 'That you want to delete this designation?',
      icon: 'warning',
      dangerMode: true,
    }).then(willDelete => {
      if (!willDelete) { return; }
      this.designationService.DeleteDesignationById(ID).subscribe({
        next: () => {
          this.GetAllDesignations();
          if (this.designationObj.desig_serial_id == ID) {
            this.ClearForm();
          }
          swal('Deleted!', 'Designation has been deleted!', 'success');
        },
        error: err => swal('Failed', err?.error?.message || 'Could not delete this designation.', 'error')
      });
    });
  }

  ClearForm(): void {
    this.designationObj = {};
    this.isEditDesignation = false;
  }

  private openModal(): void {
    this.modalRef = this.modalService.open(this.designationFormModal, {
      backdrop: 'static',
      size: 'xl',
      scrollable: true,
      windowClass: 'designation-form-window'
    });
  }

  private designationPayload(): DesignationRepresentation {
    const e = this.designationObj;
    const payload: DesignationRepresentation = {
      designationName: e.designationName,
      gradeLevel: e.gradeLevel,
      description: e.description,
    };
    if (this.isEditDesignation) {
      payload.desig_serial_id = e.desig_serial_id;
    }
    return payload;
  }
}