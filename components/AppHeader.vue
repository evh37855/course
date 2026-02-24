<template>
  <header class="app-header">
    <div class="header-inner">
      <!-- Logo -->
      <NuxtLink to="/" class="header-logo">
        <img src="/logo.webp" alt="名古屋工業大学" class="logo-img" >
        <span class="logo-divider">/</span>
        <span class="logo-section">履修登録</span>
      </NuxtLink>

      <!-- Nav links -->
      <nav class="header-nav">
        <NuxtLink to="/docs/introduction" class="nav-link" :class="{ active: route.path.startsWith('/docs') }">ガイド</NuxtLink>
        <a href="https://aprkyomu.ict.nitech.ac.jp/campusweb/" target="_blank" rel="noopener" class="nav-link">
          Campus Square
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" class="external-icon">
            <path d="M1 9L9 1M9 1H4M9 1V6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
        <a href="https://syllabus.ict.nitech.ac.jp/" target="_blank" rel="noopener" class="nav-link">
          シラバス
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" class="external-icon">
            <path d="M1 9L9 1M9 1H4M9 1V6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
      </nav>

      <!-- Right actions -->
      <div class="header-actions">
        <!-- Search trigger -->
        <button class="search-trigger" aria-label="検索" @click="openSearch">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="6" cy="6" r="5" stroke="currentColor" stroke-width="1.5"/>
            <path d="M10 10L13 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          <span class="search-text">検索...</span>
          <kbd class="search-kbd">Ctrl K</kbd>
        </button>

        <!-- Theme toggle -->
        <button class="theme-toggle" :aria-label="colorMode.value === 'dark' ? 'ライトモードに切り替え' : 'ダークモードに切り替え'" @click="toggleColorMode">
          <svg v-if="colorMode.value === 'dark'" width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="3.5" stroke="currentColor" stroke-width="1.5"/>
            <path d="M8 1V2M8 14V15M1 8H2M14 8H15M3 3L3.7 3.7M12.3 12.3L13 13M3 13L3.7 12.3M12.3 3.7L13 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          <svg v-else width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M14 8.5C13.4 11.6 10.5 14 7 14C3.1 14 0 10.9 0 7C0 3.5 2.4 0.6 5.5 0C4.5 1.4 4 3.1 4 5C4 9.4 7.6 13 12 13C13 13 13.6 12.8 14 12.5V8.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
          </svg>
        </button>

        <!-- Mobile menu -->
        <button class="mobile-menu-toggle" aria-label="メニュー" @click="mobileMenuOpen = !mobileMenuOpen">
          <svg v-if="!mobileMenuOpen" width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M2 4H16M2 9H16M2 14H16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          <svg v-else width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M4 4L14 14M14 4L4 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
    </div>

    <!-- Search Modal -->
    <Teleport to="body">
      <div v-if="searchOpen" class="search-overlay" @click.self="closeSearch">
        <div class="search-modal">
          <div class="search-input-wrap">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="7" cy="7" r="5.5" stroke="currentColor" stroke-width="1.5"/>
              <path d="M11.5 11.5L14.5 14.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
            <input
              ref="searchInput"
              v-model="searchQuery"
              type="text"
              placeholder="ドキュメントを検索..."
              class="search-input"
              @keydown.escape="closeSearch"
            >
            <kbd class="search-esc">Esc</kbd>
          </div>
          <div v-if="searchQuery" class="search-results">
            <div
              v-for="result in filteredNav"
              :key="result.path"
              class="search-result-item"
              @click="navigateTo(result.path); closeSearch()"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 2H10V10H2V2Z" stroke="currentColor" stroke-width="1.2"/>
                <path d="M4 5H8M4 7H6" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
              </svg>
              <span>{{ result.title }}</span>
            </div>
            <div v-if="filteredNav.length === 0" class="search-no-result">
              「{{ searchQuery }}」に一致するページが見つかりません
            </div>
          </div>
          <div v-else class="search-hint">
            <p>検索ワードを入力してください</p>
          </div>
        </div>
      </div>
    </Teleport>
  </header>
</template>

<script setup lang="ts">
const colorMode = useColorMode()
const route = useRoute()
const mobileMenuOpen = ref(false)
const searchOpen = ref(false)
const searchQuery = ref('')
const searchInput = ref<HTMLInputElement>()

const allPages = [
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

const filteredNav = computed(() =>
  allPages.filter(p => p.title.includes(searchQuery.value))
)

function toggleColorMode() {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}

function openSearch() {
  searchOpen.value = true
  nextTick(() => searchInput.value?.focus())
}

function closeSearch() {
  searchOpen.value = false
  searchQuery.value = ''
}

onMounted(() => {
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault()
      openSearch()
    }
  })
})
</script>
