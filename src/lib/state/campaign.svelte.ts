import { SvelteSet } from 'svelte/reactivity';
import { mockPhones } from '../data/generate';
import type { Filters, Settings } from '../types';
import { filterPhones } from '../utils/filterPhones';

export class CampaignState {
  filters = $state<Filters>({ search: '', countryCode: '', operatorId: '' });
  filteredPhones = $derived(filterPhones(mockPhones, this.filters));
  selectedIds = new SvelteSet<number>();
  selectedPhones = $derived(
    Array.from(this.selectedIds)
      .flatMap((id) => {
        const phone = mockPhones.find((p) => p.id === id);
        return phone ? [phone] : [];
      }),
  );

  settingsOpen = $state(false);
  settings = $state<Settings | null>(null);

  selectAllFound = () => {
    for (const phone of this.filteredPhones) {
      this.selectedIds.add(phone.id);
    }
  };

  clearSelection = () => {
    this.selectedIds.clear();
  };

  openSettings = () => {
    this.settingsOpen = true;
  };

  closeSettings = () => {
    this.settingsOpen = false;
  };

  start = (settings: Settings) => {
    this.settings = settings;
    this.settingsOpen = false;
  };
}
