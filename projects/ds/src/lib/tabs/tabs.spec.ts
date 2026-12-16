import { TestBed } from '@angular/core/testing';
import { BsTabs } from './tabs';

describe('BsTabs', () => {
  async function setup() {
    const fixture = TestBed.createComponent(BsTabs);
    fixture.componentRef.setInput('tabs', [
      { id: 'all', label: 'Tous' },
      { id: 'web', label: 'Web' },
      { id: 'school', label: 'École' },
    ]);
    fixture.componentRef.setInput('selected', 'all');
    fixture.componentRef.setInput('ariaLabel', 'Filtrer les projets');
    await fixture.whenStable();
    const tabs: HTMLButtonElement[] = Array.from(fixture.nativeElement.querySelectorAll('[role="tab"]'));
    return { fixture, tabs };
  }

  it("ne laisse que l'onglet choisi dans l'ordre de tabulation", async () => {
    const { tabs } = await setup();
    expect(tabs.map((t) => t.tabIndex)).toEqual([0, -1, -1]);
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');
  });

  it('se déplace avec les flèches, Début et Fin', async () => {
    const { fixture, tabs } = await setup();
    const key = async (k: string) => {
      tabs[0].dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));
      await fixture.whenStable();
      return fixture.componentInstance.selected();
    };
    expect(await key('ArrowRight')).toBe('web');
    expect(await key('End')).toBe('school');
    expect(await key('ArrowRight')).toBe('all');
    expect(await key('ArrowLeft')).toBe('school');
    expect(await key('Home')).toBe('all');
  });
});
