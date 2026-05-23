<script setup lang="ts">
const router = useRouter()
const {
  categories,
  homeProducts,
  products,
  activeCategory,
  search,
  openWhatsApp,
  t,
  categoryLabel,
  productName
} = useFlowerly()

const featuredProducts = computed(() => products.slice(4, 7))

function chooseCategory(category: string) {
  activeCategory.value = category
  router.push('/shop')
}
</script>

<template>
  <section class="page page-home">
    <div class="home-hero fade-up">
      <div class="hero-copy">
        <p class="eyebrow">{{ t('home.eyebrow') }}</p>
        <h1>{{ t('home.title') }}</h1>
        <p class="hero-subtitle">
          {{ t('home.subtitle') }}
        </p>

        <div class="hero-actions">
          <NuxtLink to="/shop" class="btn btn-light">{{ t('home.shop') }}</NuxtLink>
          <button class="btn btn-ghost" @click="openWhatsApp()">{{ t('home.chat') }}</button>
        </div>

        <div class="hero-trust">
          <span>{{ t('home.rating') }}</span>
          <span>{{ t('home.customers') }}</span>
          <span>{{ t('home.delivery') }}</span>
        </div>
      </div>

      <div class="hero-visual">
        <div class="hero-flower-card" v-for="product in featuredProducts" :key="product.id">
          <div class="hero-flower-img" :style="{ background: product.gradient }">
            <span v-html="product.svg" />
          </div>
          <div>
            <strong>{{ productName(product) }}</strong>
            <small>{{ product.price }} EGP</small>
          </div>
        </div>
      </div>
    </div>

    <div class="comfort-strip fade-up" style="--d:.08s">
      <div class="comfort-item">
        <span class="comfort-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 7 9 18l-5-5"/></svg>
        </span>
        <div>
          <strong>{{ t('home.freshTitle') }}</strong>
          <p>{{ t('home.freshText') }}</p>
        </div>
      </div>

      <div class="comfort-item">
        <span class="comfort-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h11v10H3z"/><path d="M14 11h4l3 3v3h-7z"/><circle cx="7" cy="19" r="1.7"/><circle cx="18" cy="19" r="1.7"/></svg>
        </span>
        <div>
          <strong>{{ t('home.deliveryTitle') }}</strong>
          <p>{{ t('home.deliveryText') }}</p>
        </div>
      </div>

      <div class="comfort-item">
        <span class="comfort-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/></svg>
        </span>
        <div>
          <strong>{{ t('home.helpTitle') }}</strong>
          <p>{{ t('home.helpText') }}</p>
        </div>
      </div>
    </div>

    <div class="mobile-search-card fade-up" style="--d:.05s">
      <div class="search-bar">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
        <input v-model="search" type="text" :placeholder="t('home.searchPlaceholder')" @focus="router.push('/shop')" />
        <button class="filter-btn" aria-label="Filter" @click="router.push('/shop')">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M6 12h12M10 18h4"/></svg>
        </button>
      </div>
    </div>

    <div class="section-head fade-up" style="--d:.1s">
      <div>
        <p class="section-kicker">{{ t('home.categoriesKicker') }}</p>
        <h2>{{ t('home.categoriesTitle') }}</h2>
      </div>
      <NuxtLink to="/shop" class="see-all">{{ t('home.seeAll') }}</NuxtLink>
    </div>

    <div class="categories-scroll fade-up" style="--d:.15s">
      <button
        v-for="category in categories"
        :key="category.name"
        class="cat-chip"
        :class="{ active: activeCategory === category.name }"
        @click="chooseCategory(category.name)"
      >
        <span class="cat-emoji">{{ category.emoji }}</span>
        <span>{{ categoryLabel(category) }}</span>
      </button>
    </div>

    <div class="section-head fade-up" style="--d:.2s">
      <div>
        <p class="section-kicker">{{ t('home.popularKicker') }}</p>
        <h2>{{ t('home.popularTitle') }}</h2>
      </div>
      <NuxtLink to="/shop" class="see-all">{{ t('home.seeAll') }}</NuxtLink>
    </div>

    <div class="products-grid fade-up" style="--d:.25s">
      <ProductCard v-for="product in homeProducts" :key="product.id" :product="product" />
    </div>

    <section class="studio-note fade-up" style="--d:.28s">
      <div>
        <p class="section-kicker">{{ t('home.guidanceKicker') }}</p>
        <h2>{{ t('home.guidanceTitle') }}</h2>
        <p>{{ t('home.guidanceText') }}</p>
      </div>
      <button class="btn btn-primary" @click="openWhatsApp()">{{ t('home.guidanceCta') }}</button>
    </section>

    <button class="wa-banner fade-up" style="--d:.3s" @click="openWhatsApp()">
      <div class="wa-icon">
        <svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor">
          <path d="M16 0C7.2 0 0 7.2 0 16c0 2.8.8 5.5 2.2 7.9L0 32l8.4-2.2c2.3 1.3 4.9 1.9 7.6 1.9 8.8 0 16-7.2 16-16S24.8 0 16 0zm7.3 19.3c-.4-.2-2.4-1.2-2.7-1.3-.4-.1-.6-.2-.9.2-.3.4-1 1.3-1.3 1.6-.2.3-.5.3-.9.1-.4-.2-1.7-.6-3.2-2-1.2-1-2-2.3-2.2-2.7-.2-.4 0-.6.2-.8.2-.2.4-.5.6-.7.2-.2.3-.4.4-.7.1-.3 0-.5-.1-.7-.1-.2-.9-2.2-1.3-3-.3-.8-.7-.7-.9-.7-.2 0-.5 0-.8 0-.3 0-.7.1-1.1.5s-1.5 1.5-1.5 3.6c0 2.1 1.5 4.2 1.7 4.5.2.3 3 4.6 7.3 6.5 1 .4 1.8.7 2.4.9.5.2 1 .1 1.4.1.4-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1-.1-.2-.4-.3-.8-.5z"/>
        </svg>
      </div>
      <div class="wa-text">
        <h4>{{ t('home.waTitle') }}</h4>
        <p>{{ t('home.waText') }}</p>
      </div>
      <svg class="wa-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>
    </button>
  </section>
</template>
