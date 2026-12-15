<script lang="ts">
  import type { LogEntry } from '../../types';
  import { formatLogEntry } from '../../utils/formatLog';
  import TrashIcon from '../ui/icons/TrashIcon.svelte';

  interface Props {
    entries: LogEntry[];
    onClear: () => void;
  }

  let { entries, onClear }: Props = $props();

  let container: HTMLDivElement;

  $effect(() => {
    if (entries.length > 0) {
      container.scrollTop = container.scrollHeight;
    }
  });
</script>

<div class="relative border-t border-line">
  <div
    bind:this={container}
    class="h-40 overflow-y-auto px-4 py-2 font-mono text-xs"
  >
    {#if entries.length === 0}
      <p class="text-muted">Log is empty</p>
    {:else}
      {#each entries as entry, i (i)}
        <p
          class:text-error={entry.kind === 'failed' || entry.kind === 'stopped'}
          class:font-bold={entry.kind === 'start' || entry.kind === 'finished'}
        >
          {formatLogEntry(entry)}
        </p>
      {/each}
    {/if}
  </div>

  {#if entries.length > 0}
    <button
      onclick={onClear}
      title="Clear log"
      aria-label="Clear log"
      class="absolute top-2 right-4 rounded bg-white p-1 text-muted hover:text-error"
    >
      <TrashIcon />
    </button>
  {/if}
</div>
