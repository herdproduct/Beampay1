import { create } from "zustand";

interface Wallet {
  id: string;
  currency: string;
  balance: number;
  isDefault: boolean;
  cardNumber: string | null;
  cardExpiry: string | null;
  frozen: boolean;
}

interface Transaction {
  id: string;
  type: string;
  status: string;
  amount: number;
  currency: string;
  convertedAmount: number | null;
  convertedCurrency: string | null;
  fee: number;
  senderId: string | null;
  receiverId: string | null;
  category: string | null;
  description: string | null;
  createdAt: string;
  sender?: { firstName: string; lastName: string } | null;
  receiver?: { firstName: string; lastName: string } | null;
}

interface WalletState {
  wallets: Wallet[];
  transactions: Transaction[];
  loading: boolean;
  setWallets: (wallets: Wallet[]) => void;
  setTransactions: (transactions: Transaction[]) => void;
  addTransactions: (transactions: Transaction[]) => void;
  setLoading: (loading: boolean) => void;
}

export const useWalletStore = create<WalletState>((set) => ({
  wallets: [],
  transactions: [],
  loading: true,
  setWallets: (wallets) => set({ wallets }),
  setTransactions: (transactions) => set({ transactions }),
  addTransactions: (transactions) =>
    set((state) => ({
      transactions: [...state.transactions, ...transactions],
    })),
  setLoading: (loading) => set({ loading }),
}));
