<script lang="ts">
  import { onMount } from 'svelte';
  import {
    Carousel,
    CarouselContent,
    CarouselIndicator,
    CarouselIndicatorGroup,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
    CarouselViewport,
  } from '@ui-sdk/svelte/carousel';
  import { ensureAgent } from '../../lib/agent';

  interface GalleryImage {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  }

  interface Props {
    images: GalleryImage[];
  }

  let { images }: Props = $props();

  onMount(() => {
    ensureAgent();
  });
</script>

{#if images.length > 0}
  <div class="project-gallery">
    <Carousel aria-label="Project gallery" slidesPerPage={1}>
      <CarouselViewport>
        <CarouselContent>
          {#each images as image, index (index)}
            <CarouselItem>
              <figure><img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="lazy"
                decoding="async"
              /><figcaption>{image.alt}</figcaption></figure>
            </CarouselItem>
          {/each}
        </CarouselContent>
      </CarouselViewport>
      <div class="gallery-arrows"><CarouselPrevious aria-label="Previous image">←</CarouselPrevious><CarouselNext aria-label="Next image">→</CarouselNext></div>
      <CarouselIndicatorGroup aria-label="Choose a gallery image">
        {#each images as image, index (index)}
          <CarouselIndicator page={index + 1} aria-label={image.alt} />
        {/each}
      </CarouselIndicatorGroup>
    </Carousel>
  </div>
{/if}

<style>
  .project-gallery {
    min-width: 0;
  }

  .project-gallery :global([data-slot='carousel-viewport']) {
    overflow: auto hidden;
    scroll-snap-type: x mandatory;
  }

  .project-gallery :global([data-slot='carousel-content']) {
    display: flex;
  }

  .project-gallery :global([data-slot='carousel-item']) {
    flex: 0 0 100%;
    min-width: 0;
    scroll-snap-align: start;
  }
  .project-gallery img { width: 100%; max-height: 650px; object-fit: contain; }
  .project-gallery figcaption { margin-top: 12px; color: var(--muted); }
  .gallery-arrows { display: flex; justify-content: flex-end; gap: 8px; }
  .gallery-arrows :global(button) { min-width: 44px; min-height: 44px; border: 1px solid var(--stroke-2); border-radius: 50%; background: var(--surface); color: var(--text); }

  .project-gallery :global([data-slot='carousel-indicator-group']) {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--s3);
    margin-top: var(--s4);
  }

  .project-gallery :global([data-slot='carousel-indicator']) {
    width: 0.75rem;
    height: 0.75rem;
    padding: 0;
    border: 1px solid var(--blue);
    border-radius: 50%;
    background: transparent;
  }

  .project-gallery :global([data-slot='carousel-indicator'][data-selected]) {
    background: var(--link);
  }
</style>
