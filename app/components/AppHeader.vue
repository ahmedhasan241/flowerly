<script setup lang="ts">
defineProps<{
  currentTime: string
}>()

const emit = defineEmits<{
  openMenu: []
}>()

const route = useRoute()
const { navLinks, cart, t, navLabel, theme, toggleTheme, toggleLanguage } = useFlowerly()

const routeTitle = computed(() => {
  const titles: Record<string, string> = {
    '/shop': t('route.shop'),
    '/about': t('route.about'),
    '/contact': t('route.contact'),
    '/cart': t('route.cart')
  }

  return titles[route.path] || ''
})
</script>

<template>
  <div class="status-bar">
    <span class="status-time">{{ currentTime }}</span>
    <span class="status-icons">
      <svg width="16" height="10" viewBox="0 0 16 10" fill="currentColor"><path d="M1 9h2V5H1v4zm4 0h2V3H5v6zm4 0h2V1H9v8zm4 0h2V0h-2v9z"/></svg>
      <svg width="14" height="10" viewBox="0 0 14 10" fill="currentColor"><path d="M7 1.5c2 0 3.8.8 5.2 2l1-1A8.5 8.5 0 0 0 7 0a8.5 8.5 0 0 0-6.2 2.5l1 1A7.5 7.5 0 0 1 7 1.5zM7 4.5c1.2 0 2.3.5 3.2 1.3l1-1A6 6 0 0 0 7 3a6 6 0 0 0-4.2 1.8l1 1A4.5 4.5 0 0 1 7 4.5z"/><circle cx="7" cy="8" r="1.5"/></svg>
      <svg width="22" height="10" viewBox="0 0 22 10" fill="none" stroke="currentColor" stroke-width="0.8"><rect x="0.5" y="0.5" width="19" height="9" rx="2"/><rect x="2" y="2" width="14" height="6" rx="1" fill="currentColor"/><rect x="20" y="3" width="1.5" height="4" rx="0.5" fill="currentColor"/></svg>
    </span>
  </div>

  <header class="top-nav">
    <div class="desktop-brand">
      <NuxtLink to="/" class="brand-mark">🌷</NuxtLink>
      <NuxtLink to="/" class="brand-copy">
        <strong>Flowerly</strong>
        <span>{{ t('brand.tagline') }}</span>
      </NuxtLink>
    </div>

    <button class="nav-icon mobile-menu-btn" aria-label="Menu" @click="emit('openMenu')">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h10M4 17h16"/></svg>
    </button>

    <Transition name="fade">
      <div class="page-title" :key="route.path">
        <span v-if="route.path === '/'">
          <p class="hello">{{ t('header.hello') }} 🌸</p>
          <h2>{{ t('header.homeTitle') }}</h2>
        </span>
        <span v-else class="route-title">{{ routeTitle }}</span>
      </div>
    </Transition>

    <nav class="desktop-links" aria-label="Main navigation">
      <NuxtLink
        v-for="link in navLinks.slice(0, 4)"
        :key="link.to"
        :to="link.to"
        :class="{ active: route.path === link.to }"
      >
        {{ navLabel(link) }}
      </NuxtLink>
    </nav>

    <div class="nav-controls">
      <button class="nav-pill" type="button" :aria-label="t('controls.language')" @click="toggleLanguage">
        {{ t('controls.language') }}
      </button>
      <button class="nav-icon" type="button" :aria-label="theme === 'dark' ? t('controls.themeLight') : t('controls.themeDark')" @click="toggleTheme">
        <svg v-if="theme === 'dark'" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"/></svg>
        <svg v-else width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3 6.7 6.7 0 0 0 21 12.8z"/></svg>
      </button>
    </div>

    <NuxtLink to="/cart" class="nav-icon cart-btn" aria-label="Cart">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h14l-1.5 11a2 2 0 0 1-2 1.7H9.5a2 2 0 0 1-2-1.7L6 7zM6 7L5 4H2M9 11v4M15 11v4"/></svg>
      <span v-if="cart.length" class="cart-dot">{{ cart.length }}</span>
    </NuxtLink>
  </header>
</template>
