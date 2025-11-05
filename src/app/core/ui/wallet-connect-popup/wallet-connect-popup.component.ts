import { Component, inject } from '@angular/core';
import { WalletService } from '../../services/wallet.service';
import { RequesterService } from '../../services/requester.service';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-wallet-connect-popup',
  templateUrl: './wallet-connect-popup.component.html',
  styleUrls: ['./wallet-connect-popup.component.scss'],
})
export class WalletConnectPopupComponent {
  private readonly _dialogRef = inject(MatDialogRef<WalletConnectPopupComponent>);
  private readonly _requesterService = inject(RequesterService);
  private readonly _walletService = inject(WalletService);

  async connectMetaMask() {
    const account = await this._walletService.connectMetaMask();
    this._requesterService.loadData({
      walletSource: 'metamask',
      wallertAddress: account,
    });
    this._dialogRef.close();
  }

  async connectPhantom() {
    const account = await this._walletService.connectPhantom();
    this._requesterService.loadData({
      walletSource: 'phantom',
      wallertAddress: account,
    });
    this._dialogRef.close();
  }
}
