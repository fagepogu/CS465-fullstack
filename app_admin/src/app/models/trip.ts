export interface Trip {
  _id: string;
  code: string;
  name: string;
  category?: string;
  length: string;
  start: Date;
  resort: string;
  perPerson: string;
  image: string;
  description: string;
}
