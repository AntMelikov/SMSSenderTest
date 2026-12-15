<script lang="ts">
  interface Props {
    selectedCount: number;
    canSelectAll: boolean;
    onSelectAll: () => void;
    onClear: () => void;
    onStart: () => void;
  }

  let { selectedCount, canSelectAll, onSelectAll, onClear, onStart }: Props = $props();
</script>

<div class="mx-4 mb-4 flex items-center gap-2 text-sm">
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
  <span class="ml-2 text-gray-500">Selected: {selectedCount}</span>
  <button
    onclick={onStart}
    disabled={selectedCount === 0}
    class="btn-primary ml-auto"
  >
    Start
  </button>
</div>
