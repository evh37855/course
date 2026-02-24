<template>
  <div class="landing-page">
    <AppHeader />
    <main class="landing-main">
      <!-- Hero -->
      <section class="hero">
        <div class="hero-badge">2025年度後期 対応済み</div>
        <h1 class="hero-title">
          履修登録ガイド
        </h1>
        <p class="hero-description">
          名古屋工業大学の履修登録手続きを、わかりやすくまとめたガイドサイトです。
          登録方法から注意事項、よくある質問まで網羅しています。
        </p>
        <div class="hero-actions">
          <NuxtLink to="/docs/introduction" class="btn-primary">
            ガイドを読む
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7H11M11 7L7 3M11 7L7 11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </NuxtLink>
          <a href="https://aprkyomu.ict.nitech.ac.jp/campusweb/" target="_blank" rel="noopener" class="btn-secondary">
            Campus Square を開く
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M1 11L11 1M11 1H6M11 1V6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
        </div>
      </section>

      <!-- Alert -->
      <div class="landing-alert">
        <div class="alert-icon">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 1L15 14H1L8 1Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
            <path d="M8 6V9" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
            <circle cx="8" cy="11.5" r="0.8" fill="currentColor"/>
          </svg>
        </div>
        <div class="alert-content">
          <strong>お知らせ</strong>
          2025年度後期の成績発表：定期試験 <strong>3月6日</strong>、追・再試験 <strong>3月19日</strong>。
          Campus Squareで単位修得状況を確認できます。
        </div>
      </div>

      <!-- Cards Grid -->
      <section class="features-grid">
        <NuxtLink to="/docs/introduction" class="feature-card">
          <div class="feature-icon blue">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10 2L18 6V14L10 18L2 14V6L10 2Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
            </svg>
          </div>
          <h3>はじめに</h3>
          <p>履修登録とは何か、基本的な概念と重要性を理解しましょう。</p>
          <span class="card-link">読む →</span>
        </NuxtLink>

        <NuxtLink to="/docs/steps" class="feature-card">
          <div class="feature-icon green">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4 5H16M4 10H13M4 15H10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
          </div>
          <h3>登録手順</h3>
          <p>Campus Squareでの7つの登録ステップを順を追って解説します。</p>
          <span class="card-link">読む →</span>
        </NuxtLink>

        <NuxtLink to="/docs/period" class="feature-card">
          <div class="feature-icon orange">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect x="2" y="3" width="16" height="15" rx="2" stroke="currentColor" stroke-width="1.5"/>
              <path d="M2 8H18" stroke="currentColor" stroke-width="1.5"/>
              <path d="M6 2V4M14 2V4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
          </div>
          <h3>登録期間</h3>
          <p>登録・確認・修正期間の日程を確認して期限を守りましょう。</p>
          <span class="card-link">読む →</span>
        </NuxtLink>

        <NuxtLink to="/docs/faq" class="feature-card">
          <div class="feature-icon purple">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="1.5"/>
              <path d="M7.5 7.5C7.5 6.1 8.6 5 10 5C11.4 5 12.5 6.1 12.5 7.5C12.5 8.8 11.5 9.5 10.8 10.1C10.4 10.4 10 10.7 10 11.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              <circle cx="10" cy="14" r="1" fill="currentColor"/>
            </svg>
          </div>
          <h3>よくある質問</h3>
          <p>履修登録でよくあるトラブルや疑問点に答えます。</p>
          <span class="card-link">読む →</span>
        </NuxtLink>

        <NuxtLink to="/docs/applications" class="feature-card">
          <div class="feature-icon red">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M3 3H13L17 7V17H3V3Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M13 3V7H17" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M6 11H14M6 14H11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
          </div>
          <h3>特殊な申請</h3>
          <p>再受講免除・上級年次履修などの特別申請手続きをまとめています。</p>
          <span class="card-link">読む →</span>
        </NuxtLink>

        <NuxtLink to="/docs/support" class="feature-card">
          <div class="feature-icon teal">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M2 3H18V15H13L10 18L7 15H2V3Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
            </svg>
          </div>
          <h3>サポート</h3>
          <p>解決しない場合は学生センター窓口や問い合わせフォームへ。</p>
          <span class="card-link">読む →</span>
        </NuxtLink>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default' })
</script>
