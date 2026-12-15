<script lang="ts">
  import { onMount } from 'svelte';
  import { DEFAULT_BUDGET_EUR, DEFAULT_MAX_RETRIES, MAX_RETRIES_LIMIT } from '../../config';
  import type { PhoneNumber, Settings } from '../../types';
  import { formatPrice } from '../../utils/format';
  import NumberField from '../ui/NumberField.svelte';
  import { cutToSmsLimit, estimateCost, fitsSmsLimit, parseTexts, smsLimit } from '../../utils/settings';

  interface Props {
    phones: PhoneNumber[];
    onClose: () => void;
    onStart: (settings: Settings) => void;
  }

  let { phones, onClose, onStart }: Props = $props();

  let dialog: HTMLDialogElement;

  let textsInput = $state('');
  let maxMessages = $derived(phones.length);
  let maxRetries = $state(DEFAULT_MAX_RETRIES);
  let budget = $state(DEFAULT_BUDGET_EUR);
  let cursorLine = $state<number | null>(null);
  let currentLine = $derived(cursorLine === null ? null : textsInput.split('\n')[cursorLine]);
  let texts = $derived(parseTexts(textsInput));
  let budgetCents = $derived(Math.round(budget * 100));
  let estimatedCents = $derived(estimateCost(phones, maxMessages));
  let overBudget = $derived(estimatedCents > budgetCents);

  let canStart = $derived(
    texts.length > 0 &&
      Number.isInteger(maxMessages) &&
      Number.isInteger(maxRetries) &&
      maxMessages >= 1 &&
      maxMessages <= phones.length &&
      maxRetries >= 0 &&
      maxRetries <= MAX_RETRIES_LIMIT &&
      budget > 0,
  );

  onMount(() => dialog.showModal());

  function handleTextsInput(event: Event & { currentTarget: HTMLTextAreaElement }) {
    const textarea = event.currentTarget;
    if (fitsSmsLimit(textarea.value)) {
      textsInput = textarea.value;
      return;
    }
    const pasted = event instanceof InputEvent && event.inputType === 'insertFromPaste';
    const newValue = pasted ? cutToSmsLimit(textarea.value) : textsInput;
    const cursor = textarea.selectionStart - (textarea.value.length - newValue.length);
    textsInput = newValue;
    textarea.value = newValue;
    textarea.setSelectionRange(cursor, cursor);
  }

  function trackCursor(event: Event & { currentTarget: HTMLTextAreaElement }) {
    const textarea = event.currentTarget;
    cursorLine = textarea.value.slice(0, textarea.selectionStart).split('\n').length - 1;
  }

  function start() {
    onStart({ texts, maxMessages, maxRetries, budgetCents });
  }
</script>

<dialog
  bind:this={dialog}
  onclose={onClose}
  class="m-auto w-full max-w-2xl rounded-lg p-6 shadow-xl backdrop:bg-black/40"
>
  <h2 class="mb-4 text-lg font-bold">Campaign settings</h2>

  <div class="flex flex-col gap-4 text-sm">
    <label class="flex flex-col gap-1">
      <span class="font-medium">Texts (one per line)</span>
      <textarea
        value={textsInput}
        oninput={(event) => {
          handleTextsInput(event);
          trackCursor(event);
        }}
        onclick={trackCursor}
        onkeyup={trackCursor}
        onfocus={trackCursor}
        onblur={() => (cursorLine = null)}
        rows="4"
        wrap="off"
        class="field"></textarea>
      <div class="flex justify-between text-muted">
        <span>Variants: {texts.length}</span>
        {#if cursorLine !== null && currentLine !== null}
          {@const left = smsLimit(currentLine) - currentLine.length}
          <span class:text-error={left === 0}>
            Text {cursorLine + 1}: {currentLine.length} of {smsLimit(currentLine)}
          </span>
        {/if}
      </div>
    </label>

    <div class="grid grid-cols-3 gap-3">
      <NumberField
        label="Max messages"
        bind:value={maxMessages}
        min={1}
        max={phones.length}
        maxError={`Not more than selected numbers (${phones.length})`}
      />
      <NumberField
        label="Retries"
        bind:value={maxRetries}
        min={0}
        max={MAX_RETRIES_LIMIT}
      />
      <NumberField
        label="Budget, €"
        bind:value={budget}
        min={0}
        step="any"
      />
    </div>

    <p class:text-error={overBudget}>
      Estimated cost: <span class="font-medium">{formatPrice(estimatedCents)}</span>
      {#if overBudget}
        - exceeds budget
      {/if}
    </p>
  </div>

  <div class="mt-6 flex justify-end gap-2 text-sm">
    <button
      onclick={() => dialog.close()}
      class="btn-secondary"
    >
      Cancel
    </button>
    <button
      onclick={start}
      disabled={!canStart}
      class="btn-primary"
    >
      Start
    </button>
  </div>
</dialog>
