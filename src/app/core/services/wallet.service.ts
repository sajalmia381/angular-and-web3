import { inject, Injectable } from '@angular/core';
import { ethers } from 'ethers';
import { Connection, PublicKey } from '@solana/web3.js';
import { MetaMaskInpageProvider } from '@metamask/providers';
import { MatSnackBar } from '@angular/material/snack-bar';

declare global {
  interface Window {
    ethereum?: MetaMaskInpageProvider | undefined;
    solana?: any;
  }
}

@Injectable({
  providedIn: 'root',
})
export class WalletService {
  private readonly snackbar = inject(MatSnackBar);

  // ===== MetaMask =====
  async connectMetaMask(): Promise<string | null> {
    if (typeof window.ethereum !== 'undefined') {
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const accounts = await provider.send('eth_requestAccounts', []);
        console.log('Connected account:', accounts[0]);
        return accounts[0];
      } catch (err) {
        console.error('MetaMask connection error:', err);
        return null;
      }
    } else {
      this.snackbar.open(
        'MetaMask is not installed. Please install it to connect.',
        'Close',
        {
          duration: 5000,
          verticalPosition: 'bottom',
          horizontalPosition: 'left',
        }
      );
      return null;
    }
  }

  // ===== Phantom =====
  async connectPhantom(): Promise<string | null> {
    if (window.solana && window.solana.isPhantom) {
      try {
        const resp = await window.solana.connect();
        return resp.publicKey.toString();
      } catch (err) {
        console.error('Phantom connection error:', err);
        return null;
      }
    } else {
      alert('Phantom Wallet not installed!');
      return null;
    }
  }
}
