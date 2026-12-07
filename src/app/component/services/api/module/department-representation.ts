export interface NamedOption {
  id?: number;
  name?: string;
}

export interface DepartmentRepresentation {
  dept_serial_id?: number;
  deptCode?: string;
  deptName?: string;
  description?: string;
  headEmployeeId?: number | null;
  headEmployeeName?: string;
  statusId?: number | null;
}