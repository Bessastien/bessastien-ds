import { TestBed } from '@angular/core/testing';
import { BsSquishText } from './squish-text';

describe('BsSquishText', () => {
  it('garde le texte lisible et découpe une lettre par élément', async () => {
    const fixture = TestBed.createComponent(BsSquishText);
    fixture.componentRef.setInput('text', 'Salut toi');
    await fixture.whenStable();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.bs-visually-hidden')?.textContent).toBe('Salut toi');
    expect(el.querySelectorAll(".char").length).toBe(8);
    expect(el.querySelectorAll(".word").length).toBe(2);
  });
});
