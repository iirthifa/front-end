import { Component, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { forkJoin } from 'rxjs';
import swal from 'sweetalert';
import { HolidayService } from '../services/api/holiday/holiday.service';
import { WorkingCalendarService } from '../services/api/working-calendar/working-calendar.service';
import {
  HOLIDAY_TYPES,
  HolidayRepresentation,
  WEEK_DAYS,
  WorkingDayRepresentation
} from '../services/api/module/holiday-representation';

@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.scss']
})
export class CalendarComponent {

  @ViewChild('holidayFormModal') holidayFormModal!: TemplateRef<any>;
  private modalRef?: NgbModalRef;

  holidays: HolidayRepresentation[] = [];
  weekDays = WEEK_DAYS;
  holidayTypes = HOLIDAY_TYPES;
  workingDays: WorkingDayRepresentation[] = WEEK_DAYS.map(day => ({
    dayOfWeek: day.dayOfWeek,
    isWorkingDay: day.dayOfWeek <= 5
  }));

  holidayObj: HolidayRepresentation = {};
  isEditHoliday = false;
  viewYear = new Date().getFullYear();
  viewMonth = new Date().getMonth();
  weeks: Date[][] = [];

  constructor(
    private holidayService: HolidayService,
    private workingCalendarService: WorkingCalendarService,
    private modalService: NgbModal
  ) {}

  ngOnInit(): void {
    this.buildMonth();
    this.loadCalendar();
  }

  get monthLabel(): string {
    return new Date(this.viewYear, this.viewMonth, 1)
      .toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
  }

  loadCalendar(): void {
    forkJoin({
      holidays: this.holidayService.GetAllHolidays(),
      days: this.workingCalendarService.GetAllWorkingCalendars()
    }).subscribe({
      next: (result) => {
        this.holidays = result.holidays?.data?.dataList || [];
        const saved: WorkingDayRepresentation[] = result.days?.data?.dataList || [];
        this.workingDays = this.weekDays.map(day => {
          const row = saved.find(item => item.dayOfWeek == day.dayOfWeek);
          return {
            id: row?.id,
            dayOfWeek: day.dayOfWeek,
            isWorkingDay: row ? !!row.isWorkingDay : day.dayOfWeek <= 5
          };
        });
      },
      error: () => {
        swal("Failed", "Could not load the calendar.", "error");
      }
    });
  }

  previousMonth(): void {
    if (this.viewMonth === 0) {
      this.viewMonth = 11;
      this.viewYear -= 1;
    } else {
      this.viewMonth -= 1;
    }
    this.buildMonth();
  }

  nextMonth(): void {
    if (this.viewMonth === 11) {
      this.viewMonth = 0;
      this.viewYear += 1;
    } else {
      this.viewMonth += 1;
    }
    this.buildMonth();
  }

  openAddModal(date?: Date): void {
    this.isEditHoliday = false;
    this.holidayObj = {
      holidayDate: date ? this.toIso(date) : '',
      holidayName: '',
      holidayType: 'PUBLIC',
      isPaid: true
    };
    this.openModal();
  }

  openEditModal(holiday: HolidayRepresentation, event?: Event): void {
    event?.stopPropagation();
    this.isEditHoliday = true;
    this.holidayObj = {
      id: holiday.id,
      holidayDate: holiday.holidayDate,
      holidayName: holiday.holidayName,
      holidayType: holiday.holidayType || 'PUBLIC',
      isPaid: holiday.isPaid !== false
    };
    this.openModal();
  }

  SaveHoliday(): void {
    if (!this.holidayObj.holidayDate || !(this.holidayObj.holidayName || '').trim()) {
      swal("Required", "Date and holiday name are required.", "warning");
      return;
    }
    const type = this.isEditHoliday ? 'Update' : 'Add';
    const payload = {
      id: this.holidayObj.id,
      holidayDate: this.holidayObj.holidayDate,
      holidayName: (this.holidayObj.holidayName || '').trim(),
      holidayType: this.holidayObj.holidayType || 'PUBLIC',
      isPaid: !!this.holidayObj.isPaid
    };
    this.holidayService.createHoliday(payload, type).subscribe({
      next: () => {
        this.modalRef?.close();
        this.loadCalendar();
        swal("Sucessfull!", type == 'Add' ? "Holiday has been Adedd!" : "Holiday has been updated!", "success");
      },
      error: (err) => {
        swal("Failed", err?.error?.message || "Could not save the holiday.", "error");
      }
    });
  }

  DeleteHoliday(): void {
    if (!this.holidayObj.id) {
      return;
    }
    swal({
      title: "Are you sure",
      text: "That you want to Delete this Holiday?",
      icon: "warning",
      dangerMode: true,
    })
    .then(willDelete => {
      if (willDelete) {
        this.holidayService.DeleteHolidayById(this.holidayObj.id).subscribe({
          next: () => {
            this.modalRef?.close();
            this.loadCalendar();
            swal("Deleted!", "Holiday has been deleted!", "success");
          },
          error: () => swal("Failed", "Could not delete this holiday.", "error")
        });
      }
    });
  }

  SaveWeek(): void {
    const calls = this.workingDays.map(day =>
      this.workingCalendarService.createWorkingCalendar({
        id: day.id,
        dayOfWeek: day.dayOfWeek,
        isWorkingDay: !!day.isWorkingDay
      }, day.id ? 'Update' : 'Add')
    );
    forkJoin(calls).subscribe({
      next: () => {
        this.loadCalendar();
        swal("Sucessfull!", "Working days have been updated!", "success");
      },
      error: (err) => {
        swal("Failed", err?.error?.message || "Could not save working days.", "error");
      }
    });
  }

  holidaysOn(date: Date): HolidayRepresentation[] {
    const key = this.toIso(date);
    return this.holidays.filter(item => item.holidayDate === key);
  }

  isWorking(date: Date): boolean {
    const day = this.weekNumber(date);
    const row = this.workingDays.find(item => item.dayOfWeek == day);
    return row ? !!row.isWorkingDay : day <= 5;
  }

  inMonth(date: Date): boolean {
    return date.getMonth() === this.viewMonth && date.getFullYear() === this.viewYear;
  }

  toggleWorking(dayOfWeek: number, event: Event): void {
    const input = event.target as HTMLInputElement;
    const row = this.workingDays.find(item => item.dayOfWeek == dayOfWeek);
    if (row) {
      row.isWorkingDay = input.checked;
    }
  }

  isToday(date: Date): boolean {
    const today = new Date();
    return date.getFullYear() === today.getFullYear()
      && date.getMonth() === today.getMonth()
      && date.getDate() === today.getDate();
  }

  private openModal(): void {
    this.modalRef = this.modalService.open(this.holidayFormModal, {
      backdrop: 'static',
      centered: true
    });
  }

  private buildMonth(): void {
    const first = new Date(this.viewYear, this.viewMonth, 1);
    const start = new Date(first);
    start.setDate(first.getDate() - ((first.getDay() + 6) % 7));
    const weeks: Date[][] = [];
    for (let week = 0; week < 6; week++) {
      const row: Date[] = [];
      for (let day = 0; day < 7; day++) {
        const cell = new Date(start);
        cell.setDate(start.getDate() + (week * 7) + day);
        row.push(cell);
      }
      weeks.push(row);
    }
    this.weeks = weeks;
  }

  private weekNumber(date: Date): number {
    const jsDay = date.getDay();
    return jsDay === 0 ? 7 : jsDay;
  }

  private toIso(date: Date): string {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
  }
}
