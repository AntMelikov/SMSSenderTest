import { SvelteSet } from 'svelte/reactivity';
import { mockPhones } from '../data/generate';
import type { Filters } from '../types';
import { filterPhones } from '../utils/filterPhones';

export class CampaignState {
  filters = $state<Filters>({ search: '', countryCode: '', operatorId: '' });
  filteredPhones = $derived(filterPhones(mockPhones, this.filters));
  selectedIds = new SvelteSet<number>();

  selectAllFound = () => {
    for (const phone of this.filteredPhones) {
      this.selectedIds.add(phone.id);
    }
  };

  clearSelection = () => {
    this.selectedIds.clear();
  };
}
