import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WalletConnectPopupComponent } from './wallet-connect-popup.component';

describe('WalletConnectPopupComponent', () => {
  let component: WalletConnectPopupComponent;
  let fixture: ComponentFixture<WalletConnectPopupComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WalletConnectPopupComponent]
    });
    fixture = TestBed.createComponent(WalletConnectPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
