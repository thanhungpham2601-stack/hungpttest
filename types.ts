export interface DonationItem {
  id: string;
  name: string;
  icon: string;
  color: string;
  price: string;
  amount: number; // Amount in VND
  description: string;
  message: string; // Message to AI when donated
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}