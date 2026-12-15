<script lang="ts">
  import type { SvelteSet } from 'svelte/reactivity';
  import type { PhoneNumber } from '../../types';
  import { formatPrice } from '../../utils/format';

  let { phones, selectedIds }: { phones: PhoneNumber[]; selectedIds: SvelteSet<number> } = $props();

  function toggle(id: number) {
    if (selectedIds.has(id)) {
      selectedIds.delete(id);
    } else {
      selectedIds.add(id);
    }
  }
</script>

<table class="w-full text-sm whitespace-nowrap">
  <thead class="sticky top-0 bg-white">
    <tr class="border-b border-line text-left text-muted *:px-3 *:py-2 *:font-medium">
      <th></th>
      <th>Number</th>
      <th>Country</th>
      <th>Client</th>
      <th>Operator</th>
      <th>Price</th>
    </tr>
  </thead>
  <tbody>
    {#each phones as phone (phone.id)}
      <tr
        onclick={() => toggle(phone.id)}
        class="border-b border-line *:px-3 *:py-2"
      >
        <td>
          <input
            type="checkbox"
            checked={selectedIds.has(phone.id)}
            class="rounded border-line text-primary focus:ring-primary"
          />
        </td>
        <td>{phone.number}</td>
        <td>{phone.operator.country.name}</td>
        <td>{phone.client.name}</td>
        <td>{phone.operator.name}</td>
        <td>{formatPrice(phone.operator.pricePerSmsCents)}</td>
      </tr>
    {/each}
  </tbody>
</table>
