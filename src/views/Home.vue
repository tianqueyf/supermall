<template>
  <main id="top" class="home-page">
    <section class="hero-section">
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="hero-kicker">当季精选 · 服饰 · 配饰 · 家居</p>
          <h1 class="hero-title">
            把日常器物与穿着，留给真正耐看的质感。
          </h1>
          <p class="hero-subtitle">
            Supermall 严选天然亚麻、羊绒、植鞣革与手工炻瓷，摒弃喧闹折扣与多余装饰，只呈现值得反复使用的生活好物。
          </p>
          <div class="hero-actions">
            <button
              type="button"
              class="primary-cta"
              @click="$emit('scroll-collection')"
            >
              浏览本季单品
            </button>
            <button
              type="button"
              class="text-cta"
              @click="$emit('scroll-story')"
            >
              了解选品理念
            </button>
          </div>
          <p class="hero-meta tabular-nums">
            全场满 ¥399 包邮 · 7 天无理由退换
          </p>
        </div>

        <div class="hero-media">
          <img
            :src="heroImage"
            alt="燕麦色亚麻风衣、植鞣革托特手袋与陶瓷花器置于阳光下的洞石长凳"
            referrerpolicy="no-referrer"
            class="hero-image"
          />
        </div>
      </div>
    </section>

    <section id="collection" class="collection-section">
      <div class="container">
        <div class="section-header">
          <div>
            <p class="section-kicker">Featured Collection</p>
            <h2 class="section-title">本季精选单品</h2>
          </div>

          <div class="collection-controls">
            <div class="filter-bar" role="tablist" aria-label="商品分类">
              <button
                v-for="cat in categories"
                :key="cat.key"
                type="button"
                role="tab"
                class="filter-tab"
                :aria-selected="activeCategory === cat.key"
                :class="{ 'is-active': activeCategory === cat.key }"
                @click="$emit('change-category', cat.key)"
              >
                {{ cat.label }}
              </button>
            </div>

            <label class="sort-control">
              <span class="sr-only">排序方式</span>
              <select
                class="sort-select"
                :value="sortBy"
                @change="sortBy = $event.target.value"
              >
                <option
                  v-for="opt in sortOptions"
                  :key="opt.key"
                  :value="opt.key"
                >
                  {{ opt.label }}
                </option>
              </select>
            </label>
          </div>
        </div>

        <div v-if="filteredProducts.length > 0" class="product-grid">
          <product-card
            v-for="item in filteredProducts"
            :key="item.id"
            :product="item"
            @select="$emit('select-product', $event)"
            @quick-add="$emit('quick-add', $event)"
          />
        </div>

        <div v-else class="empty-state">
          <p>当前分类暂时没有可浏览的商品。</p>
          <button
            type="button"
            class="reset-button"
            @click="$emit('change-category', 'all')"
          >
            查看全部单品
          </button>
        </div>
      </div>
    </section>

    <section id="story" class="story-section">
      <div class="container">
        <div class="story-header">
          <h2 class="section-title">关于 Supermall 的三件小事</h2>
          <p class="story-lead">
            少一点冲动消费，多一点经得起时间检验的材质与细节。
          </p>
        </div>

        <div class="principles-grid">
          <div
            v-for="item in principles"
            :key="item.index"
            class="principle-item"
          >
            <span class="principle-index tabular-nums">{{ item.index }}.</span>
            <h3 class="principle-title">{{ item.title }}</h3>
            <p class="principle-detail">{{ item.detail }}</p>
          </div>
        </div>
      </div>
    </section>

    <footer class="site-footer">
      <div class="container footer-inner">
        <div class="footer-brand">
          <span class="footer-wordmark">Supermall</span>
          <span class="footer-sep" aria-hidden="true">·</span>
          <span class="footer-note">精选生活好物 · 演示店铺</span>
        </div>
        <div class="footer-links">
          <button
            type="button"
            class="footer-link"
            @click="$emit('scroll-collection')"
          >
            浏览精选
          </button>
          <button
            type="button"
            class="footer-link"
            @click="$emit('open-cart')"
          >
            查看购物袋
          </button>
        </div>
      </div>
    </footer>
  </main>
</template>

<script>
import ProductCard from "components/ProductCard.vue";
import {
  CATEGORIES,
  HERO_IMAGE,
  PRODUCTS,
  SORT_OPTIONS,
  STORE_PRINCIPLES
} from "common/const";

export default {
  name: "HomeView",
  components: {
    ProductCard
  },
  props: {
    activeCategory: {
      type: String,
      default: "all"
    }
  },
  data() {
    return {
      heroImage: HERO_IMAGE,
      categories: CATEGORIES,
      sortOptions: SORT_OPTIONS,
      products: PRODUCTS,
      principles: STORE_PRINCIPLES,
      sortBy: "default"
    };
  },
  computed: {
    filteredProducts() {
      const list =
        this.activeCategory === "all"
          ? this.products.slice()
          : this.products.filter(item => item.category === this.activeCategory);

      if (this.sortBy === "price-asc") {
        list.sort((a, b) => a.price - b.price);
      } else if (this.sortBy === "price-desc") {
        list.sort((a, b) => b.price - a.price);
      }
      return list;
    }
  }
};
</script>

