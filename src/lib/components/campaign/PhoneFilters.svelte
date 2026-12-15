<script lang="ts">
  import type { Filters } from '../../types';
  import { countries } from '../../data/countries';
  import { operators } from '../../data/operators';

  let { filters = $bindable() }: { filters: Filters } = $props();
  let availableOperators = $derived(
    filters.countryCode
      ? operators.filter((operator) => operator.country.code === filters.countryCode)
      : operators,
  );
</script>

<div class="mx-4 mb-4 flex flex-wrap gap-2">
  <input
    bind:value={filters.search}
    type="tel"
    placeholder="Search by number"
    class="field"
  />

  <select
    bind:value={filters.countryCode}
    onchange={() => (filters.operatorId = '')}
    class="field"
  >
    <option value="">All countries</option>
    {#each countries as country (country.code)}
      <option value={country.code}>{country.name}</option>
    {/each}
  </select>

  <select
    bind:value={filters.operatorId}
    class="field"
  >
    <option value="">All operators</option>
    {#each availableOperators as operator (operator.id)}
      {@const operatorLabel = `${operator.name} (${operator.country.code})`}
      <option value={operator.id}>{operatorLabel}</option>
    {/each}
  </select>
</div>
