<template>
  <div class="callout" :class="`callout--${type}`" role="note">
    <span class="callout__icon" aria-hidden="true">
      <!-- warning -->
      <svg v-if="type === 'warning'" width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M8 1L15 14H1L8 1Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M8 6V9" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
        <circle cx="8" cy="11.5" r="0.8" fill="currentColor"/>
      </svg>
      <!-- info -->
      <svg v-else-if="type === 'info'" width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="8" r="7" stroke="currentColor" stroke-width="1.4"/>
        <path d="M8 7V11" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
        <circle cx="8" cy="5" r="0.8" fill="currentColor"/>
      </svg>
      <!-- success -->
      <svg v-else-if="type === 'success'" width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="8" r="7" stroke="currentColor" stroke-width="1.4"/>
        <path d="M5 8L7 10L11 6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <!-- error -->
      <svg v-else width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="8" r="7" stroke="currentColor" stroke-width="1.4"/>
        <path d="M5.5 5.5L10.5 10.5M10.5 5.5L5.5 10.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
      </svg>
    </span>
    <div class="callout__body">
      <ContentSlot :use="$slots.default" unwrap="p" />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  type?: 'info' | 'warning' | 'success' | 'error'
}>()
</script>

<style scoped>
.callout {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 16px;
  border-radius: 8px;
  border: 1px solid;
  margin: 20px 0;
  font-size: 14px;
  line-height: 1.6;
}

.callout__icon {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  margin-top: 1px;
}

.callout__body {
  flex: 1;
  min-width: 0;
}

/* ── info ── */
.callout--info {
  background: var(--callout-info-bg);
  border-color: var(--callout-info-border);
  color: var(--callout-info-text);
}

/* ── warning ── */
.callout--warning {
  background: var(--callout-warning-bg);
  border-color: var(--callout-warning-border);
  color: var(--callout-warning-text);
}

/* ── success ── */
.callout--success {
  background: var(--callout-success-bg);
  border-color: var(--callout-success-border);
  color: var(--callout-success-text);
}

/* ── error ── */
.callout--error {
  background: var(--callout-error-bg);
  border-color: var(--callout-error-border);
  color: var(--callout-error-text);
}
</style>
