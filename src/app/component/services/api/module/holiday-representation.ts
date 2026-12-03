export interface HolidayRepresentation {
  id?: string | number;
  holidayDate?: string;
  holidayName?: string;
  holidayType?: string;
  isPaid?: boolean;
}

export interface WorkingDayRepresentation {
  id?: string | number;
  dayOfWeek?: number;
  isWorkingDay?: boolean;
}

export const HOLIDAY_TYPES = [
  { id: 'PUBLIC', name: 'Public' },
  { id: 'COMPANY', name: 'Company' },
  { id: 'SPECIAL', name: 'Special' }
];

export const WEEK_DAYS = [
  { dayOfWeek: 1, name: 'Mon' },
  { dayOfWeek: 2, name: 'Tue' },
  { dayOfWeek: 3, name: 'Wed' },
  { dayOfWeek: 4, name: 'Thu' },
  { dayOfWeek: 5, name: 'Fri' },
  { dayOfWeek: 6, name: 'Sat' },
  { dayOfWeek: 7, name: 'Sun' }
];
