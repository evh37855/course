<template>
  <aside class="app-sidebar">
    <nav class="sidebar-nav">
      <!-- Getting Started -->
      <div class="nav-group">
        <div class="nav-group-label">はじめる</div>
        <ul class="nav-list">
          <li>
            <NuxtLink to="/docs/introduction" class="nav-item" active-class="active">
              <span class="nav-icon">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M7 1L13 4V10L7 13L1 10V4L7 1Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>
                </svg>
              </span>
              はじめに
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/docs/system" class="nav-item" active-class="active">
              <span class="nav-icon">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <rect x="1" y="1" width="12" height="9" rx="1.5" stroke="currentColor" stroke-width="1.3"/>
                  <path d="M4 13H10" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
                  <path d="M7 10V13" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
                </svg>
              </span>
              教務情報システムの利用
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/docs/period" class="nav-item" active-class="active">
              <span class="nav-icon">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <rect x="1" y="2" width="12" height="11" rx="1.5" stroke="currentColor" stroke-width="1.3"/>
                  <path d="M1 6H13" stroke="currentColor" stroke-width="1.3"/>
                  <path d="M4 1V3M10 1V3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
                </svg>
              </span>
              履修登録期間
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/docs/steps" class="nav-item" active-class="active">
              <span class="nav-icon">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 3H12M2 7H9M2 11H7" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
                </svg>
              </span>
              登録手順
            </NuxtLink>
          </li>
        </ul>
      </div>

      <!-- Rules -->
      <div class="nav-group">
        <button class="nav-group-label nav-group-toggle" @click="rulesOpen = !rulesOpen">
          注意事項
          <svg :class="['toggle-arrow', { open: rulesOpen }]" width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <ul v-show="rulesOpen" class="nav-list nav-sublist">
          <li>
            <NuxtLink to="/docs/rules/credits" class="nav-item" active-class="active">単位数の上限</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/docs/rules/retake" class="nav-item" active-class="active">再履修について</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/docs/rules/cross-dept" class="nav-item" active-class="active">他学科履修</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/docs/rules/english" class="nav-item" active-class="active">英語科目の登録</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/docs/rules/ondemand" class="nav-item" active-class="active">オンデマンド科目</NuxtLink>
          </li>
        </ul>
      </div>

      <!-- Applications -->
      <div class="nav-group">
        <div class="nav-group-label">申請・手続き</div>
        <ul class="nav-list">
          <li>
            <NuxtLink to="/docs/applications" class="nav-item" active-class="active">
              <span class="nav-icon">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 2H9L12 5V12H2V2Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>
                  <path d="M9 2V5H12" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>
                  <path d="M4 7H10M4 9.5H8" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
                </svg>
              </span>
              特殊な申請
              <span class="nav-badge">Forms</span>
            </NuxtLink>
          </li>
        </ul>
      </div>

      <!-- Help -->
      <div class="nav-group">
        <div class="nav-group-label">サポート</div>
        <ul class="nav-list">
          <li>
            <NuxtLink to="/docs/faq" class="nav-item" active-class="active">
              <span class="nav-icon">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="6" stroke="currentColor" stroke-width="1.3"/>
                  <path d="M5.5 5.5C5.5 4.7 6.1 4 7 4C7.9 4 8.5 4.6 8.5 5.5C8.5 6.3 7.8 6.7 7.4 7.1C7.2 7.3 7 7.5 7 8" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
                  <circle cx="7" cy="10" r="0.7" fill="currentColor"/>
                </svg>
              </span>
              よくある質問
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/docs/support" class="nav-item" active-class="active">
              <span class="nav-icon">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 2H13V10H9L7 13L5 10H1V2Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>
                </svg>
              </span>
              サポート・問い合わせ
            </NuxtLink>
          </li>
        </ul>
      </div>

      <!-- External links -->
      <div class="nav-group nav-group-external">
        <div class="nav-group-label">外部リンク</div>
        <ul class="nav-list">
          <li>
            <a href="https://aprkyomu.ict.nitech.ac.jp/campusweb/" target="_blank" rel="noopener" class="nav-item nav-external">
              Campus Square
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M1 9L9 1M9 1H5M9 1V5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </a>
          </li>
          <li>
            <a href="https://syllabus.ict.nitech.ac.jp/" target="_blank" rel="noopener" class="nav-item nav-external">
              シラバス検索
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M1 9L9 1M9 1H5M9 1V5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </a>
          </li>
          <li>
            <a href="https://moodle.nitech.ac.jp/" target="_blank" rel="noopener" class="nav-item nav-external">
              Moodle
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M1 9L9 1M9 1H5M9 1V5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </a>
          </li>
        </ul>
      </div>
    </nav>
  </aside>
</template>

<script setup lang="ts">
const route = useRoute()
const rulesOpen = ref(true)

// Auto-open rules section if we're in it
watch(() => route.path, (path) => {
  if (path.startsWith('/docs/rules')) {
    rulesOpen.value = true
  }
}, { immediate: true })
</script>
