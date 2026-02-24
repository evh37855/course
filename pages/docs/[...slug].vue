<template>
  <div class="doc-page">
    <!-- Breadcrumb -->
    <nav v-if="page" class="breadcrumb">
      <NuxtLink to="/" class="breadcrumb-item">ホーム</NuxtLink>
      <span class="breadcrumb-sep">/</span>
      <span class="breadcrumb-item current">{{ page.title }}</span>
    </nav>

    <!-- Content -->
    <article v-if="page" class="doc-content">
      <header class="doc-header">
        <div v-if="page.badge" class="doc-badge" :class="page.badge">{{ page.badgeText }}</div>
        <h1 class="doc-title">{{ page.title }}</h1>
        <p v-if="page.description" class="doc-description">{{ page.description }}</p>
        <div v-if="page.updatedAt" class="doc-meta">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <circle cx="6" cy="6" r="5" stroke="currentColor" stroke-width="1.2"/>
            <path d="M6 3V6.5L8.5 8" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
          </svg>
          最終更新: {{ page.updatedAt }}
        </div>
        <div class="doc-divider" />
      </header>

      <ContentRenderer :value="page" class="prose" />
    </article>

    <!-- 404 -->
    <div v-else class="doc-not-found">
      <h1>ページが見つかりません</h1>
      <p>このページは存在しないか、移動された可能性があります。</p>
      <NuxtLink to="/docs/introduction" class="btn-primary">はじめに戻る</NuxtLink>
    </div>

    <!-- Prev/Next -->
    <DocsPrevNext v-if="page" />

    <!-- Feedback -->
    <div v-if="page" class="doc-feedback">
      <p>このページは参考になりましたか？</p>
      <div class="feedback-buttons">
        <button class="feedback-btn" :class="{ active: feedbackGiven === 'yes' }" @click="feedbackGiven = 'yes'">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 7L5 10L12 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          はい
        </button>
        <button class="feedback-btn" :class="{ active: feedbackGiven === 'no' }" @click="feedbackGiven = 'no'">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M3 3L11 11M11 3L3 11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          いいえ
        </button>
      </div>
      <p v-if="feedbackGiven" class="feedback-thanks">
        {{ feedbackGiven === 'yes' ? 'フィードバックありがとうございます！' : 'ご意見をお聞かせいただきありがとうございます。' }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'docs' })

const route = useRoute()
const feedbackGiven = ref<'yes' | 'no' | null>(null)

const { data: page } = await useAsyncData(route.path, () =>
  queryContent(route.path).findOne()
)

if (!page.value) {
  throw createError({ statusCode: 404, message: 'Page Not Found' })
}

// Provide TOC links to the layout via inject
const tocLinks = computed(() => page.value?.body?.toc?.links ?? [])
provide('tocLinks', tocLinks)

useSeoMeta({
  title: page.value?.title ? `${page.value.title} | 名古屋工業大学 履修登録ガイド` : '名古屋工業大学 履修登録ガイド',
  description: page.value?.description ?? '',
})
</script>
