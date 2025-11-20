// pages/share/share.js
Page({
  data: {
    order: {},
    vendorLocation: ''
  },

  onLoad(options) {
    // 获取订单ID
    const orderId = parseInt(options.id);
    
    // 从全局数据中获取订单信息
    const app = getApp();
    const order = app.globalData.orders.find(o => o.id === orderId);
    
    if (order) {
      // 获取摊贩信息以显示位置
      const vendor = app.globalData.vendors.find(v => v.id === order.vendorId);
      
      this.setData({
        order: order,
        vendorLocation: vendor ? vendor.location : '位置信息获取失败'
      });
    }
  },

  // 生成分享图片
  generateShareImage() {
    const that = this;
    
    // 提示用户正在生成
    wx.showLoading({
      title: '正在生成分享图片...'
    });
    
    // 使用延迟确保页面渲染完成
    setTimeout(() => {
      // 获取canvas上下文
      const ctx = wx.createCanvasContext('shareCanvas');
      
      // 设置背景
      ctx.setFillStyle('#ffffff');
      ctx.fillRect(0, 0, 750, 1334);
      
      // 标题
      ctx.setFontSize(40);
      ctx.setFillStyle('#333333');
      ctx.setTextAlign('center');
      ctx.fillText('社区摊贩预约订单', 375, 80);
      
      // 订单信息
      ctx.setFontSize(28);
      ctx.setTextAlign('left');
      
      const order = this.data.order;
      const lines = [
        `摊贩名称：${order.vendorName}`,
        `商品名称：${order.productName}`,
        `商品数量：${order.quantity}`,
        `备注信息：${order.remarks || '无'}`,
        `预约时间：${order.createTime}`,
        `摊贩电话：${order.vendorPhone}`
      ];
      
      let startY = 140;
      lines.forEach((line, index) => {
        ctx.setFillStyle('#333333');
        ctx.fillText(line, 40, startY + index * 60);
      });
      
      // 位置信息
      ctx.setFillStyle('#333333');
      ctx.fillText('📍 摊贩位置：', 40, startY + lines.length * 60 + 40);
      ctx.setFillStyle('#666666');
      ctx.fillText(this.data.vendorLocation, 40, startY + lines.length * 60 + 80);
      
      // 底部说明
      ctx.setFillStyle('#999999');
      ctx.setTextAlign('center');
      ctx.fillText('请使用微信扫描二维码进入小程序查看订单', 375, 1250);
      
      // 绘制完成后生成图片
      ctx.draw(true, () => {
        setTimeout(() => {
          wx.canvasToTempFilePath({
            canvasId: 'shareCanvas',
            success: (res) => {
              wx.hideLoading();
              
              // 保存图片到相册或分享
              wx.showActionSheet({
                itemList: ['保存到相册', '分享给朋友'],
                success: (res) => {
                  if (res.tapIndex === 0) {
                    // 保存到相册
                    wx.saveImageToPhotosAlbum({
                      filePath: res.tempFilePath,
                      success: () => {
                        wx.showToast({
                          title: '已保存到相册',
                          icon: 'success'
                        });
                      },
                      fail: (err) => {
                        console.error('保存图片失败', err);
                        wx.showToast({
                          title: '保存失败',
                          icon: 'none'
                        });
                      }
                    });
                  } else if (res.tapIndex === 1) {
                    // 提示分享
                    wx.showModal({
                      title: '分享提示',
                      content: '请长按图片并选择"发送给朋友"来分享订单信息',
                      showCancel: false
                    });
                  }
                },
                fail: (err) => {
                  console.error('显示操作菜单失败', err);
                }
              });
            },
            fail: (err) => {
              console.error('生成图片失败', err);
              wx.hideLoading();
              wx.showToast({
                title: '生成图片失败',
                icon: 'none'
              });
            }
          });
        }, 500);
      });
    }, 500);
  },

  // 返回上一页
  goBack() {
    wx.navigateBack();
  }
})