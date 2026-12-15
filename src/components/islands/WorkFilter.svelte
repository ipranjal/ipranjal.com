<script lang="ts">
  import { onMount } from 'svelte';
  import { Toggle, ToggleGroup } from '@ui-sdk/svelte/toggle';
  import { ensureAgent } from '../../lib/agent';

  const categories = [
    { value: 'all', label: 'All' },
    { value: 'AI', label: 'AI' },
    { value: 'Fintech', label: 'Fintech' },
    { value: 'Social', label: 'Social' },
    { value: 'Foodtech', label: 'Foodtech' },
    { value: 'HealthTech', label: 'HealthTech' },
    { value: 'Platforms', label: 'Platforms' },
    { value: 'IoT', label: 'IoT' },
    { value: 'On-demand', label: 'On-demand' },
    { value: 'Open source', label: 'Open source' },
  ];

  let selected = $state(['all']);

  function filterCards(category: string | null): void {
    if (typeof document === 'undefined' || category === null) return;

    document.querySelectorAll<HTMLElement>('[data-work-card]').forEach((card) => {
      card.hidden = category !== 'all' && card.dataset.category !== category;
    });
  }

  onMount(() => {
    ensureAgent();
    const readLocation = () => {
      const tag = new URL(window.location.href).searchParams.get('tag');
      const category = categories.find(item => item.value === tag)?.value ?? 'all';
      selected = [category];
      filterCards(category);
    };
    readLocation();
    window.addEventListener('popstate', readLocation);
    return () => window.removeEventListener('popstate', readLocation);
  });

  function selectCategory(values: string[]): void {
    const category = values[0] ?? 'all';
    filterCards(category);
    const url = new URL(window.location.href);
    if (category === 'all') url.searchParams.delete('tag');
    else url.searchParams.set('tag', category);
    window.history.pushState(null, '', url);
  }
</script>

<div class="work-filter">
  <ToggleGroup
    class="work-filter-tabs"
    aria-label="Work category"
    deselectable={false}
    bind:value={selected}
    onValueChange={selectCategory}
  >
    {#each categories as category (category.value)}
      <Toggle value={category.value}>{category.label}</Toggle>
    {/each}
  </ToggleGroup>
  <div class="work-filter-results"><slot /></div>
</div>

<style>
  .work-filter :global(.work-filter-tabs) {
    display: flex;
    flex-wrap: wrap;
    gap: var(--s2);
  }

  .work-filter :global([data-slot='toggle']) {
    min-height: 40px;
    padding: 0.5rem 1rem;
    border: 1px solid var(--stroke-2);
    border-radius: 999px;
    background: transparent;
    color: var(--muted);
    font: inherit;
  }

  .work-filter :global([data-slot='toggle'][aria-pressed='true']) {
    border-color: #663af3;
    background: #663af3;
    color: white;
  }

  .work-filter-results {
    margin-top: var(--s6);
  }
</style>
