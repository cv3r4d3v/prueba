import { TestBed } from '@angular/core/testing';
import { NotificationService, Notification } from './notification.service';

describe('NotificationService', () => {
  let service: NotificationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NotificationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('show', () => {
    it('should add notification to the list', () => {
      const message = 'Test notification';
      const type = 'success';

      service.show(type, message, 0); // duration 0 para que no se auto-elimine

      service.notifications$.subscribe(notifications => {
        expect(notifications.length).toBe(1);
        expect(notifications[0].message).toBe(message);
        expect(notifications[0].type).toBe(type);
        expect(notifications[0].id).toBeDefined();
      });
    });

    it('should auto-remove notification after specified duration', (done) => {
      const message = 'Auto-remove test';
      const type = 'info';
      const duration = 100; // 100ms para test rápido

      service.show(type, message, duration);

      // Verificar que la notificación existe inicialmente
      service.notifications$.subscribe(notifications => {
        if (notifications.length === 1) {
          expect(notifications[0].message).toBe(message);
        }
      });

      // Verificar que se elimina después del duration
      setTimeout(() => {
        service.notifications$.subscribe(notifications => {
          expect(notifications.length).toBe(0);
          done();
        });
      }, duration + 50);
    });

    it('should handle multiple notifications', () => {
      service.show('success', 'First notification', 0);
      service.show('error', 'Second notification', 0);
      service.show('warning', 'Third notification', 0);

      service.notifications$.subscribe(notifications => {
        expect(notifications.length).toBe(3);
        expect(notifications[0].message).toBe('First notification');
        expect(notifications[1].message).toBe('Second notification');
        expect(notifications[2].message).toBe('Third notification');
      });
    });
  });

  describe('remove', () => {
    it('should remove specific notification by id', () => {
      service.show('success', 'First notification', 0);
      service.show('error', 'Second notification', 0);

      let notificationId: string;
      service.notifications$.subscribe(notifications => {
        if (notifications.length === 2) {
          notificationId = notifications[0].id;
        }
      });

      service.remove(notificationId!);

      service.notifications$.subscribe(notifications => {
        expect(notifications.length).toBe(1);
        expect(notifications[0].message).toBe('Second notification');
      });
    });

    it('should handle removing non-existent notification', () => {
      service.show('success', 'Test notification', 0);

      service.remove('non-existent-id');

      service.notifications$.subscribe(notifications => {
        expect(notifications.length).toBe(1);
        expect(notifications[0].message).toBe('Test notification');
      });
    });
  });

  describe('clear', () => {
    it('should remove all notifications', () => {
      service.show('success', 'First notification', 0);
      service.show('error', 'Second notification', 0);
      service.show('warning', 'Third notification', 0);

      service.clear();

      service.notifications$.subscribe(notifications => {
        expect(notifications.length).toBe(0);
      });
    });
  });

  describe('convenience methods', () => {
    it('should create success notification', () => {
      service.success('Success message');

      service.notifications$.subscribe(notifications => {
        expect(notifications.length).toBe(1);
        expect(notifications[0].type).toBe('success');
        expect(notifications[0].message).toBe('Success message');
      });
    });

    it('should create error notification', () => {
      service.error('Error message');

      service.notifications$.subscribe(notifications => {
        expect(notifications.length).toBe(1);
        expect(notifications[0].type).toBe('error');
        expect(notifications[0].message).toBe('Error message');
      });
    });

    it('should create warning notification', () => {
      service.warning('Warning message');

      service.notifications$.subscribe(notifications => {
        expect(notifications.length).toBe(1);
        expect(notifications[0].type).toBe('warning');
        expect(notifications[0].message).toBe('Warning message');
      });
    });

    it('should create info notification', () => {
      service.info('Info message');

      service.notifications$.subscribe(notifications => {
        expect(notifications.length).toBe(1);
        expect(notifications[0].type).toBe('info');
        expect(notifications[0].message).toBe('Info message');
      });
    });

    it('should use custom duration when provided', (done) => {
      const customDuration = 150;
      service.success('Custom duration test', customDuration);

      setTimeout(() => {
        service.notifications$.subscribe(notifications => {
          expect(notifications.length).toBe(0);
          done();
        });
      }, customDuration + 50);
    });
  });

  describe('generateId', () => {
    it('should generate unique IDs', () => {
      service.show('success', 'First', 0);
      service.show('success', 'Second', 0);

      service.notifications$.subscribe(notifications => {
        if (notifications.length === 2) {
          expect(notifications[0].id).not.toBe(notifications[1].id);
          expect(notifications[0].id).toBeDefined();
          expect(notifications[1].id).toBeDefined();
        }
      });
    });
  });
});