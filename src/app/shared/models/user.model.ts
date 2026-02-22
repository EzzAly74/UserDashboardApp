export interface User {
  id: string;
  avatar: string;
  name: string;
  email: string;
  company: Company;
}

export interface Company {
  name: string;
  catchPhrase: string;
  bs: string;
}
