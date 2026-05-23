<script setup lang="ts">
const {
  cart,
  cartTotal,
  removeFromCart,
  checkoutWhatsApp,
  t,
  productName,
  productCategory
} = useFlowerly()
</script>

<template>
  <section class="page page-cart">
    <div class="cart-title-row fade-up">
      <div>
        <p class="eyebrow">{{ t('cart.eyebrow') }}</p>
        <h1>{{ t('cart.title') }}</h1>
      </div>
      <NuxtLink to="/shop" class="btn btn-secondary">{{ t('cart.addMore') }}</NuxtLink>
    </div>

    <div v-if="cart.length" class="cart-layout">
      <div class="cart-items fade-up" style="--d:.08s">
        <article v-for="(item, index) in cart" :key="`${item.id}-${index}`" class="cart-item">
          <div class="cart-img" :style="{ background: item.gradient }">
            <div class="product-flower" v-html="item.svg" />
          </div>

          <div class="cart-info">
            <p class="product-cat">{{ productCategory(item) }}</p>
            <h4>{{ productName(item) }}</h4>
            <p>{{ item.price }} EGP</p>
          </div>

          <button class="cart-remove" aria-label="Remove item" @click="removeFromCart(index)">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M6 18L18 6"/></svg>
          </button>
        </article>
      </div>

      <aside class="cart-summary fade-up" style="--d:.12s">
        <div class="summary-row">
          <span>{{ t('cart.subtotal') }}</span>
          <strong>{{ cartTotal }} EGP</strong>
        </div>
        <div class="summary-row">
          <span>{{ t('cart.delivery') }}</span>
          <strong>50 EGP</strong>
        </div>
        <div class="summary-line" />
        <div class="summary-row total">
          <span>{{ t('cart.total') }}</span>
          <strong>{{ cartTotal + 50 }} EGP</strong>
        </div>

        <button class="btn btn-primary btn-full" @click="checkoutWhatsApp">
          {{ t('cart.checkout') }}
        </button>
      </aside>
    </div>

    <div v-else class="empty-cart fade-up">
      <div class="empty-emoji">🛍️</div>
      <h3>{{ t('cart.emptyTitle') }}</h3>
      <p>{{ t('cart.emptyText') }}</p>
      <NuxtLink to="/shop" class="btn btn-primary">{{ t('cart.start') }}</NuxtLink>
    </div>
  </section>
</template>
