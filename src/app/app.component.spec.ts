import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { API_SERVICE } from './services/api.token';
import { ApiService } from './services/api/api.service';


const apiServiceMock: ApiService = {
  fetchDashboardData: () => ({
    role: "user",
    data: 'Mock data',
    lastUpdated: new Date(),
    userPreferences: { theme: 'dark', notifications: true },
    orders: ['order1', 'order2', 'order3']
  })
};
describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        {
          provide: API_SERVICE,
          useValue: apiServiceMock,
        },
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have the 'factory-method' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('factory-method');
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Hello this is a test of factory'
    );
  });
});
