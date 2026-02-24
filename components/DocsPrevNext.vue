<template>
  <div class="docs-prev-next">
    <NuxtLink v-if="prev" :to="prev.path" class="prev-next-link prev-link">
      <span class="prev-next-label">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M8 2L4 6L8 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        前へ
      </span>
      <span class="prev-next-title">{{ prev.title }}</span>
    </NuxtLink>
    <div v-else />
    <NuxtLink v-if="next" :to="next.path" class="prev-next-link next-link">
      <span class="prev-next-label">
        次へ
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M4 2L8 6L4 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
      <span class="prev-next-title">{{ next.title }}</span>
    </NuxtLink>
    <div v-else />
  </div>
</template>

<script setup lang="ts">
const pages = [
  { title: 'はじめに', path: '/docs/introduction' },
  { title: '教務情報システムの利用', path: '/docs/system' },
  { title: '履修登録期間', path: '/docs/period' },
  { title: '登録手順', path: '/docs/steps' },
  { title: '単位数の上限', path: '/docs/rules/credits' },
  { title: '再履修について', path: '/docs/rules/retake' },
  { title: '他学科履修', path: '/docs/rules/cross-dept' },
  { title: '英語科目の登録', path: '/docs/rules/english' },
  { title: 'オンデマンド科目', path: '/docs/rules/ondemand' },
  { title: '特殊な申請', path: '/docs/applications' },
  { title: 'よくある質問', path: '/docs/faq' },
  { title: 'サポート・問い合わせ', path: '/docs/support' },
]

const route = useRoute()
const currentIndex = computed(() => pages.findIndex(p => p.path === route.path))
const prev = computed(() => currentIndex.value > 0 ? pages[currentIndex.value - 1] : null)
const next = computed(() => currentIndex.value < pages.length - 1 ? pages[currentIndex.value + 1] : null)
</script>
