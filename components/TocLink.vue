<template>
  <div>
    <a
      :href="`#${link.id}`"
      class="toc-link"
      :class="[
        `toc-depth-${link.depth}`,
        { active: activeId === link.id }
      ]"
    >
      {{ link.text }}
    </a>
    <div v-if="link.children" class="toc-children">
      <TocLink
        v-for="child in link.children"
        :key="child.id"
        :link="child"
        :active-id="activeId"
      />
    </div>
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
  link: TocLink
  activeId: string
}>()
</script>
