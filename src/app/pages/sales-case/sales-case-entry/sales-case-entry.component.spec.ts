import { TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { of, throwError } from 'rxjs';
import { DoctorService } from '../../../services/common/doctor.service';
import { HospitalService } from '../../../services/common/hospital.service';
import { ProductService } from '../../../services/common/product.service';
import { QuotationService } from '../../../services/common/quotation.service';
import { SalesCaseService } from '../../../services/common/sales-case.service';
import { StockService } from '../../../services/common/stock.service';
import { TechnicianService } from '../../../services/common/technician.service';
import { PermissionService } from '../../../services/core/permission.service';
import { UiService } from '../../../services/core/ui.service';
import { SalesCaseEntryComponent } from './sales-case-entry.component';

describe('SalesCaseEntryComponent', () => {
  let salesCaseServiceSpy: jasmine.SpyObj<SalesCaseService>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    sessionStorage.clear();

    salesCaseServiceSpy = jasmine.createSpyObj<SalesCaseService>(
      'SalesCaseService',
      ['addSalesCase', 'updateSalesCase', 'getSalesCaseById'],
    );
    routerSpy = jasmine.createSpyObj<Router>('Router', ['navigate']);

    const hospitalServiceMock = {
      getAllHospitals: () =>
        of({
          success: true,
          data: [
            {
              _id: 'h1',
              name: 'Labaid Hospital',
              hospitalChargeType: 'percent',
              hospitalChargeValue: 5,
              hasSpecialDiscount: true,
              specialDiscountPercent: 3,
            },
          ],
        }),
    };

    const doctorServiceMock = {
      getAllDoctors: () =>
        of({
          success: true,
          data: [{ _id: 'd1', name: 'Dr. Rahman', defaultDoctorPay: 15000 }],
        }),
    };

    const technicianServiceMock = {
      getAllTechnicians: () =>
        of({
          success: true,
          data: [{ _id: 't1', name: 'Karim' }],
        }),
    };

    const productServiceMock = {
      getAllProducts: () =>
        of({
          success: true,
          data: [
            {
              _id: 'p1',
              name: 'Pacemaker',
              defaultSellPrice: 90000,
              variants: [],
            },
          ],
        }),
    };

    const stockServiceMock = {
      getAvailableLotsForPicker: () => of({ success: true, data: [] }),
    };

    const quotationServiceMock = {
      getQuotationById: () => of({ success: false, data: null }),
    };

    const permissionServiceMock = {
      canSeeProfit: () => false,
      canSeeCost: () => false,
      canSeeBank: () => false,
      can: () => true,
    };

    const uiServiceMock = {
      success: jasmine.createSpy('success'),
      error: jasmine.createSpy('error'),
      info: jasmine.createSpy('info'),
    };

    await TestBed.configureTestingModule({
      imports: [NoopAnimationsModule, SalesCaseEntryComponent],
      providers: [
        { provide: SalesCaseService, useValue: salesCaseServiceSpy },
        { provide: HospitalService, useValue: hospitalServiceMock },
        { provide: DoctorService, useValue: doctorServiceMock },
        { provide: TechnicianService, useValue: technicianServiceMock },
        { provide: ProductService, useValue: productServiceMock },
        { provide: StockService, useValue: stockServiceMock },
        { provide: QuotationService, useValue: quotationServiceMock },
        { provide: PermissionService, useValue: permissionServiceMock },
        { provide: UiService, useValue: uiServiceMock },
        { provide: Router, useValue: routerSpy },
        { provide: MatDialog, useValue: { open: jasmine.createSpy('open') } },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({}),
              queryParamMap: convertToParamMap({}),
            },
          },
        },
      ],
    }).compileComponents();
  });

  afterEach(() => {
    sessionStorage.clear();
  });

  it('keeps the form filled and shows a clear error when saving fails', () => {
    salesCaseServiceSpy.addSalesCase.and.returnValue(
      throwError(() => ({ error: { message: 'Network timeout' } })),
    );

    const fixture = TestBed.createComponent(SalesCaseEntryComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.headerGroup.patchValue({
      date: '2026-12-01',
      hospital: 'h1',
      patientName: 'Abdul Karim',
      doctor: 'd1',
    });

    const firstLine = component.linesArray.at(0);
    firstLine.patchValue({
      product: 'p1',
      lot: 'lot-1',
      quantity: 2,
      unitPrice: 45000,
    });

    component.saveCase();
    fixture.detectChanges();

    expect(salesCaseServiceSpy.addSalesCase).toHaveBeenCalledTimes(1);
    expect(component.saving()).toBeFalse();
    expect(component.saveError()).toBe('Network timeout');
    expect(routerSpy.navigate).not.toHaveBeenCalled();

    // Form values remain intact so user can press Save again
    expect(component.headerGroup.getRawValue().patientName).toBe('Abdul Karim');
    expect(component.headerGroup.getRawValue().hospital).toBe('h1');
    expect(component.linesArray.at(0).get('lot')?.value).toBe('lot-1');
    expect(component.linesArray.at(0).get('quantity')?.value).toBe(2);
    expect(component.linesArray.at(0).get('unitPrice')?.value).toBe(45000);
  });
});
