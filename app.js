// app.js
App({
  onLaunch() {
    // 小程序启动时的初始化逻辑
    console.log('小程序启动');
  },
  
  globalData: {
    userInfo: null,
    // 摊贩列表数据
    vendors: [
      {
        id: 1,
        name: "张师傅烧饼",
        description: "现做现卖，热腾腾的烧饼",
        location: "朝阳区三里屯",
        latitude: 39.9336,
        longitude: 116.4542,
        avatar: "/images/vendor1.jpg",
        phone: "13800138001"
      },
      {
        id: 2,
        name: "李姐小百货",
        description: "生活用品，物美价廉",
        location: "海淀区中关村",
        latitude: 39.9928,
        longitude: 116.3082,
        avatar: "/images/vendor2.jpg",
        phone: "13800138002"
      },
      {
        id: 3,
        name: "王叔煎饼果子",
        description: "正宗天津煎饼果子",
        location: "西城区金融街",
        latitude: 39.9088,
        longitude: 116.3572,
        avatar: "/images/vendor3.jpg",
        phone: "13800138003"
      }
    ],
    // 订单列表数据
    orders: []
  }
})