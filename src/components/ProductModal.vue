<template>
  <transition name="modal-fade">
    <div
      v-if="product"
      class="modal-backdrop"
      role="dialog"
      aria-modal="true"
      :aria-labelledby="'modal-title-' + product.id"
      @click.self="$emit('close')"
    >
      <div class="modal-panel">
        <button
          type="button"
          class="modal-close"
          aria-label="关闭商品详情"
          @click="$emit('close')"
        >
          关闭
        </button>

        <div class="modal-grid">
          <div class="modal-media">
            <img
              v-if="product.image"
              :src="product.image"
              :alt="product.imageAlt || product.name"
              referrerpolicy="no-referrer"
              class="modal-image"
            />
            <div v-else class="modal-editorial">
              <span class="modal-editorial-code">{{
                product.editorialCode || "Supermall"
              }}</span>
              <span class="modal-editorial-note">{{
                product.editorialNote || product.series
              }}</span>
            </div>
          </div>

          <div class="modal-info">
            <div class="modal-meta">
              <span>{{ product.categoryLabel }}</span>
              <span aria-hidden="true">·</span>
              <span>{{ product.series }}</span>
              <span aria-hidden="true">·</span>
              <span>{{ product.stockText }}</span>
            </div>

            <h2 :id="'modal-title-' + product.id" class="modal-title">
              {{ product.name }}
            </h2>

            <p class="modal-price tabular-nums">{{ formattedPrice }}</p>

            <p class="modal-description">{{ product.description }}</p>

            <div class="variant-section">
              <span class="variant-label">选择规格</span>
              <div class="variant-list">
                <button
                  v-for="variant in product.variants"
                  :key="variant"
                  type="button"
                  class="variant-button"
                  :class="{ 'is-selected': selectedVariant === variant }"
                  @click="selectedVariant = variant"
                >
                  {{ variant }}
                </button>
              </div>
            </div>

            <button
              type="button"
              class="modal-cta"
              @click="handleAdd"
            >
              加入购物袋 · {{ formattedPrice }}
            </button>
            <p class="modal-shipping-note">
              全场满 ¥399 包邮，支持收货 7 天内无理由退换。
            </p>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
import { formatPrice } from "common/util";

export default {
  name: "ProductModal",
  props: {
    product: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      selectedVariant: ""
    };
  },
  computed: {
    formattedPrice() {
      return this.product ? formatPrice(this.product.price) : "";
    }
  },
  watch: {
    product: {
      immediate: true,
      handler(next) {
        if (next && next.variants && next.variants.length) {
          this.selectedVariant = next.variants[0];
        } else {
          this.selectedVariant = "";
        }
      }
    }
  },
  mounted() {
    window.addEventListener("keydown", this.onKeydown);
  },
  beforeDestroy() {
    window.removeEventListener("keydown", this.onKeydown);
  },
  methods: {
    onKeydown(event) {
      if (event.key === "Escape" && this.product) {
        this.$emit("close");
      }
    },
    handleAdd() {
      this.$emit("add", {
        product: this.product,
        variant: this.selectedVariant || this.product.variants[0]
      });
      this.$emit("close");
    }
  }
};
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(31, 29, 27, 0.45);
  backdrop-filter: blur(4px);
}

.modal-panel {
  position: relative;
  width: 100%;
  max-width: 860px;
  max-height: 90vh;
  overflow-y: auto;
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  box-shadow: 0 24px 60px rgba(31, 29, 27, 0.18);
}

.modal-close {
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 2;
  padding: 6px 12px;
  border-radius: var(--radius-sm);
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid var(--color-border);
  font-size: 13px;
  font-weight: 500;
  color: var(--color-heading);
  white-space: nowrap;
  transition: background-color 180ms cubic-bezier(0.16, 1, 0.3, 1);
}

.modal-close:hover {
  background: var(--color-surface-subtle);
}

.modal-grid {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  align-items: stretch;
}

.modal-media {
  background: var(--color-surface-subtle);
  min-height: 360px;
}

.modal-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.modal-editorial {
  width: 100%;
  height: 100%;
  min-height: 360px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: linear-gradient(145deg, #f1ede8 0%, #e7dfd8 100%);
  padding: 32px;
  text-align: center;
}

.modal-editorial-code {
  font-family: var(--font-display);
  font-size: 40px;
  font-weight: 600;
  color: #2f2a27;
}

.modal-editorial-note {
  font-size: 13px;
  color: #6a625c;
}

.modal-info {
  padding: 36px 32px;
  display: flex;
  flex-direction: column;
}

.modal-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 12px;
  color: var(--color-muted);
  margin-bottom: 10px;
}

.modal-title {
  font-family: var(--font-display);
  font-size: 30px;
  font-weight: 600;
  color: var(--color-heading);
  margin-bottom: 8px;
}

.modal-price {
  font-size: 20px;
  font-weight: 600;
  color: var(--color-accent);
  margin-bottom: 20px;
}

.modal-description {
  font-size: 14px;
  line-height: 1.75;
  color: var(--color-text);
  margin-bottom: 24px;
}

.variant-section {
  margin-bottom: 28px;
}

.variant-label {
  display: block;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-heading);
  margin-bottom: 10px;
}

.variant-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.variant-button {
  padding: 8px 16px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border-strong);
  font-size: 13px;
  color: var(--color-text);
  white-space: nowrap;
  transition: all 180ms cubic-bezier(0.16, 1, 0.3, 1);
}

.variant-button:hover {
  border-color: var(--color-heading);
  color: var(--color-heading);
}

.variant-button.is-selected {
  background: var(--color-heading);
  border-color: var(--color-heading);
  color: #ffffff;
}

.modal-cta {
  margin-top: auto;
  width: 100%;
  padding: 13px 24px;
  border-radius: var(--radius-sm);
  background: var(--color-accent);
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
  transition: background-color 180ms cubic-bezier(0.16, 1, 0.3, 1);
}

.modal-cta:hover {
  background: var(--color-accent-hover);
}

.modal-shipping-note {
  margin-top: 12px;
  font-size: 12px;
  color: var(--color-muted);
  text-align: center;
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 180ms cubic-bezier(0.16, 1, 0.3, 1);
}

.modal-fade-enter,
.modal-fade-leave-to {
  opacity: 0;
}

@media (max-width: 720px) {
  .modal-grid {
    grid-template-columns: 1fr;
  }
  .modal-media,
  .modal-editorial {
    min-height: 240px;
  }
  .modal-info {
    padding: 24px 20px;
  }
}
</style>
