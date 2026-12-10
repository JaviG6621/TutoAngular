import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CmpProp } from './cmp-prop';

describe('CmpProp', () => {
  let component: CmpProp;
  let fixture: ComponentFixture<CmpProp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CmpProp],
    }).compileComponents();

    fixture = TestBed.createComponent(CmpProp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
