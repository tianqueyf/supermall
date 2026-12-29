<template>
  <header class="site-header">
    <div class="container header-inner">
      <a href="#top" class="brand-wordmark" @click.prevent="$emit('go-home')">
        Supermall
      </a>

      <nav class="header-nav" aria-label="主导航">
        <button
          v-for="item in navItems"
          :key="item.key"
          type="button"
          class="nav-link"
          :class="{ 'is-active': activeNav === item.key }"
          @click="$emit('navigate', item)"
        >
          {{ item.label }}
        </button>
      </nav>

      <div class="header-actions">
        <button
          type="button"
          class="bag-button tabular-nums"
          @click="$emit('open-cart')"
        >
          购物袋 ({{ cartCount }})
        </button>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: "AppHeader",
  props: {
    cartCount: {
      type: Number,
      default: 0
    },
    activeNav: {
      type: String,
      default: "all"
    }
  },
  data() {
    return {
      navItems: [
        { key: "all", label: "精选", target: "collection", category: "all" },
        {
          key: "apparel",
          label: "服饰",
          target: "collection",
          category: "apparel"
        },
        {
          key: "accessories",
          label: "配饰",
          target: "collection",
          category: "accessories"
        },
        { key: "home", label: "家居", target: "collection", category: "home" },
        { key: "story", label: "理念", target: "story", category: null }
      ]
    };
  }
};
</script>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 40;
  height: var(--header-height);
  background: rgba(250, 249, 247, 0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-border);
}

.header-inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}

.brand-wordmark {
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--color-heading);
  white-space: nowrap;
  flex-shrink: 0;
  line-height: 1;
}

.header-nav {
  display: flex;
  align-items: center;
  gap: 28px;
}

.nav-link {
  position: relative;
  padding: 6px 0;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text);
  white-space: nowrap;
  flex-shrink: 0;
  transition: color 180ms cubic-bezier(0.16, 1, 0.3, 1);
}

.nav-link::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1.5px;
  background: var(--color-heading);
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 180ms cubic-bezier(0.16, 1, 0.3, 1);
}

.nav-link:hover,
.nav-link.is-active {
  color: var(--color-heading);
}

.nav-link:hover::after,
.nav-link.is-active::after {
  transform: scaleX(1);
}

.header-actions {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.bag-button {
  padding: 9px 18px;
  border-radius: var(--radius-sm);
  background: var(--color-heading);
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  flex-shrink: 0;
  transition: background-color 180ms cubic-bezier(0.16, 1, 0.3, 1),
    transform 180ms cubic-bezier(0.16, 1, 0.3, 1);
}

.bag-button:hover {
  background: var(--color-accent);
}

.bag-button:active {
  transform: translateY(1px);
}

@media (max-width: 768px) {
  .header-inner {
    gap: 16px;
  }
  .header-nav {
    display: none;
  }
  .brand-wordmark {
    font-size: 23px;
  }
}
</style>
