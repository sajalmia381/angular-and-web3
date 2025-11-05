import { Component, inject, signal } from '@angular/core';
import { RequesterService } from '@core/services/requester.service';
import { LayoutComponent } from '@core/ui/layout/layout.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  imports: [LayoutComponent],
})
export class App {
  protected readonly title = signal('angular-and-web3');
  private readonly _requesterService = inject(RequesterService);

  constructor() {
    // You can initialize your application here.
    if (sessionStorage.getItem('data')) {
      this._requesterService.loadData(sessionStorage.getItem('data') as any);
    }
  }
}
