<script lang="ts">
  import { onMount } from 'svelte';
  import { Button } from '@ui-sdk/svelte/button';
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
  } from '@ui-sdk/svelte/select';
  import { site } from '../../data/site';
  import { ensureAgent } from '../../lib/agent';

  const needs = [
    'AI workflows & agents',
    'AI product / MVP',
    'Fractional CTO',
    'Founder: build together',
    'Investor: Taskflo',
  ];

  let selectedNeed = $state<string | null>(null);
  let enhanced = $state(false);

  const bookingHref = $derived.by(() => {
    if (!selectedNeed) return '/call/';

    const url = new URL(site.call);
    url.searchParams.set('notes', selectedNeed);
    return url.toString();
  });

  onMount(() => {
    ensureAgent();
    enhanced = true;
  });
</script>

{#if enhanced}
  <div class="need-picker">
    <Select bind:value={selectedNeed} items={needs}>
      <SelectLabel>What do you need?</SelectLabel>
      <SelectTrigger>
        <SelectValue placeholder="Choose an option" />
      </SelectTrigger>
      <SelectContent>
        {#each needs as need (need)}
          <SelectItem value={need}>{need}</SelectItem>
        {/each}
      </SelectContent>
    </Select>
    <Button class="button" aria-label="Book a free intro call">
      {#snippet render({ props })}
        <a {...props} href={bookingHref}>Book a free intro call ↗</a>
      {/snippet}
    </Button>
  </div>
{:else}
  <form class="need-picker need-picker-fallback" action={site.call} method="get">
    <label for="need-picker-native">What do you need?</label>
    <select id="need-picker-native" name="notes">
      <option value="">Choose an option</option>
      {#each needs as need (need)}
        <option value={need}>{need}</option>
      {/each}
    </select>
    <button class="button" type="submit">Book a free intro call ↗</button>
  </form>
{/if}

<style>
  .need-picker {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--s4);
  }

  .need-picker :global(.button),
  .need-picker-fallback .button {
    justify-self: start;
  }

  .need-picker :global([data-slot='select-label']),
  .need-picker-fallback label {
    display: block;
    margin-bottom: var(--s2);
    color: var(--text);
    font-size: 1rem;
  }

  .need-picker :global([data-slot='select-trigger']),
  .need-picker-fallback select {
    display: flex;
    width: 100%;
    min-height: 44px;
    align-items: center;
    justify-content: space-between;
    gap: var(--s4);
    padding: 0.5rem 0.875rem;
    border: 1px solid var(--stroke-2);
    border-radius: var(--radius);
    background: var(--surface);
    color: var(--text);
    font: inherit;
    text-align: left;
  }

  .need-picker :global([data-slot='select-content']) {
    z-index: 20;
    min-width: var(--anchor-width);
    max-height: min(20rem, var(--available-height));
    overflow-y: auto;
    padding: var(--s2);
    border: 1px solid var(--stroke-2);
    border-radius: var(--panel-radius);
    background: var(--surface);
    color: var(--text);
    box-shadow: var(--shadow-8);
  }

  .need-picker :global([data-slot='select-item']) {
    display: flex;
    min-height: 44px;
    align-items: center;
    padding: 0.5rem 0.75rem;
    border-radius: var(--radius);
    color: var(--text);
    cursor: pointer;
  }

  .need-picker :global([data-slot='select-item'][data-highlighted]),
  .need-picker :global([data-slot='select-item'][data-selected]) {
    background: var(--bg-2);
  }

  .need-picker-fallback select {
    appearance: auto;
  }

  @media (max-width: 600px) {
    .need-picker {
      grid-template-columns: 1fr;
    }

    .need-picker :global([data-slot='button']),
    .need-picker-fallback .button {
      width: 100%;
    }
  }
</style>
