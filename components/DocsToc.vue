<template>
  <div v-if="links && links.length > 0" class="docs-toc">
    <div class="toc-header">このページの内容</div>
    <nav class="toc-nav">
      <TocLink
        v-for="link in links"
        :key="link.id"
        :link="link"
        :active-id="activeId"
      />
    </nav>
  </div>
</template>

<script setup lang="ts">
interface TocLink {
  id: string
  text: string
  depth: number
  children?: TocLink[]
}

defineProps<{
  links?: TocLink[]
}>()

const activeId = ref('')

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activeId.value = entry.target.id
        }
      })
    },
    { rootMargin: '-10% 0% -80% 0%', threshold: 0 }
  )

  const headings = document.querySelectorAll('h2, h3')
  headings.forEach((h) => observer.observe(h))

  onUnmounted(() => observer.disconnect())
})
</script>
