import heroEditorialImg from "@/assets/images/hero_supermall_editorial_1798558729264.jpg";
import linenCoatImg from "@/assets/images/product_linen_coat_1798558727796.jpg";
import leatherToteImg from "@/assets/images/product_leather_tote_1798558729182.jpg";
import ceramicVaseImg from "@/assets/images/product_ceramic_vase_1798558730743.jpg";
import knitSweaterImg from "@/assets/images/product_knit_sweater_1798558729903.jpg";
import minimalWatchImg from "@/assets/images/product_minimal_watch_1798558730079.jpg";

export const HERO_IMAGE = heroEditorialImg;

export const FREE_SHIPPING_THRESHOLD = 399;

export const CATEGORIES = [
  { key: "all", label: "全部" },
  { key: "apparel", label: "服饰" },
  { key: "accessories", label: "配饰" },
  { key: "home", label: "家居" }
];

export const SORT_OPTIONS = [
  { key: "default", label: "默认推荐" },
  { key: "price-asc", label: "价格从低到高" },
  { key: "price-desc", label: "价格从高到低" }
];

export const PRODUCTS = [
  {
    id: "sm-01",
    name: "亚麻双排扣风衣",
    category: "apparel",
    categoryLabel: "服饰",
    series: "秋冬基础系列",
    price: 899,
    stockText: "现货",
    image: linenCoatImg,
    imageAlt: "燕麦色亚麻双排扣风衣平铺实拍",
    variants: ["S", "M", "L"],
    description:
      "选用高支水洗亚麻混纺面料，垂坠挺括不易起皱。微宽松插肩剪裁搭配同色腰带，通勤与周末出行都能轻松驾驭。"
  },
  {
    id: "sm-02",
    name: "植鞣革托特手袋",
    category: "accessories",
    categoryLabel: "配饰",
    series: "日常皮具",
    price: 659,
    stockText: "现货",
    image: leatherToteImg,
    imageAlt: "暖棕色调头层植鞣革托特手袋",
    variants: ["暖棕色", "燕麦灰"],
    description:
      "头层植鞣牛皮打造，随使用时间沉淀出自然光泽。立体底部撑起廓形，可轻松容纳 14 寸笔记本与随身小物。"
  },
  {
    id: "sm-03",
    name: "侘寂肌理陶瓷花器",
    category: "home",
    categoryLabel: "家居",
    series: "静物器皿",
    price: 249,
    stockText: "现货",
    image: ceramicVaseImg,
    imageAlt: "哑光奶白粗陶肌理花器",
    variants: ["高款 24cm", "矮款 17cm"],
    description:
      "手工拉坯高温烧制，釉面保留细腻颗粒与哑光质感。不插花时置于餐边柜或玄关，本身就是一件安静的雕塑。"
  },
  {
    id: "sm-04",
    name: "烟粉羊绒圆领针织衫",
    category: "apparel",
    categoryLabel: "服饰",
    series: "柔软贴身层",
    price: 589,
    stockText: "现货",
    image: knitSweaterImg,
    imageAlt: "烟粉色羊绒圆领针织衫",
    variants: ["S", "M", "L"],
    description:
      "细腻软糯的精梳羊绒针织，低饱和烟粉色温柔提气色。微落肩袖型配合紧凑罗纹领口，单穿或内搭都利落不臃肿。"
  },
  {
    id: "sm-05",
    name: "极简拉丝钢壳腕表",
    category: "accessories",
    categoryLabel: "配饰",
    series: "时计系列",
    price: 780,
    stockText: "限量补货",
    image: minimalWatchImg,
    imageAlt: "拉丝银壳搭配灰褐色皮表带的极简腕表",
    variants: ["36mm", "40mm"],
    description:
      "316L 拉丝不锈钢表壳与防刮蓝宝石表镜，配备快拆头层小牛皮表带。纤薄表身贴合手腕曲线，读取清晰克制。"
  },
  {
    id: "sm-06",
    name: "雪松无花果香氛礼盒",
    category: "home",
    categoryLabel: "家居",
    series: "居家气味",
    price: 329,
    stockText: "现货",
    image: null,
    imageAlt: "雪松无花果大豆蜡香氛礼盒",
    editorialCode: "No. 06",
    editorialNote: "雪松 · 无花果叶 · 白麝香",
    variants: ["200g 标准装", "礼盒双支装"],
    description:
      "天然大豆蜡配合棉芯缓慢燃烧约 45 小时。前调清透无花果叶，尾调落回安静温和的雪松木质香，适合晚间阅读与放松。"
  }
];

export const STORE_PRINCIPLES = [
  {
    index: "01",
    title: "克制选品，重视实穿与耐用",
    detail:
      "每一季只上线少量经得起反复搭配与时间使用的单品，聚焦亚麻、羊绒、植鞣革与高温炻瓷等真实材质。"
  },
  {
    index: "02",
    title: "透明定价，减少无谓溢价",
    detail:
      "跳过繁琐的限时倒计时与虚假满减，把成本集中在面料克重、车缝工艺与包装保护上。"
  },
  {
    index: "03",
    title: "七天无理由试穿与退换",
    detail:
      "全场订单满 ¥399 包邮，收货 7 天内保持吊牌与包装完好即可自助申请退换，安心选购无负担。"
  }
];