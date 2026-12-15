<script lang="ts">
  import PhoneFilters from '../components/PhoneFilters.svelte';
  import PhoneTable from '../components/PhoneTable.svelte';
  import SelectionBar from '../components/SelectionBar.svelte';
  import { CampaignState } from '../state/campaign.svelte';

  const campaign = new CampaignState();
</script>

<div class="flex h-screen flex-col">
  <header>
    <h1 class="p-4 text-2xl font-bold">SMS Sender</h1>
    <PhoneFilters bind:filters={campaign.filters} />
  </header>

  <main class="min-h-0 flex-1 overflow-auto">
    {#if campaign.filteredPhones.length === 0}
      <p class="px-4 text-gray-500">No numbers found</p>
    {:else}
      <PhoneTable
        phones={campaign.filteredPhones}
        selectedIds={campaign.selectedIds}
      />
    {/if}
  </main>

  <footer class="border-t border-gray-200">
    <SelectionBar
      selectedCount={campaign.selectedIds.size}
      canSelectAll={campaign.filteredPhones.length > 0}
      onSelectAll={campaign.selectAllFound}
      onClear={campaign.clearSelection}
      onStart={() => {}}
    />
    <div class="h-20 overflow-y-auto border-t border-gray-200 px-4 py-2 text-sm text-gray-400">
      Log
    </div>
  </footer>
</div>
