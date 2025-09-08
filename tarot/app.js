// app.js
App({
  onLaunch() {
    // 展示本地存储能力
    const logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)

    // 登录
    wx.login({
      success: res => {
        // 发送 res.code 到后台换取 openId, sessionKey, unionId
        // 这里可以添加发送code到服务器的逻辑
      }
    })
    
    // 检查是否有已保存的用户信息
    this.loadUserInfo()
  },
  
  // 加载用户信息
  loadUserInfo: function() {
    const userInfo = wx.getStorageSync('userInfo')
    if (userInfo) {
      this.globalData.userInfo = userInfo
      // 可以在这里添加更新页面数据的逻辑，如果需要的话
    }
  },
  
  // 保存用户信息
  saveUserInfo: function(userInfo) {
    if (userInfo) {
      this.globalData.userInfo = userInfo
      wx.setStorageSync('userInfo', userInfo)
    }
  },
  
  globalData: {
    userInfo: null
  }
})
