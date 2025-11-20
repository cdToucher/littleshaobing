// pages/index/index.js
Page({
  data: {
    searchValue: '',
    vendors: []
  },

  onLoad() {
    // 获取全局数据中的摊贩列表
    const app = getApp();
    this.setData({
      vendors: app.globalData.vendors
    });
  },

  // 搜索输入处理
  onSearchInput(e) {
    this.setData({
      searchValue: e.detail.value
    });
  },

  // 搜索功能
  onSearch() {
    const { searchValue } = this.data;
    const app = getApp();
    
    if (searchValue.trim()) {
      // 根据搜索关键词过滤摊贩
      const filteredVendors = app.globalData.vendors.filter(vendor => 
        vendor.name.includes(searchValue) || vendor.description.includes(searchValue)
      );
      this.setData({
        vendors: filteredVendors
      });
    } else {
      // 显示所有摊贩
      this.setData({
        vendors: app.globalData.vendors
      });
    }
  },

  // 跳转到摊贩详情页
  goToVendorDetail(e) {
    const vendorId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/vendor/vendor?id=${vendorId}`
    });
  }
})