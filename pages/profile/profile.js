// pages/profile/profile.js
Page({
  data: {
    userInfo: null
  },

  onLoad() {
    // 获取用户信息
    const app = getApp();
    this.setData({
      userInfo: app.globalData.userInfo
    });
  },

  // 登录功能
  login() {
    const that = this;
    wx.getUserProfile({
      desc: '用于完善用户资料',
      success: (res) => {
        const userInfo = res.userInfo;
        const app = getApp();
        app.globalData.userInfo = userInfo;
        this.setData({
          userInfo: userInfo
        });
        wx.showToast({
          title: '登录成功',
          icon: 'success'
        });
      },
      fail: (err) => {
        console.error('获取用户信息失败', err);
        wx.showToast({
          title: '登录失败',
          icon: 'none'
        });
      }
    });
  },

  // 跳转到我的预约页面
  goToMyOrders() {
    wx.navigateTo({
      url: '/pages/order/order'
    });
  },

  // 跳转到我的收藏页面
  goToFavorites() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    });
  },

  // 跳转到帮助中心
  goToHelp() {
    wx.showModal({
      title: '帮助中心',
      content: '如需帮助，请联系客服或查看使用说明',
      showCancel: false
    });
  },

  // 跳转到意见反馈
  goToFeedback() {
    wx.navigateTo({
      url: '/pages/feedback/feedback'
    });
  }
})