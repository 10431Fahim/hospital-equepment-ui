export type DoctorTitle = 'Prof.' | 'Asso. Prof.' | 'Asst. Prof.' | 'Dr.';

export const DOCTOR_TITLES: readonly DoctorTitle[] = [
  'Prof.',
  'Asso. Prof.',
  'Asst. Prof.',
  'Dr.',
];

export interface DoctorHospitalRef {
  _id: string;
  name: string;
  shortName?: string | null;
  isActive?: boolean;
}

export interface DoctorItem {
  _id: string;
  name: string;
  title: DoctorTitle;
  speciality?: string | null;
  phone?: string | null;
  hospitals: Array<string | DoctorHospitalRef>;
  defaultCommission: number;
  openingBalance: number;
  note?: string | null;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface FilterDoctorPayload {
  page?: number;
  pageSize?: number;
  search?: string;
  isActive?: boolean;
  hospitalId?: string;
}

export interface SaveDoctorPayload {
  name: string;
  title: DoctorTitle;
  speciality?: string;
  phone?: string;
  hospitals: string[];
  defaultCommission?: number;
  openingBalance?: number;
  note?: string;
  isActive?: boolean;
}

export interface QuickAddDoctorPayload {
  name: string;
  title: DoctorTitle;
  hospital: string;
}
