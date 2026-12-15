<script lang="ts">
  import { SvelteSet } from 'svelte/reactivity';
  import PhoneFilters from './lib/components/PhoneFilters.svelte';
  import PhoneTable from './lib/components/PhoneTable.svelte';
  import SelectionBar from './lib/components/SelectionBar.svelte';
  import { mockPhones } from './lib/data/generate';
  import { filterPhones } from './lib/utils/filterPhones';
  import type { Filters } from './lib/types';

  let filters = $state<Filters>({ search: '', countryCode: '', operatorId: '' });
  let filteredPhones = $derived(filterPhones(mockPhones, filters));

  const selectedIds = new SvelteSet<number>();

  function selectAllFound() {
    for (const phone of filteredPhones) {
      selectedIds.add(phone.id);
    }
  }
</script>

<h1 class="text-2xl font-bold p-4">SMS Sender</h1>
<PhoneFilters bind:filters />

<SelectionBar
  selectedCount={selectedIds.size}
  canSelectAll={filteredPhones.length > 0}
  onSelectAll={selectAllFound}
  onClear={() => selectedIds.clear()}
  onStart={() => {}}
/>

{#if filteredPhones.length === 0}
  <p class="px-4 text-gray-500">No numbers found</p>
{:else}
  <PhoneTable
    phones={filteredPhones}
    {selectedIds}
  />
{/if}
