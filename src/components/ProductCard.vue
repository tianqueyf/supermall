<template>
  <article class="product-card" @click="$emit('select', product)">
    <div class="product-media">
      <img
        v-if="product.image && !imageFailed"
        :src="product.image"
        :alt="product.imageAlt || product.name"
        referrerpolicy="no-referrer"
        class="product-image"
        @error="imageFailed = true"
      />
      <div v-else class="editorial-placeholder">
        <div class="editorial-frame">
          <svg
            class="editorial-vessel"
            width="64"
            height="76"
            viewBox="0 0 64 76"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="16"
              y="20"
              width="32"
              height="44"
              rx="3"
              stroke="currentColor"
              stroke-width="1.25"
            />
            <line
              x1="32"
              y1="8"
              x2="32"
              y2="20"
              stroke="currentColor"
              stroke-width="1.25"
            />
            <line
              x1="21"
              y1="36"
              x2="43"
              y2="36"
              stroke="currentColor"
              stroke-width="1"
              stroke-opacity="0.55"
            />
            <line
              x1="24"
              y1="44"
              x2="40"
              y2="44"
              stroke="currentColor"
              stroke-width="1"
              stroke-opacity="0.4"
            />
          </svg>
          <span class="editorial-code">{{
            product.editorialCode || "Supermall"
          }}</span>
          <span class="editorial-note">{{
            product.editorialNote || product.series
          }}</span>
        </div>
      </div>
    </div>

    <div class="product-body">
      <div class="product-meta">
        <span>{{ product.categoryLabel }}</span>
        <span aria-hidden="true">·</span>
        <span>{{ product.series }}</span>
      </div>

      <h3 class="product-title">{{ product.name }}</h3>

      <div class="product-footer">
        <div class="product-price-group">
          <span class="product-price tabular-nums">{{ formattedPrice }}</span>
          <span class="product-stock">{{ product.stockText }}</span>
        </div>
        <button
          type="button"
          class="quick-add-button"
          @click.stop="$emit('quick-add', product)"
        >
          加入购物袋
        </button>
      </div>
    </div>
  </article>
</template>

<script>
import { formatPrice } from "common/util";

export default {
  name: "ProductCard",
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      imageFailed: false
    };
  },
  computed: {
    formattedPrice() {
      return formatPrice(this.product.price);
    }
  }
};
</script>

<style scoped>
.product-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--color-surface);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  overflow: hidden;
  cursor: pointer;
  transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 200ms cubic-bezier(0.16, 1, 0.3, 1),
    border-color 200ms cubic-bezier(0.16, 1, 0.3, 1);
}

.product-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-card-hover);
  border-color: var(--color-border-strong);
}

.product-media {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  background: var(--color-surface-subtle);
  overflow: hidden;
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 260ms cubic-bezier(0.16, 1, 0.3, 1);
}

.product-card:hover .product-image {
  transform: scale(1.03);
}

.editorial-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(145deg, #f1ede8 0%, #e7dfd8 100%);
  color: #463f3a;
  padding: 20px;
}

.editorial-frame {
  width: 100%;
  height: 100%;
  border: 1px solid rgba(70, 63, 58, 0.16);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  text-align: center;
}

.editorial-vessel {
  color: #5b524b;
}

.editorial-code {
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: #2f2a27;
}

.editorial-note {
  font-size: 12px;
  color: #6a625c;
  letter-spacing: 0.04em;
}

.product-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 18px 20px 20px;
}

.product-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--color-muted);
  margin-bottom: 6px;
}

.product-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-heading);
  margin-bottom: 16px;
  line-height: 1.4;
}

.product-footer {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.product-price-group {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
}

.product-price {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-heading);
}

.product-stock {
  font-size: 12px;
  color: var(--color-muted);
  white-space: nowrap;
}

.quick-add-button {
  padding: 8px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border-strong);
  font-size: 13px;
  font-weight: 500;
  color: var(--color-heading);
  white-space: nowrap;
  flex-shrink: 0;
  transition: background-color 180ms cubic-bezier(0.16, 1, 0.3, 1),
    border-color 180ms cubic-bezier(0.16, 1, 0.3, 1),
    color 180ms cubic-bezier(0.16, 1, 0.3, 1);
}

.quick-add-button:hover {
  background: var(--color-heading);
  border-color: var(--color-heading);
  color: #ffffff;
}
</style>
