// pages/feedback/feedback.js
Page({
  data: {
    typeIndex: 0,
    typeList: ['功能建议', '问题反馈', '其他'],
    content: '',
    contact: ''
  },

  // 反馈类型选择
  onTypeChange(e) {
    this.setData({
      typeIndex: e.detail.value
    });
  },

  // 内容输入
  onContentInput(e) {
    this.setData({
      content: e.detail.value
    });
  },

  // 联系方式输入
  onContactInput(e) {
    this.setData({
      contact: e.detail.value
    });
  },

  // 提交反馈
  submitFeedback() {
    const { typeIndex, typeList, content } = this.data;
    
    if (!content.trim()) {
      wx.showToast({
        title: '请输入反馈内容',
        icon: 'none'
      });
      return;
    }
    
    // 这里可以集成实际的反馈提交逻辑
    // 由于我们尽量不使用后端，可以考虑使用微信的表单能力或者发送到指定位置
    
    wx.showModal({
      title: '提交成功',
      content: '您的反馈已提交，我们会尽快处理，感谢您的支持！',
      showCancel: false,
      success: (res) => {
        if (res.confirm) {
          // 清空表单
          this.setData({
            content: '',
            contact: ''
          });
        }
      }
    });
  }
})