export interface Transaction {
  hash: string;
  from: string;
  to: string;
  value: string;
  gasPrice: string;
  gasLimit: string;
  blockNumber: number;
  timestamp: string;
  status: 'success' | 'failed' | 'pending';
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  network?: string;
  count?: number;
  timestamp: string;
}

export interface AddressValidation {
  address: string;
  isValid: boolean;
  checksumAddress: string | null;
  network?: string;
}

export interface Balance {
  address: string;
  balance: {
    wei: string;
    eth: string;
    formatted: string;
  };
}

export interface NetworkInfo {
  name: string;
  chainId: string;
  currentBlock: number;
  gasPrice: {
    gasPrice: string;
    maxFeePerGas: string;
    maxPriorityFeePerGas: string;
  };
}
