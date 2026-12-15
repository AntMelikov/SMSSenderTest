<script lang="ts">
  import type { Filters } from '../types';
  import { countries } from '../data/countries';
  import { operators } from '../data/operators';

  let { filters = $bindable() }: { filters: Filters } = $props();
  let availableOperators = $derived(
    filters.countryCode
      ? operators.filter((o) => o.country.code === filters.countryCode)
      : operators,
  );
</script>

<div class="mx-4 mb-4 flex gap-2">
  <input
    bind:value={filters.search}
    type="tel"
    placeholder="Search by number"
    class="border border-gray-300 rounded px-3 py-2"
  />

  <select
    bind:value={filters.countryCode}
    onchange={() => (filters.operatorId = '')}
    class="border border-gray-300 rounded px-3 py-2"
  >
    <option value="">All countries</option>
    {#each countries as country (country.code)}
      <option value={country.code}>{country.name}</option>
    {/each}
  </select>

  <select bind:value={filters.operatorId} class="border border-gray-300 rounded px-3 py-2">
    <option value="">All operators</option>
    {#each availableOperators as operator (operator.id)}
      <option value={operator.id}>{operator.name} ({operator.country.code})</option>
    {/each}
  </select>
</div>
