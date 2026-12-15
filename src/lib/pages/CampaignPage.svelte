<script lang="ts">
  import CampaignLog from '../components/campaign/CampaignLog.svelte';
  import PhoneFilters from '../components/campaign/PhoneFilters.svelte';
  import PhoneTable from '../components/campaign/PhoneTable.svelte';
  import SelectionBar from '../components/campaign/SelectionBar.svelte';
  import SettingsModal from '../components/campaign/SettingsModal.svelte';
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
      <p class="px-4 text-muted">No numbers found</p>
    {:else}
      <PhoneTable
        phones={campaign.filteredPhones}
        selectedIds={campaign.selectedIds}
      />
    {/if}
  </main>

  <footer class="border-t border-line">
    <SelectionBar
      selectedCount={campaign.selectedIds.size}
      canSelectAll={campaign.filteredPhones.length > 0}
      running={campaign.running}
      onSelectAll={campaign.selectAllFound}
      onClear={campaign.clearSelection}
      onStart={campaign.openSettings}
      onStop={campaign.stop}
    />
    <CampaignLog
      entries={campaign.log}
      onClear={campaign.clearLog}
    />
  </footer>
</div>

{#if campaign.settingsOpen}
  <SettingsModal
    phones={campaign.selectedPhones}
    onClose={campaign.closeSettings}
    onStart={campaign.start}
  />
{/if}
