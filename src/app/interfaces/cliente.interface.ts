export interface Cliente {
  id: string;
  name: string;
  email: string;
  phone: string;
  balance: number;
  preferenceNotification: 'EMAIL' | 'SMS' | 'PUSH'; 
}
