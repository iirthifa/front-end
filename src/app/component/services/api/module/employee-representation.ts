export interface NamedOption {
  id: string;
  name: string;
}

export interface EmployeeRepresentation {
  id?: string | number;
  eeid?: string;
  imageName?: string;
  empRef?: string;
  empProxId?: string;
  title?: string;
  firstName?: string;
  surname?: string;
  nameWithInitials?: string;
  callName?: string;
  fullName?: string;
  nic?: string;
  tin?: string;
  phone1?: string;
  phone2?: string;
  personalEmail?: string;
  companyPhone?: string;
  companyEmail?: string;
  dob?: string;
  gender?: string;
  bloodGroup?: string;
  nationalitySerialId?: number;
  ethnicitySerialId?: number;
  religionSerialId?: number;
  maritalStatus?: string;
  childrenCount?: number;
  emergencyContact?: string;
  emergencyContactNumber?: string;
  permaAddress1?: string;
  permaAddress2?: string;
  permaAddress3?: string;
  districtSerialId?: number;
  divSectSerialId?: number;
  gndSerialId?: number;
  electorateResidence?: string;
  pollingSerialId?: number;
  distanceToPollingCenter?: number;
  permaMohSerialId?: number;
  policeStationSerialId?: number;
  currAddress1?: string;
  currAddress2?: string;
  currAddress3?: string;
  currDistrictSerialId?: number;
  currDivSectSerialId?: number;
  currGndSerialId?: number;
  currMohSerialId?: number;
  currPoliceStationSerialId?: number;
  transportRouteSerialId?: number;
  fartherName?: string;
  fatherContactNo?: string;
  fatherNic?: string;
  fatherStatus?: string;
  motherName?: string;
  motherContactNo?: string;
  motherNic?: string;
  motherStatus?: string;
  nominee1Name?: string;
  nominee1Address1?: string;
  nominee1Address2?: string;
  nominee1Address3?: string;
  nominee1Nic?: string;
  nominee1Contact1?: string;
  nominee1Contact2?: string;
  nominee1Remarks?: string;
  nominee2Name?: string;
  nominee2Address1?: string;
  nominee2Address2?: string;
  nominee2Address3?: string;
  nominee2Nic?: string;
  nominee2Contact1?: string;
  nominee2Contact2?: string;
  nominee2Remarks?: string;
  doj?: string;
  doc?: string;
  confirmationStatus?: string;
  deptSerialId?: number;
  sectSerialId?: number;
  desigSerialId?: number;
  jtSerialId?: number;
  grade?: string;
  scheme?: string;
  buildingSerialId?: number;
  floorSerialId?: number;
  lineSerialId?: number;
  shiftSerialId?: number;
  basicSalary?: number;
  preOtAllowed?: boolean;
  postOtAllowed?: boolean;
  allowedOtHrs?: number;
  lateDeduct?: boolean;
  epfEntitled?: boolean;
  epfNumber?: string;
  etfNumber?: string;
  bankAccNo?: string;
  bankCode?: string;
  bankBranchSerialId?: number;
  addAttendance?: boolean;
  dot?: string;
  terminationType?: string;
  terminationReason?: string;
  lastWorkDate?: string;
  serviceLtrIssued?: boolean;
  notes?: string;
  inactiveStatus?: string;
  active?: boolean;
  attendanceBonus?: number;
  attendanceBonusAllowed?: boolean;
  companyPhone2?: string;
  label?: string;
}

export const TITLE_OPTIONS: NamedOption[] = [
  { id: 'Mr', name: 'Mr' },
  { id: 'Mrs', name: 'Mrs' },
  { id: 'Miss', name: 'Miss' },
  { id: 'Ms', name: 'Ms' },
  { id: 'Dr', name: 'Dr' },
  { id: 'Rev', name: 'Rev' }
];

export const GENDER_OPTIONS: NamedOption[] = [
  { id: 'Male', name: 'Male' },
  { id: 'Female', name: 'Female' }
];

export const BLOOD_GROUP_OPTIONS: NamedOption[] = [
  { id: 'A+', name: 'A+' },
  { id: 'A-', name: 'A-' },
  { id: 'B+', name: 'B+' },
  { id: 'B-', name: 'B-' },
  { id: 'AB+', name: 'AB+' },
  { id: 'AB-', name: 'AB-' },
  { id: 'O+', name: 'O+' },
  { id: 'O-', name: 'O-' }
];

export const MARITAL_STATUS_OPTIONS: NamedOption[] = [
  { id: 'Single', name: 'Single' },
  { id: 'Married', name: 'Married' },
  { id: 'Divorced', name: 'Divorced' },
  { id: 'Widowed', name: 'Widowed' },
  { id: 'Separated', name: 'Separated' }
];

export const PARENT_STATUS_OPTIONS: NamedOption[] = [
  { id: 'Alive', name: 'Alive' },
  { id: 'Deceased', name: 'Deceased' }
];

export const CONFIRMATION_STATUS_OPTIONS: NamedOption[] = [
  { id: 'Probation', name: 'Probation' },
  { id: 'Confirmed', name: 'Confirmed' },
  { id: 'Pending', name: 'Pending' }
];

export const TERMINATION_TYPE_OPTIONS: NamedOption[] = [
  { id: 'Resignation', name: 'Resignation' },
  { id: 'Retirement', name: 'Retirement' },
  { id: 'Dismissal', name: 'Dismissal' },
  { id: 'Contract End', name: 'Contract End' },
  { id: 'Other', name: 'Other' }
];

export const INACTIVE_STATUS_OPTIONS: NamedOption[] = [
  { id: 'Active', name: 'Active' },
  { id: 'Inactive', name: 'Inactive' },
  { id: 'Suspended', name: 'Suspended' },
  { id: 'Resigned', name: 'Resigned' }
];
