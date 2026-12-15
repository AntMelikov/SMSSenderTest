<script lang="ts">
  import PhoneFilters from './lib/components/PhoneFilters.svelte';
  import PhoneTable from './lib/components/PhoneTable.svelte';
  import { mockPhones } from './lib/data/generate';
  import { filterPhones } from './lib/utils/filterPhones';
  import type { Filters } from './lib/types';

  let filters = $state<Filters>({ search: '', countryCode: '', operatorId: '' });

  let filteredPhones = $derived(filterPhones(mockPhones, filters));
</script>

<h1 class="text-2xl font-bold p-4">SMS Sender</h1>
<PhoneFilters bind:filters />

{#if filteredPhones.length === 0}
  <p class="px-4 text-gray-500">No numbers found</p>
{:else}
  <PhoneTable phones={filteredPhones} />
{/if}
