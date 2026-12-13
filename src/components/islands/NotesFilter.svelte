<script lang="ts">
  import { onMount } from 'svelte';
  import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/svelte/tabs';
  import { ensureAgent } from '../../lib/agent';

  const topics = [
    { value: 'all', label: 'All' },
    { value: 'Architecture', label: 'Architecture' },
    { value: 'Document Intelligence', label: 'Document Intelligence' },
    { value: 'Agentic AI', label: 'Agentic AI' },
    { value: 'AWS', label: 'AWS' },
    { value: 'Azure', label: 'Azure' },
  ];

  let selected = $state('all');

  function filterCards(topic: string | null): void {
    if (typeof document === 'undefined' || topic === null) return;

    document.querySelectorAll<HTMLElement>('[data-writing-card]').forEach((card) => {
      const topics = card.dataset.topics?.split(',') ?? [];
      card.hidden = topic !== 'all' && !topics.includes(topic);
    });
  }

  onMount(() => {
    ensureAgent();
  });
</script>

<div class="notes-filter">
  <Tabs
    class="notes-filter-tabs"
    bind:value={selected}
    onValueChange={(value) => filterCards(value)}
  >
    <TabsList aria-label="Note topic">
      {#each topics as topic (topic.value)}
        <TabsTab value={topic.value}>{topic.label}</TabsTab>
      {/each}
    </TabsList>
    <TabsPanel value={selected}>
      <slot />
    </TabsPanel>
  </Tabs>
</div>

<style>
  .notes-filter :global([data-slot='tabs-list']) {
    display: flex;
    flex-wrap: wrap;
    gap: var(--s2);
    padding-bottom: var(--s3);
    border-bottom: 1px solid var(--rule);
  }

  .notes-filter :global([data-slot='tabs-tab']) {
    min-height: 44px;
    padding: 0.5rem 1rem;
    border: 1px solid transparent;
    border-radius: var(--radius);
    background: transparent;
    color: var(--muted);
    font: inherit;
  }

  .notes-filter :global([data-slot='tabs-tab'][data-selected]) {
    border-color: var(--stroke-2);
    background: var(--surface);
    color: var(--text);
  }

  .notes-filter :global([data-slot='tabs-panel']) {
    margin-top: var(--s4);
  }
</style>
