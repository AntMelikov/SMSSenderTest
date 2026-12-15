import { SvelteSet } from 'svelte/reactivity';
import { mockPhones } from '../data/generate';
import { runCampaign } from '../sender/runCampaign';
import type { Filters, LogEntry, Settings } from '../types';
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
  running = $state(false);
  log = $state<LogEntry[]>([]);
  controller: AbortController | null = null;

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

  start = async (settings: Settings) => {
    this.settingsOpen = false;
    this.running = true;
    this.controller = new AbortController();

    try {
      await runCampaign(
        this.selectedPhones,
        settings,
        (entry) => this.log.push(entry),
        this.controller.signal,
      );
    } finally {
      this.running = false;
      this.controller = null;
    }
  };

  stop = () => {
    this.controller?.abort();
  };

  clearLog = () => {
    this.log = [];
  };
}
