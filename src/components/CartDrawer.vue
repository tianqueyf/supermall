<template>
  <transition name="drawer-fade">
    <div
      v-if="open"
      class="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="购物袋"
      @click.self="$emit('close')"
    >
      <aside class="drawer-panel">
        <div class="drawer-header">
          <h2 class="drawer-title tabular-nums">购物袋 ({{ totalCount }})</h2>
          <button
            type="button"
            class="drawer-close"
            @click="$emit('close')"
          >
            关闭
          </button>
        </div>

        <div class="drawer-body">
          <div v-if="orderPlaced" class="order-confirmation">
            <h3 class="confirmation-title">模拟订单已生成</h3>
            <p class="confirmation-code tabular-nums">订单号 #{{ orderCode }}</p>
            <p class="confirmation-desc">
              当前为前端演示模式，未发起真实扣款。你可以随时继续浏览并选购其他单品。
            </p>
            <button
              type="button"
              class="checkout-button"
              @click="continueShopping"
            >
              继续浏览
            </button>
          </div>

          <div v-else-if="items.length === 0" class="empty-bag">
            <p class="empty-title">购物袋还是空的</p>
            <p class="empty-desc">
              挑选心仪的服饰、配饰或家居器物加入购物袋吧。
            </p>
            <button
              type="button"
              class="secondary-button"
              @click="$emit('close')"
            >
              去逛精选
            </button>
          </div>

          <ul v-else class="bag-list">
            <li
              v-for="item in items"
              :key="item.key"
              class="bag-item"
            >
              <div class="bag-thumb">
                <img
                  v-if="item.image"
                  :src="item.image"
                  :alt="item.name"
                  referrerpolicy="no-referrer"
                />
                <span v-else class="bag-thumb-text">{{
                  item.editorialCode || "SM"
                }}</span>
              </div>

              <div class="bag-item-info">
                <div class="bag-item-top">
                  <h3 class="bag-item-name">{{ item.name }}</h3>
                  <button
                    type="button"
                    class="remove-button"
                    @click="$emit('remove', item.key)"
                  >
                    移除
                  </button>
                </div>
                <p class="bag-item-variant">规格：{{ item.variant }}</p>
                <div class="bag-item-bottom">
                  <div class="qty-stepper" aria-label="数量调节">
                    <button
                      type="button"
                      class="qty-btn"
                      aria-label="减少数量"
                      @click="$emit('update-qty', { key: item.key, delta: -1 })"
                    >
                      −
                    </button>
                    <span class="qty-value tabular-nums">{{
                      item.quantity
                    }}</span>
                    <button
                      type="button"
                      class="qty-btn"
                      aria-label="增加数量"
                      @click="$emit('update-qty', { key: item.key, delta: 1 })"
                    >
                      +
                    </button>
                  </div>
                  <span class="bag-item-price tabular-nums">
                    {{ formatPrice(item.price * item.quantity) }}
                  </span>
                </div>
              </div>
            </li>
          </ul>
        </div>

        <div v-if="!orderPlaced && items.length > 0" class="drawer-footer">
          <p class="shipping-tip tabular-nums">
            {{ shippingMessage }}
          </p>
          <div class="subtotal-row">
            <span>小计</span>
            <strong class="subtotal-amount tabular-nums">
              {{ formatPrice(subtotal) }}
            </strong>
          </div>
          <button
            type="button"
            class="checkout-button"
            @click="placeOrder"
          >
            提交演示订单
          </button>
        </div>
      </aside>
    </div>
  </transition>
</template>

<script>
import { FREE_SHIPPING_THRESHOLD } from "common/const";
import { formatPrice } from "common/util";

export default {
  name: "CartDrawer",
  props: {
    open: {
      type: Boolean,
      default: false
    },
    items: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      orderPlaced: false,
      orderCode: "SM1042"
    };
  },
  computed: {
    totalCount() {
      return this.items.reduce((sum, item) => sum + item.quantity, 0);
    },
    subtotal() {
      return this.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
    },
    shippingMessage() {
      if (this.subtotal >= FREE_SHIPPING_THRESHOLD) {
        return "已满足全场包邮条件（免运费）。";
      }
      const gap = FREE_SHIPPING_THRESHOLD - this.subtotal;
      return `再选购 ${formatPrice(gap)} 即可享全场包邮。`;
    }
  },
  watch: {
    open(isOpen) {
      if (!isOpen && this.orderPlaced) {
        this.orderPlaced = false;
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
    formatPrice,
    onKeydown(event) {
      if (event.key === "Escape" && this.open) {
        this.$emit("close");
      }
    },
    placeOrder() {
      const suffix = Math.floor(1000 + Math.random() * 9000);
      this.orderCode = `SM${suffix}`;
      this.orderPlaced = true;
      this.$emit("clear");
    },
    continueShopping() {
      this.orderPlaced = false;
      this.$emit("close");
    }
  }
};
</script>

<style scoped>
.drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 70;
  display: flex;
  justify-content: flex-end;
  background: rgba(31, 29, 27, 0.42);
  backdrop-filter: blur(3px);
}

