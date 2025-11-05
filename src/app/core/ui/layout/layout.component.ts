import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterOutlet } from '@angular/router';
import { RequesterService } from '@core/services/requester.service';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, MatToolbarModule, MatDialogModule],
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss'],
})
export class LayoutComponent {
  private readonly _dialog = inject(MatDialog);
  private readonly _reqesuterService = inject(RequesterService);

  openWalletUi() {
    if(this._reqesuterService.sessionData()?.wallertAddress){
      this._reqesuterService.clearData();
      sessionStorage.removeItem('data');
      return;
    }
    import('@core/ui/wallet-connect-popup/wallet-connect-popup.component').then(
      (m) => {
        this._dialog.open(m.WalletConnectPopupComponent, {
          width: '400px',
        });
      }
    );
  }

  get walletAddress() {
    return this._reqesuterService.sessionData()?.wallertAddress;
  }
}
