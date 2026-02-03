export type Customer = {
  userId: string;
  name: string;
  email: string;
  phone: string;
  dateRegistered: string;
  accountStatus: "active" | "inactive";
  balance: number;
};
