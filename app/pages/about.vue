<script setup lang="ts">
const { values, t, valueTitle, valueDesc } = useFlowerly()
</script>

<template>
  <section class="page page-about">
    <div class="about-hero fade-up">
      <div class="about-decor">
        <div class="about-flower-1">🌸</div>
        <div class="about-flower-2">🌷</div>
        <div class="about-flower-3">🌹</div>
      </div>

      <p class="eyebrow">{{ t('about.eyebrow') }}</p>
      <h1>{{ t('about.title') }}</h1>
      <p class="about-sub">
        {{ t('about.subtitle') }}
      </p>
    </div>

    <div class="stats-row fade-up" style="--d:.08s">
      <div class="stat">
        <h3>8</h3>
        <p>{{ t('about.years') }}</p>
      </div>
      <div class="stat">
        <h3>12k+</h3>
        <p>{{ t('about.customers') }}</p>
      </div>
      <div class="stat">
        <h3>4.9★</h3>
        <p>{{ t('about.rating') }}</p>
      </div>
    </div>

    <div class="values fade-up" style="--d:.12s">
      <div class="section-head centered">
        <div>
          <p class="section-kicker">{{ t('about.valuesKicker') }}</p>
          <h2>{{ t('about.valuesTitle') }}</h2>
        </div>
      </div>

      <div class="values-grid">
        <div v-for="(value, index) in values" :key="value.title" class="value-card" :class="`v-${index}`">
          <div class="value-emoji">{{ value.emoji }}</div>
          <div class="value-text">
            <h4>{{ valueTitle(value) }}</h4>
            <p>{{ valueDesc(value) }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="testimonial fade-up">
      <div class="quote-mark">“</div>
      <p>{{ t('about.quote') }}</p>
      <div class="testimonial-author">
        <div class="author-avatar">N</div>
        <div>
          <h5>Nour H.</h5>
          <p>{{ t('about.author') }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
