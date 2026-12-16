import { TestBed } from '@angular/core/testing';
import { BsLanguageSwitcher } from './language-switcher';

describe('BsLanguageSwitcher', () => {
  const languages = [
    { code: 'fr', label: 'Français' },
    { code: 'en', label: 'English' },
  ];

  it('marque la langue courante et change au clic', async () => {
    const fixture = TestBed.createComponent(BsLanguageSwitcher);
    fixture.componentRef.setInput('languages', languages);
    fixture.componentRef.setInput('current', 'fr');
    await fixture.whenStable();

    const buttons: HTMLButtonElement[] = Array.from(fixture.nativeElement.querySelectorAll('button'));
    expect(buttons.map((b) => b.textContent?.trim())).toEqual(['FR Français', 'EN English']);
    expect(buttons[0].getAttribute('aria-pressed')).toBe('true');

    buttons[1].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.current()).toBe('en');
    expect(buttons[1].getAttribute('aria-pressed')).toBe('true');
  });

  it('affiche les noms complets en variante penchée', async () => {
    const fixture = TestBed.createComponent(BsLanguageSwitcher);
    fixture.componentRef.setInput('languages', languages);
    fixture.componentRef.setInput('current', 'fr');
    fixture.componentRef.setInput('variant', 'tilted');
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Français');
  });
});
