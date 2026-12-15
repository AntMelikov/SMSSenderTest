<script lang="ts">
  import PhoneTable from './lib/components/PhoneTable.svelte';
  import { mockPhones } from './lib/data/generate';
  import { digitsOnly } from './lib/utils/format';
  import type { PhoneNumber } from './lib/types';

  let search = $state('');

  let filteredPhones = $derived.by(() => {
    if (!/^[\d\s+()-]*$/.test(search)) return [];

    const query = digitsOnly(search);
    const startsWithPlus = search.trim().startsWith('+');

    return mockPhones.filter((phone) => {
      const digits = digitsOnly(phone.number);
      return startsWithPlus ? digits.startsWith(query) : digits.includes(query);
    });
  });
</script>

<h1 class="text-2xl font-bold p-4">SMS Sender</h1>
<input
  bind:value={search}
  type="tel"
  placeholder="Search by number"
  class="mx-4 mb-4 border border-gray-300 rounded px-3 py-2"
/>

{#if filteredPhones.length === 0}
  <p class="px-4 text-gray-500">No numbers found</p>
{:else}
  <PhoneTable phones={filteredPhones} />
{/if}
