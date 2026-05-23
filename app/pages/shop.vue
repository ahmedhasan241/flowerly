<script setup lang="ts">
const {
  categories,
  products,
  activeCategory,
  search,
  t,
  categoryLabel
} = useFlowerly()

const allCategories = computed(() => [{ name: 'All' as const, nameAr: 'الكل', emoji: '✨' }, ...categories])

const filteredProducts = computed(() => {
  let list = products

  if (activeCategory.value !== 'All') {
    list = list.filter(product => product.category === activeCategory.value)
  }

  if (search.value.trim()) {
    const query = search.value.toLowerCase().trim()
    list = list.filter(product =>
      product.name.toLowerCase().includes(query) ||
      product.nameAr.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.categoryAr.toLowerCase().includes(query)
    )
  }

  return list
})
</script>

<template>
  <section class="page page-shop">
    <div class="shop-head fade-up">
      <div>
        <p class="eyebrow">{{ t('shop.eyebrow') }}</p>
        <h1>{{ t('shop.title') }}</h1>
        <p>{{ t('shop.subtitle') }}</p>
      </div>

      <div class="search-bar shop-search">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
        <input v-model="search" type="text" :placeholder="t('shop.searchPlaceholder')" />
      </div>
    </div>

    <div class="categories-scroll fade-up" style="--d:.08s">
      <button
        v-for="category in allCategories"
        :key="category.name"
        class="cat-chip"
        :class="{ active: activeCategory === category.name }"
        @click="activeCategory = category.name"
      >
        <span class="cat-emoji">{{ category.emoji }}</span>
        <span>{{ categoryLabel(category) }}</span>
      </button>
    </div>

    <div class="shop-feedback fade-up" style="--d:.12s">
      <p class="results-count">{{ filteredProducts.length }} {{ t('shop.results') }}</p>
      <button v-if="search || activeCategory !== 'All'" class="clear-filters" @click="search = ''; activeCategory = 'All'">
        {{ t('shop.clear') }}
      </button>
    </div>

    <div v-if="filteredProducts.length" class="products-grid products-grid-shop fade-up" style="--d:.16s">
      <ProductCard v-for="product in filteredProducts" :key="product.id" :product="product" />
    </div>

    <div v-else class="empty-state fade-up">
      <div class="empty-emoji">🌼</div>
      <h3>{{ t('shop.emptyTitle') }}</h3>
      <p>{{ t('shop.emptyText') }}</p>
    </div>
  </section>
</template>
