<template>
  <div id="app">
    <app-header
      :cart-count="cartCount"
      :active-nav="activeNav"
      @go-home="scrollTo('top')"
      @navigate="handleNavigate"
      @open-cart="cartOpen = true"
    />

    <home-view
      :active-category="activeCategory"
      @change-category="setCategory"
      @select-product="selectedProduct = $event"
      @quick-add="handleQuickAdd"
      @scroll-collection="scrollTo('collection')"
      @scroll-story="scrollTo('story')"
      @open-cart="cartOpen = true"
    />

    <product-modal
      :product="selectedProduct"
      @close="selectedProduct = null"
      @add="handleAddFromModal"
    />

    <cart-drawer
      :open="cartOpen"
      :items="cartItems"
      @close="cartOpen = false"
      @update-qty="updateQty"
      @remove="removeItem"
      @clear="clearCart"
    />

    <transition name="toast-slide">
      <div v-if="toastMessage" class="toast-banner" role="status">
        {{ toastMessage }}
      </div>
    </transition>
  </div>
</template>

<script>
import AppHeader from "components/AppHeader.vue";
import CartDrawer from "components/CartDrawer.vue";
import ProductModal from "components/ProductModal.vue";
import HomeView from "views/Home.vue";

const CART_STORAGE_KEY = "supermall_bag_v1";

export default {
  name: "App",
  components: {
    AppHeader,
    HomeView,
    ProductModal,
    CartDrawer
  },
  data() {
    return {
      activeCategory: "all",
      activeNav: "all",
      selectedProduct: null,
      cartOpen: false,
      cartItems: [],
      toastMessage: "",
      toastTimer: null
    };
  },
  computed: {
    cartCount() {
      return this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
    }
  },
  created() {
    this.restoreCart();
  },
  beforeDestroy() {
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }
  },
  methods: {
    restoreCart() {
      try {
        const saved = window.localStorage.getItem(CART_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            this.cartItems = parsed;
          }
        }
      } catch (e) {
        this.cartItems = [];
      }
    },
    persistCart() {
      try {
        window.localStorage.setItem(
          CART_STORAGE_KEY,
          JSON.stringify(this.cartItems)
        );
      } catch (e) {
        // Ignore storage quota errors in restricted browsing modes
      }
    },
    setCategory(key) {
      this.activeCategory = key;
      this.activeNav = key;
    },
    handleNavigate(item) {
      if (item.category) {
        this.activeCategory = item.category;
      }
      this.activeNav = item.key;
      this.scrollTo(item.target);
    },
    scrollTo(sectionId) {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    handleQuickAdd(product) {
      const defaultVariant =
        product.variants && product.variants.length
          ? product.variants[0]
          : "标准规格";
      this.addToCart(product, defaultVariant);
    },
    handleAddFromModal(payload) {
      this.addToCart(payload.product, payload.variant);
    },
    addToCart(product, variant) {
      const key = `${product.id}__${variant}`;
      const existing = this.cartItems.find(item => item.key === key);
      if (existing) {
        existing.quantity += 1;
      } else {
        this.cartItems.push({
          key,
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          editorialCode: product.editorialCode,
          variant,
          quantity: 1
        });
      }
      this.persistCart();
      this.showToast(`已将「${product.name}」加入购物袋`);
    },
    updateQty({ key, delta }) {
      const index = this.cartItems.findIndex(item => item.key === key);
      if (index === -1) {
        return;
      }
      const nextQty = this.cartItems[index].quantity + delta;
      if (nextQty <= 0) {
        this.cartItems.splice(index, 1);
      } else {
        this.cartItems[index].quantity = nextQty;
      }
      this.persistCart();
    },
    removeItem(key) {
      this.cartItems = this.cartItems.filter(item => item.key !== key);
      this.persistCart();
    },
    clearCart() {
      this.cartItems = [];
      this.persistCart();
    },
    showToast(message) {
      this.toastMessage = message;
      if (this.toastTimer) {
        clearTimeout(this.toastTimer);
      }
      this.toastTimer = setTimeout(() => {
        this.toastMessage = "";
      }, 2200);
    }
  }
};
</script>

<style>
@import "assets/css/base.css";

.toast-banner {
  position: fixed;
  left: 50%;
  bottom: 24px;
  z-index: 80;
  transform: translateX(-50%);
  padding: 10px 20px;
  border-radius: var(--radius-sm);
  background: var(--color-heading);
  color: #ffffff;
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  box-shadow: 0 12px 28px rgba(31, 29, 27, 0.2);
}

.toast-slide-enter-active,
.toast-slide-leave-active {
  transition: opacity 180ms cubic-bezier(0.16, 1, 0.3, 1),
    transform 180ms cubic-bezier(0.16, 1, 0.3, 1);
}

.toast-slide-enter,
.toast-slide-leave-to {
  opacity: 0;
  transform: translate(-50%, 8px);
}
</style>
