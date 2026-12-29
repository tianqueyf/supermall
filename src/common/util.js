export function formatPrice(value) {
  const num = Number(value) || 0;
  return `¥${num.toLocaleString("zh-CN")}`;
}

export function debounce(fn, delay = 200) {
  let timer = null;
  return function(...args) {
    if (timer) {
      clearTimeout(timer);
    }
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}