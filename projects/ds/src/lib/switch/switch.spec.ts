import { TestBed } from '@angular/core/testing';
import { BsSwitch } from './switch';

describe('BsSwitch', () => {
  it('bascule aria-checked au clic', async () => {
    const fixture = TestBed.createComponent(BsSwitch);
    await fixture.whenStable();
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    expect(button.getAttribute('aria-checked')).toBe('false');

    button.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-checked')).toBe('true');
    expect(fixture.componentInstance.checked()).toBe(true);
  });

  it('ne bascule pas quand il est désactivé', async () => {
    const fixture = TestBed.createComponent(BsSwitch);
    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();
    fixture.nativeElement.querySelector('button').click();
    await fixture.whenStable();
    expect(fixture.componentInstance.checked()).toBe(false);
  });
});
