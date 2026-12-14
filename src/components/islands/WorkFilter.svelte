<script lang="ts">
  import { onMount } from 'svelte';
  import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/svelte/tabs';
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

  let selected = $state('all');

  function filterCards(category: string | null): void {
    if (typeof document === 'undefined' || category === null) return;

    document.querySelectorAll<HTMLElement>('[data-work-card]').forEach((card) => {
      card.hidden = category !== 'all' && card.dataset.category !== category;
    });
  }

  onMount(() => {
    ensureAgent();
  });
</script>

<div class="work-filter">
  <Tabs
    class="work-filter-tabs"
    bind:value={selected}
    onValueChange={(value) => filterCards(value)}
  >
    <TabsList aria-label="Work category">
      {#each categories as category (category.value)}
        <TabsTab value={category.value}>{category.label}</TabsTab>
      {/each}
    </TabsList>
    <TabsPanel value={selected}>
      <slot />
    </TabsPanel>
  </Tabs>
</div>

<style>
  .work-filter :global([data-slot='tabs-list']) {
    display: flex;
    flex-wrap: wrap;
    gap: var(--s2);
    padding-bottom: var(--s3);
    border-bottom: 1px solid var(--rule);
  }

  .work-filter :global([data-slot='tabs-tab']) {
    min-height: 44px;
    padding: 0.5rem 1rem;
    border: 1px solid transparent;
    border-radius: var(--radius);
    background: transparent;
    color: var(--muted);
    font: inherit;
  }

  .work-filter :global([data-slot='tabs-tab'][data-selected]) {
    border-color: var(--stroke-2);
    background: var(--surface);
    color: var(--text);
  }

  .work-filter :global([data-slot='tabs-panel']) {
    margin-top: var(--s4);
  }
</style>
