export interface StaffUser {
  name: string;
  role: string;
  email: string;
  phone: string;
  status: "Aktif" | "Nonaktif";
}

export const staffList: readonly StaffUser[] = [
  {
    name: "Andi Setiawan",
    role: "Pemilik Toko (Super Admin)",
    email: "andi@tokoku.id",
    phone: "0812-3456-7890",
    status: "Aktif",
  },
  {
    name: "Budi Pratama",
    role: "Kasir Shift Pagi",
    email: "budi@tokoku.id",
    phone: "0813-9876-5432",
    status: "Aktif",
  },
  {
    name: "Siti Rahma",
    role: "Operator Fotokopi & Desain",
    email: "siti@tokoku.id",
    phone: "0857-1122-3344",
    status: "Aktif",
  },
  {
    name: "Deni Kurniawan",
    role: "Kasir Shift Sore",
    email: "deni@tokoku.id",
    phone: "0878-5566-7788",
    status: "Aktif",
  },
] as const;
