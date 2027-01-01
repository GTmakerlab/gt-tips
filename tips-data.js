// GT Maker Lab — 小灯泡提示盒数据源
// 规则：
// 1. 新提示始终插入数组最前面（编号 TIP-00X 递增），旧提示永不删除。
// 2. defaultRead: false 表示默认「亮灯泡（未读）」；老板点击「知道了」后会保存在浏览器本地。
// 3. 分类：打印登记 / 切片与命名 / 建模与公差 / 采购与财务 / 机台维保 / 电商与内容

window.GT_TIPS_DATA = [
  {
    id: "TIP-006",
    date: "2027-01-02",
    category: "电商与内容",
    title: "15 分钟 3 镜头极简实拍清单（Shopee / FB / YouTube）",
    content: "上架新品不用写长脚本，手机竖屏原相机拍 3 段 3–5 秒短视频就够用：\n1. 前 3 秒钩子：装上去/推开滑盖咔哒锁紧的瞬间\n2. 巧思特写：无胶水插片、免支撑顺滑表面、防掉轨细节\n3. 尺寸参照：放一把尺或装入标准 4L 米桶支架，防买错退货",
    template: "给 W004 出 15 分钟 3 镜头实拍卡 + Shopee 中英巫三语上架文案包",
    tags: ["Shopee", "短视频", "3镜头", "上架"],
    defaultRead: false
  },
  {
    id: "TIP-005",
    date: "2027-01-02",
    category: "打印登记",
    title: "打完一盘怎么最快记 P046+？",
    content: "直接发一张 Bambu Studio 切片截图，或者照下面话术改几个数字发给 PM 即可。品控部会自动整理 5 行【生产打印字卡】，你回一句“确认”，PM 就一次性同步记录并扣减 FIL 耗材克重与 AC 配件库存。",
    template: "借机用 FIL-013 打了 W004-V4.1_Coupon_PETG_1set_020std.3mf，5.66g 13分钟，1良品 0废品，滑盖顺滑、卡扣略紧",
    tags: ["P046", "汇报话术", "扣料"],
    defaultRead: false
  },
  {
    id: "TIP-004",
    date: "2027-01-02",
    category: "切片与命名",
    title: "切片 .3mf 目录隔离与命名公式",
    content: "exports/ 文件夹只留研发纯几何母版（防误切）；Bambu Studio 配好材质与排盘的切片盘统一放进 slices/，旧版移入 _archive/。\n\n命名公式：<版本>_<用途>_<材质>_<数量>_<层高工艺>.3mf\n• 用途：Coupon（小样）/ Proto（整件试打）/ Prod（量产满盘）\n• 工艺：020std / 016opt / 012fine / 028draft\n• 特例后缀：默认 0.4mm 喷嘴与自有 A2L 省略，特例才加 _06n / _LOAN",
    template: "W004-V4.1_Prod_PETG_12sets_020std.3mf",
    tags: ["3mf", "slices", "命名规范"],
    defaultRead: false
  },
  {
    id: "TIP-003",
    date: "2026-12-29",
    category: "机台维保",
    title: "代理商借机 LOAN-01 打印防坑提醒",
    content: "1. 借机 Y 轴尺寸偏小约 0.2–0.45%（M006），仅用于结构与手感粗测，不作长期公差基准；自有 A2L 取回后务必重测 K 值与收缩率。\n2. 开打前顺手瞄一眼喷嘴尖端有没有结焦残料。\n3. 借机原硅胶套底部有破损缺口（M007 已拍照报备），归还时记得核对。",
    template: "",
    tags: ["LOAN-01", "借机", "Y轴", "M006", "M007"],
    defaultRead: true
  },
  {
    id: "TIP-002",
    date: "2026-12-29",
    category: "采购与财务",
    title: "拼多多 / 淘宝采购记账最省力发法",
    content: "买完耗材或配件，直接把「订单商品明细截图 + TNG eWallet 实付 RM 扣款截图」两张图一起丢给 PM。严禁按估算汇率用人民币反推；合并付款或含私人物品时财务部会按人民币原价占比精准分摊，私人物品剔除不入账。",
    template: "刚买了这单，已付 TNG 实付 RM __，请财务部归档并出记账字卡",
    tags: ["TNG", "拼多多", "报税", "RM"],
    defaultRead: true
  },
  {
    id: "TIP-001",
    date: "2026-12-28",
    category: "建模与公差",
    title: "先切 10–20 分钟 1:1 局部小样再打整件",
    content: "凡涉及卡扣、燕尾滑盖、螺纹或磁铁孔，绝不直接打整件。小样必须与整件 1:1 共用真实空腔侧壁、承托台阶、防象脚倒角与卡舌截面，严禁用实心简化块测试，避免出现掩盖缺陷的“假阳性”。",
    template: "",
    tags: ["公差", "小样", "FDM", "防象脚"],
    defaultRead: true
  }
];
