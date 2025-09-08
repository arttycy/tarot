// index.js
const defaultAvatarUrl = 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0'

Page({
  data: {
    motto: '欢迎使用塔罗占卜',
    userInfo: {
      avatarUrl: defaultAvatarUrl,
      nickName: '',
    },
    hasUserInfo: false,
    canIUseGetUserProfile: wx.canIUse('getUserProfile'),
    canIUseNicknameComp: wx.canIUse('input.type.nickname'),
  },
  
  onLoad: function() {
    // 检查用户是否已登录
    const app = getApp()
    if (app.globalData.userInfo) {
      this.setData({
        userInfo: app.globalData.userInfo,
        hasUserInfo: true
      })
      // 延迟跳转，让用户有时间看到欢迎信息
      setTimeout(() => {
        // 确保页面已经完全加载后再跳转
        if (this.setData) {
          this.navigateToInputPage()
        }
      }, 500)
    }
  },
  
  bindViewTap() {
    wx.navigateTo({
      url: '../logs/logs'
    })
  },
  
  onChooseAvatar(e) {
    const { avatarUrl } = e.detail
    const { nickName } = this.data.userInfo
    this.setData({
      "userInfo.avatarUrl": avatarUrl,
      hasUserInfo: nickName && avatarUrl && avatarUrl !== defaultAvatarUrl,
    })
    
    // 如果用户信息已完整，跳转到信息输入页面
    if (this.data.hasUserInfo) {
      this.saveUserInfoAndNavigate()
    }
  },
  
  onInputChange(e) {
    const nickName = e.detail.value
    const { avatarUrl } = this.data.userInfo
    this.setData({
      "userInfo.nickName": nickName,
      hasUserInfo: nickName && avatarUrl && avatarUrl !== defaultAvatarUrl,
    })
    
    // 如果用户信息已完整，跳转到信息输入页面
    if (this.data.hasUserInfo) {
      this.saveUserInfoAndNavigate()
    }
  },
  
  getUserProfile(e) {
    // 推荐使用wx.getUserProfile获取用户信息，开发者每次通过该接口获取用户个人信息均需用户确认，开发者妥善保管用户快速填写的头像昵称，避免重复弹窗
    wx.getUserProfile({
      desc: '用于完成塔罗占卜的用户身份验证', // 声明获取用户个人信息后的用途，后续会展示在弹窗中
      success: (res) => {
        console.log(res)
        this.setData({
          userInfo: res.userInfo,
          hasUserInfo: true
        })
        
        // 保存用户信息并跳转到信息输入页面
        this.saveUserInfoAndNavigate()
      }
    })
  },
  
  // 保存用户信息并跳转到信息输入页面
  saveUserInfoAndNavigate: function() {
    // 保存用户信息到全局
    const app = getApp()
    app.globalData.userInfo = this.data.userInfo
    
    // 保存用户信息到本地存储
    wx.setStorageSync('userInfo', this.data.userInfo)
    
    // 延迟跳转，确保数据保存完成
    setTimeout(() => {
      // 确保页面已经完全加载后再跳转
      if (this.setData) {
        this.navigateToInputPage()
      }
    }, 100)
  },
  
  // 跳转到信息输入页面
  navigateToInputPage: function() {
    wx.navigateTo({
      url: '../input/input'
    })
  },
})
