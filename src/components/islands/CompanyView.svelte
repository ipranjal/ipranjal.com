<script lang="ts">
  import { onMount } from 'svelte';
  import { Toggle } from '@ui-sdk/svelte/toggle';
  import { ensureAgent } from '../../lib/agent';

  interface Props { name: string; src: string; alt: string; width: number; height: number }
  let { name, src, alt, width, height }: Props = $props();
  let enhanced = $state(false);
  let pressed = $state(false);
  onMount(() => { ensureAgent(); enhanced = true; });
</script>

{#if enhanced}
  <div class:company-expanded={pressed} class="company-view">
    <Toggle bind:pressed aria-label={`Show ${name} image`} class="company-view-toggle">
      {pressed ? 'What it is' : 'What it looks like'} <span aria-hidden="true">↗</span>
    </Toggle>
    {#if pressed}
      <img {src} {alt} {width} {height} loading="lazy" />
    {/if}
  </div>
{:else}
  <details class="company-view">
    <summary class="company-view-toggle">What it looks like <span aria-hidden="true">↗</span></summary>
    <img {src} {alt} {width} {height} loading="lazy" />
  </details>
{/if}
