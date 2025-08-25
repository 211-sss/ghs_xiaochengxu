// index.js
 const defaultAvatarUrl = 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0'

Page({
    data: {
      avatarUrl: '/images/default-avatar.png', // 默认头像
      //nickName: '点击获取头像和昵称'
    },
  
    onLoad() {
      // 可以在这里检查是否已授权
    },
  
    getUserInfo() {
        const that = this;
        wx.getUserProfile({
          desc: '用于展示用户信息',
          success(res) {
            console.log('用户信息：', res.userInfo);
            that.setData({
              avatarUrl: res.userInfo.avatarUrl,
              nickName: res.userInfo.nickName
            });
            // 保存用户信息
            wx.setStorageSync('userInfo', res.userInfo);
          },
          fail(err) {
            console.log('获取用户信息失败：', err);
            wx.showToast({
              title: '获取信息失败',
              icon: 'none'
            });
          }
        });
      }
  });