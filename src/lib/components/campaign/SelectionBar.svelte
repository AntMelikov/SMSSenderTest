<script lang="ts">
  interface Props {
    selectedCount: number;
    canSelectAll: boolean;
    running: boolean;
    onSelectAll: () => void;
    onClear: () => void;
    onStart: () => void;
    onStop: () => void;
  }

  let { selectedCount, canSelectAll, running, onSelectAll, onClear, onStart, onStop }: Props =
    $props();
</script>

<div class="flex flex-wrap items-center gap-2 px-4 py-3 text-sm whitespace-nowrap">
  <button
    onclick={onSelectAll}
    disabled={!canSelectAll}
    class="btn-secondary"
  >
    Select all found
  </button>
  <button
    onclick={onClear}
    disabled={selectedCount === 0}
    class="btn-secondary"
  >
    Clear selection
  </button>
  <span class="ml-2 text-muted">Selected: {selectedCount}</span>
  {#if running}
    <button
      onclick={onStop}
      class="btn-secondary ml-auto"
    >
      Stop
    </button>
  {:else}
    <button
      onclick={onStart}
      disabled={selectedCount === 0}
      class="btn-primary ml-auto"
    >
      Start
    </button>
  {/if}
</div>
