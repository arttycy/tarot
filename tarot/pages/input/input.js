// input.js
Page({
  data: {
    birthday: '',
    gender: '',
    genderIndex: null,
    city: '',
    question: '',
    currentDate: ''
  },
  
  // 选择生日
  onBirthdayChange: function(e) {
    this.setData({
      birthday: e.detail.value
    })
  },
  
  // 选择性别
  onGenderChange: function(e) {
    const genderArray = ['男', '女']
    const selectedIndex = e.detail.value
    this.setData({
      gender: genderArray[selectedIndex],
      genderIndex: selectedIndex
    })
  },
  
  // 输入城市
  onCityInput: function(e) {
    this.setData({
      city: e.detail.value
    })
  },
  
  // 输入问题
  onQuestionInput: function(e) {
    this.setData({
      question: e.detail.value
    })
  },
  
  // 提交信息
  submitInfo: function() {
    const { birthday, gender, city, question } = this.data
    
    // 简单验证
    if (!birthday) {
      wx.showToast({ title: '请选择生日', icon: 'none' })
      return
    }
    if (!gender) {
      wx.showToast({ title: '请选择性别', icon: 'none' })
      return
    }
    if (!city) {
      wx.showToast({ title: '请输入城市', icon: 'none' })
      return
    }
    if (!question) {
      wx.showToast({ title: '请输入占卜问题', icon: 'none' })
      return
    }
    
    // 保存用户信息到本地存储
    wx.setStorageSync('userTarotInfo', {
      birthday,
      gender,
      city,
      question,
      timestamp: Date.now()
    })
    
    // 发送信息到workflow
    wx.request({
      url: 'https://api.coze.cn/v1/workflow/run',
      method: 'POST',
      header: {
        'Authorization': 'Bearer pat_rdPwiBjIZnQvX7SPAenb7hSqnU3uoRQhiQY4N0CLBOHcN44q8pwmJLiTszCMex6i',
        'Content-Type': 'application/json'
      },
      data: {
        workflow_id: '7546186762025156648',
        parameters: {
          birthday: birthday,
          gender: gender,
          city: city,
          question: question
        }
      },
      success: function(res) {
        console.log('Workflow execution result:', res)
        wx.showToast({ 
          title: '信息提交成功', 
          icon: 'success'
        })
      },
      fail: function(err) {
        console.error('Failed to execute workflow:', err)
        wx.showToast({ 
          title: '提交失败', 
          icon: 'none'
        })
      }
    })
  },
  
  onLoad: function() {

    // 设置当前日期为日期选择器的结束日期
    const now = new Date()
    const year = now.getFullYear()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')
    const currentDate = `${year}-${month}-${day}`
    
    // 确保setData方法存在
    if (this.setData) {
      this.setData({
        currentDate
      })
      
      // 页面加载时可以检查是否有已保存的信息
      const savedInfo = wx.getStorageSync('userTarotInfo')
      if (savedInfo) {
        const genderArray = ['男', '女']
        const savedGenderIndex = savedInfo.gender ? genderArray.indexOf(savedInfo.gender) : null
        this.setData({
          birthday: savedInfo.birthday || '',
          gender: savedInfo.gender || '',
          genderIndex: savedGenderIndex,
          city: savedInfo.city || '',
          question: savedInfo.question || ''
        })
      }
    }
  }
})