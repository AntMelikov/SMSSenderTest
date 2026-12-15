<script lang="ts">
  interface Props {
    label: string;
    value: number;
    min?: number;
    max?: number;
    step?: 'any';
    maxError?: string;
  }

  let { label, value = $bindable(), min, max, step, maxError }: Props = $props();

  let allowDecimals = $derived(step === 'any');

  let error = $derived.by(() => {
    if (value == null) return 'Required';
    if (!allowDecimals && !Number.isInteger(value)) return 'Whole number only';
    if (min !== undefined && value < min) return `Minimum is ${min}`;
    if (max !== undefined && value > max) return maxError ?? `Maximum is ${max}`;
    return '';
  });

  let touched = $state(false);
  let showError = $derived(touched && error !== '');
</script>

<label class="flex flex-col gap-1">
  <span class="font-medium">{label}</span>
  <input
    type="number"
    bind:value
    {min}
    {max}
    {step}
    onblur={() => (touched = true)}
    aria-invalid={showError}
    class="field"
  />
  {#if showError}
    <span class="text-xs text-error">{error}</span>
  {/if}
</label>
