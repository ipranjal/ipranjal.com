<script lang="ts">
  import { onMount } from 'svelte';
  import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@ui-sdk/svelte/select';
  import { ensureAgent } from '../../lib/agent';

  const needs = ['AI workflows & agents', 'AI products & MVPs', 'Fractional CTO', 'Build together, or back Taskflo AI'];
  let enhanced = $state(false);

  onMount(() => {
    ensureAgent();
    enhanced = true;
  });

  function chooseNeed(value: string | null): void {
    const note = document.querySelector<HTMLTextAreaElement>('#connect-notes');
    if (!value || !note) return;
    note.value += `${note.value.trim() ? '\n' : ''}${value}`;
  }
</script>

{#if enhanced}
  <div class="need-picker">
    <Select items={needs} onValueChange={chooseNeed}>
      <SelectLabel>What do you need?</SelectLabel>
      <SelectTrigger><SelectValue placeholder="Choose an option" /></SelectTrigger>
      <SelectContent>
        {#each needs as need (need)}<SelectItem value={need}>{need}</SelectItem>{/each}
      </SelectContent>
    </Select>
  </div>
{:else}
  <p>Tell me what you need in the <a href="#connect">note below</a>.</p>
{/if}

<style>
  .need-picker { display: grid; gap: 12px; max-width: 32rem; }
  .need-picker :global([data-slot='select-trigger']) { display: flex; justify-content: space-between; align-items: center; min-height: 48px; padding: 12px 18px; border: 1px solid var(--stroke-2); border-radius: 999px; background: var(--surface); color: var(--text); font: inherit; }
  .need-picker :global([data-slot='select-content']) { padding: 8px; border: 1px solid var(--stroke-2); border-radius: 16px; background: #111827; color: white; }
  .need-picker :global([data-slot='select-item']) { padding: 10px 14px; border-radius: 8px; }
  .need-picker :global([data-slot='select-item'][data-highlighted]) { background: #663af3; }
</style>