.drawer-panel {
  width: 100%;
  max-width: 420px;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: var(--color-surface);
  box-shadow: var(--shadow-drawer);
}

.drawer-header {
  padding: 20px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--color-border);
}

.drawer-title {
  font-size: 17px;
  font-weight: 600;
  color: var(--color-heading);
}

.drawer-close {
  font-size: 13px;
  font-weight: 500;
  color: var(--color-muted);
  padding: 6px 10px;
  border-radius: var(--radius-sm);
  white-space: nowrap;
}

.drawer-close:hover {
  color: var(--color-heading);
  background: var(--color-surface-subtle);
}

.drawer-body {
  flex: 1;
  overflow-y: auto;
  padding: 20px 24px;
}

.empty-bag,
.order-confirmation {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 24px 12px;
}

.empty-title,
.confirmation-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--color-heading);
  margin-bottom: 8px;
}

.confirmation-code {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-accent);
  margin-bottom: 12px;
}

.empty-desc,
.confirmation-desc {
  font-size: 14px;
  color: var(--color-muted);
  margin-bottom: 24px;
  max-width: 280px;
}

.bag-list {
  list-style: none;
}

.bag-item {
  display: flex;
  gap: 14px;
  padding: 16px 0;
  border-bottom: 1px solid var(--color-border);
}

.bag-item:first-child {
  padding-top: 0;
}

.bag-thumb {
  width: 76px;
  height: 76px;
  flex-shrink: 0;
  border-radius: var(--radius-sm);
  overflow: hidden;
  background: var(--color-surface-subtle);
  display: flex;
  align-items: center;
  justify-content: center;
}

.bag-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.bag-thumb-text {
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 600;
  color: #463f3a;
}

.bag-item-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.bag-item-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.bag-item-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-heading);
  line-height: 1.4;
}

.remove-button {
  font-size: 12px;
  color: var(--color-muted);
  white-space: nowrap;
  flex-shrink: 0;
}

.remove-button:hover {
  color: var(--color-accent);
}

.bag-item-variant {
  font-size: 12px;
  color: var(--color-muted);
  margin: 4px 0 12px;
}

.bag-item-bottom {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.qty-stepper {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.qty-btn {
  width: 28px;
  height: 28px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  color: var(--color-heading);
}

.qty-btn:hover {
  background: var(--color-surface-subtle);
}

.qty-value {
  min-width: 28px;
  text-align: center;
  font-size: 13px;
  font-weight: 500;
}

.bag-item-price {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-heading);
}

.drawer-footer {
  padding: 20px 24px 24px;
  border-top: 1px solid var(--color-border);
  background: var(--color-background);
}

.shipping-tip {
  font-size: 13px;
  color: var(--color-muted);
  margin-bottom: 14px;
}

.subtotal-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 16px;
  font-size: 14px;
  color: var(--color-heading);
}

.subtotal-amount {
  font-size: 20px;
  font-weight: 700;
}

.checkout-button {
  width: 100%;
  padding: 13px 20px;
  border-radius: var(--radius-sm);
  background: var(--color-accent);
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
  transition: background-color 180ms cubic-bezier(0.16, 1, 0.3, 1);
}

.checkout-button:hover {
  background: var(--color-accent-hover);
}

.secondary-button {
  padding: 10px 22px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border-strong);
  font-size: 13px;
  font-weight: 600;
  color: var(--color-heading);
  white-space: nowrap;
}

.secondary-button:hover {
  border-color: var(--color-heading);
}

.drawer-fade-enter-active,
.drawer-fade-leave-active {
  transition: opacity 200ms cubic-bezier(0.16, 1, 0.3, 1);
}

.drawer-fade-enter,
.drawer-fade-leave-to {
  opacity: 0;
}
</style>