<style scoped>
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.hero-section {
  padding: 56px 0 64px;
  border-bottom: 1px solid var(--color-border);
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.18fr);
  gap: 56px;
  align-items: stretch;
}

.hero-copy {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 16px 0;
}

.hero-kicker {
  font-size: 13px;
  color: var(--color-muted);
  margin-bottom: 18px;
}

.hero-title {
  font-family: var(--font-display);
  font-size: clamp(2.25rem, 3.6vw, 3.35rem);
  font-weight: 600;
  line-height: 1.18;
  letter-spacing: -0.01em;
  color: var(--color-heading);
  text-wrap: balance;
  margin-bottom: 20px;
}

.hero-subtitle {
  font-size: 15px;
  line-height: 1.75;
  color: var(--color-text);
  max-width: 46ch;
  margin-bottom: 32px;
}

.hero-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 28px;
}

.primary-cta {
  padding: 12px 26px;
  border-radius: var(--radius-sm);
  background: var(--color-accent);
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
  transition: background-color 180ms cubic-bezier(0.16, 1, 0.3, 1),
    transform 180ms cubic-bezier(0.16, 1, 0.3, 1);
}

.primary-cta:hover {
  background: var(--color-accent-hover);
}

.primary-cta:active {
  transform: translateY(1px);
}

.text-cta {
  padding: 10px 2px;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-heading);
  border-bottom: 1px solid var(--color-border-strong);
  white-space: nowrap;
  transition: border-color 180ms cubic-bezier(0.16, 1, 0.3, 1),
    color 180ms cubic-bezier(0.16, 1, 0.3, 1);
}

.text-cta:hover {
  border-color: var(--color-heading);
  color: var(--color-accent);
}

.hero-meta {
  font-size: 13px;
  color: var(--color-muted);
}

.hero-media {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--color-surface-subtle);
  min-height: 360px;
}

.hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.collection-section {
  padding: 72px 0;
  scroll-margin-top: var(--header-height);
}

.section-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 36px;
  flex-wrap: wrap;
}

.section-kicker {
  font-size: 12px;
  letter-spacing: 0.06em;
  color: var(--color-muted);
  margin-bottom: 6px;
}

.section-title {
  font-family: var(--font-display);
  font-size: clamp(1.75rem, 2.6vw, 2.25rem);
  font-weight: 600;
  color: var(--color-heading);
  line-height: 1.25;
}

.collection-controls {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
}

.filter-bar {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px;
  background: var(--color-surface-subtle);
  border-radius: var(--radius-sm);
}

.filter-tab {
  padding: 7px 14px;
  border-radius: 5px;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text);
  white-space: nowrap;
  transition: background-color 180ms cubic-bezier(0.16, 1, 0.3, 1),
    color 180ms cubic-bezier(0.16, 1, 0.3, 1);
}

.filter-tab:hover {
  color: var(--color-heading);
}

.filter-tab.is-active {
  background: var(--color-surface);
  color: var(--color-heading);
  box-shadow: 0 1px 2px rgba(31, 29, 27, 0.08);
}

.sort-select {
  height: 38px;
  padding: 0 12px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border-strong);
  background: var(--color-surface);
  font-size: 13px;
  color: var(--color-heading);
  cursor: pointer;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 28px;
}

.empty-state {
  padding: 56px 24px;
  text-align: center;
  color: var(--color-muted);
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
}

.reset-button {
  margin-top: 14px;
  padding: 9px 18px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border-strong);
  font-size: 13px;
  color: var(--color-heading);
}

.story-section {
  padding: 72px 0;
  background: var(--color-surface);
  border-top: 1px solid var(--color-border);
  scroll-margin-top: var(--header-height);
}

.story-header {
  max-width: 560px;
  margin-bottom: 44px;
}

.story-lead {
  margin-top: 10px;
  font-size: 15px;
  color: var(--color-text);
}

.principles-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 40px;
}

.principle-item {
  padding-top: 22px;
  border-top: 1px solid var(--color-border-strong);
}

.principle-index {
  display: inline-block;
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 600;
  color: var(--color-accent);
  margin-bottom: 12px;
}

.principle-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-heading);
  margin-bottom: 10px;
}

.principle-detail {
  font-size: 14px;
  line-height: 1.7;
  color: var(--color-text);
}

.site-footer {
  padding: 32px 0;
  border-top: 1px solid var(--color-border);
  background: var(--color-background);
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: var(--color-muted);
}

.footer-wordmark {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 600;
  color: var(--color-heading);
}

.footer-links {
  display: flex;
  align-items: center;
  gap: 20px;
}

.footer-link {
  font-size: 13px;
  color: var(--color-text);
  white-space: nowrap;
}

.footer-link:hover {
  color: var(--color-heading);
}

@media (max-width: 1024px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 36px;
  }
  .hero-media {
    aspect-ratio: 16 / 9;
    min-height: 0;
  }
  .product-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px;
  }
  .principles-grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}

@media (max-width: 640px) {
  .hero-section {
    padding: 36px 0 48px;
  }
  .collection-section,
  .story-section {
    padding: 52px 0;
  }
  .product-grid {
    grid-template-columns: 1fr;
  }
}
</style>
