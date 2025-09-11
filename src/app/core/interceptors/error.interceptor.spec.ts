import { TestBed } from '@angular/core/testing';
import { HttpInterceptorFn } from '@angular/common/http';


describe('errorInterceptor', () => {
  const interceptor: HttpInterceptorFn = (req, next) => {
    return next(req);
  };
  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(interceptor).toBeTruthy();
  });
});
