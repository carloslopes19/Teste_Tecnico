export type Gender = "male" | "female";

export interface Address {
  address: string;
  city: string;
  state: string;
  stateCode: string;
  postalCode: string;
  country: string;
}

export interface Company {
  name: string;
  department: string;
  title: string;
  address: Address;
}

export interface Bank {
  cardType: string;
  cardNumber: string;
  cardExpire: string;
  currency: string;
  iban: string;
}

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  maidenName: string;
  username: string;
  email: string;
  phone: string;
  image: string;
  age: number;
  gender: Gender;
  birthDate: string;
  bloodGroup: string;
  height: number;
  weight: number;
  eyeColor: string;
  address: Address;
  company: Company;
  bank: Bank;
}

export interface UsersResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}