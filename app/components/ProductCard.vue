<script setup lang="ts">
import type { Product } from '~/composables/useFlowerly'

const props = defineProps<{
  product: Product
}>()

const { favorites, toggleFav, openProduct, addToCart, t, productName, productCategory, productBadge } = useFlowerly()
</script>

<template>
  <article class="product-card" @click="openProduct(props.product)">
    <div class="product-img" :style="{ background: props.product.gradient }">
      <button
        class="fav-btn"
        :class="{ active: favorites.includes(props.product.id) }"
        aria-label="Toggle favorite"
        @click.stop="toggleFav(props.product.id)"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" :fill="favorites.includes(props.product.id) ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20.84 4.6a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.07a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.07a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      </button>

      <div class="product-flower" v-html="props.product.svg" />
      <span v-if="props.product.badge" class="product-badge">{{ productBadge(props.product) }}</span>
    </div>

    <div class="product-info">
      <p class="product-cat">{{ productCategory(props.product) }}</p>
      <h4>{{ productName(props.product) }}</h4>
      <div class="product-bottom">
        <span class="product-price">{{ props.product.price }} EGP</span>
        <span class="product-rate">★ {{ props.product.rating }}</span>
      </div>
      <button class="quick-add" type="button" @click.stop="addToCart(props.product)">
        <span>{{ t('product.add') }}</span>
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>
      </button>
    </div>
  </article>
</template>
