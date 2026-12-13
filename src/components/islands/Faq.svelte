<script lang="ts">
  import { onMount } from 'svelte';
  import {
    Accordion,
    AccordionHeader,
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
  } from '@ui-sdk/svelte/accordion';
  import { ensureAgent } from '../../lib/agent';

  interface FaqItem {
    question: string;
    answer: string;
  }

  interface Props {
    items: FaqItem[];
  }

  let { items }: Props = $props();
  let enhanced = $state(false);

  onMount(() => {
    ensureAgent();
    enhanced = true;
  });
</script>

{#if enhanced}
  <Accordion
    class="faq faq-enhanced"
    aria-label="Frequently asked questions"
    collapsible
  >
    {#each items as item (item.question)}
      <AccordionItem value={item.question}>
        <AccordionHeader>
          <AccordionTrigger>{item.question}</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel><p>{item.answer}</p></AccordionPanel>
      </AccordionItem>
    {/each}
  </Accordion>
{:else}
  <div class="faq">
    {#each items as item (item.question)}
      <details>
        <summary>{item.question}</summary>
        <p>{item.answer}</p>
      </details>
    {/each}
  </div>
{/if}

<style>
  .faq-enhanced :global([data-slot='accordion-item']) {
    padding-block: var(--s6);
    border-bottom: 1px solid var(--rule);
  }

  .faq-enhanced :global([data-slot='accordion-trigger']) {
    display: flex;
    width: 100%;
    min-height: 44px;
    align-items: center;
    justify-content: space-between;
    gap: var(--s4);
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--text);
    font: inherit;
    font-size: 1.125rem;
    text-align: left;
  }

  .faq-enhanced :global([data-slot='accordion-trigger']::after) {
    width: 0.6rem;
    height: 0.6rem;
    flex: 0 0 auto;
    border-right: 2px solid var(--blue);
    border-bottom: 2px solid var(--blue);
    background: transparent;
    content: '';
    mask: none;
    transform: rotate(45deg);
    transition: transform var(--d-fast) var(--ease);
  }

  .faq-enhanced :global([data-slot='accordion-trigger'][data-open]::after) {
    transform: rotate(-135deg);
  }

  .faq-enhanced :global([data-slot='accordion-panel'] p) {
    margin-top: var(--s4);
    color: var(--muted);
  }
</style>
