import { Injectable, signal } from '@angular/core';

export interface ISessionData {
  walletSource: 'metamask' | 'phantom' | 'other';
  wallertAddress: string | null;
}

@Injectable({
  providedIn: 'root',
})
export class RequesterService {
  private _sessionData = signal<ISessionData | null>(null);
  sessionData = this._sessionData.asReadonly();

  loadData(value: ISessionData): void {
    this._sessionData.set(value);
  }

  clearData(): void {
    this._sessionData.set(null);
  }
}
