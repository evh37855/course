<template>
  <div class="docs-layout">
    <AppHeader />
    <div class="docs-container">
      <AppSidebar />
      <main class="docs-main">
        <slot />
      </main>
      <DocsToc :links="tocLinks" />
    </div>
  </div>
</template>

<script setup lang="ts">
// TOC links are injected from the page via provide/inject
const tocLinks = inject('tocLinks', ref([]))
</script>
