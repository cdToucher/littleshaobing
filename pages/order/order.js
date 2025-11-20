// pages/order/order.js
Page({
  data: {
    orders: []
  },

  onLoad() {
    this.loadOrders();
  },

  // 加载订单列表
  loadOrders() {
    const app = getApp();
    this.setData({
      orders: app.globalData.orders
    });
  },

  // 查看位置
  showLocation(e) {
    const { location, vendor } = e.currentTarget.dataset;
    const [latitude, longitude] = location.split(',').map(Number);
    
    wx.openLocation({
      latitude: latitude,
      longitude: longitude,
      name: vendor,
      success: function() {
        console.log('成功打开地图');
      },
      fail: function(err) {
        console.error('打开地图失败', err);
        wx.showToast({
          title: '无法打开地图',
          icon: 'none'
        });
      }
    });
  },

  // 联系摊贩
  contactVendor(e) {
    const { phone } = e.currentTarget.dataset;
    
    wx.makePhoneCall({
      phoneNumber: phone,
      fail: function(err) {
        console.error('拨打电话失败', err);
        wx.showToast({
          title: '无法拨打电话',
          icon: 'none'
        });
      }
    });
  },

  // 创建新预约
  createOrder() {
    wx.navigateTo({
      url: '/pages/vendor/vendor'
    });
  },

  // 分享订单
  shareOrder(e) {
    const orderId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/share/share?id=${orderId}`
    });
  }
})