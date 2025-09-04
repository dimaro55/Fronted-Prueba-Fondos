export interface Transaccion {
  id: string;
  linkageId: string;
  fundId: string;
  clientId: string;
  type: "VINCULACION" | "CANCELACION"; 
  amount: number;
  methodNotification: "EMAIL" | "SMS" | "PUSH" | string; 
  dateCreation: string; 
}