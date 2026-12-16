import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { BsField, BsInput } from './field';

@Component({
  imports: [BsField, BsInput],
  template: `<bs-field label="E-mail" hint="On ne le partage pas." [error]="error()"><input bsInput /></bs-field>`,
})
class Host {
  readonly error = signal<string | undefined>(undefined);
}

describe('BsField', () => {
  it("relie l'étiquette, l'aide et l'erreur au champ", async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const el: HTMLElement = fixture.nativeElement;
    const inputEl = el.querySelector('input')!;
    const label = el.querySelector('label')!;

    expect(label.htmlFor).toBe(inputEl.id);
    const hintId = inputEl.getAttribute('aria-describedby')!;
    expect(el.querySelector('#' + hintId)?.textContent).toContain('On ne le partage pas.');
    expect(inputEl.hasAttribute('aria-invalid')).toBe(false);

    fixture.componentInstance.error.set('Il manque la fin de l’adresse.');
    await fixture.whenStable();
    expect(inputEl.getAttribute('aria-invalid')).toBe('true');
    expect(el.querySelector('#' + inputEl.getAttribute('aria-describedby'))?.textContent).toContain('Il manque');
  });
});
