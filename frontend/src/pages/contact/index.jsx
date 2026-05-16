import React, { Component } from 'react'
import { View, Text } from '@tarojs/components'
import { AtForm, AtInput, AtTextarea, AtButton } from 'taro-ui'
import Taro from '@tarojs/taro'
import config from '../../config/config'
import './index.scss'

export default class Contact extends Component {
  constructor() {
    super(...arguments)
    this.state = {
      name: '',
      email: '',
      message: '',
      loading: false
    }
  }

  handleChange (key, value) {
    this.setState({
      [key]: value
    })
  }

  handleNameChange = (value) => this.setState({ name: value })
  handleEmailChange = (value) => this.setState({ email: value })
  handleMessageChange = (value) => this.setState({ message: value }) 

  async handleSubmit() {
    const { name, email, message } = this.state
    
    // Validation
    if (!name || !name.trim()) {
      Taro.showToast({ title: '请输入您的姓名', icon: 'none' })
      return
    }
    
    // Email validation (only if provided)
    if (email && email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email.trim())) {
        Taro.showToast({ title: '邮箱格式不正确', icon: 'none' })
        return
      }
    }
    
    if (!message || !message.trim()) {
      Taro.showToast({ title: '请输入留言内容', icon: 'none' })
      return
    }

    this.setState({ loading: true })
    
    // Simulate API call or Real API call
    try {
      const response = await Taro.request({
        url: config.endpoints.contact,
        method: 'POST',
        data: { name, email, message },
        header: {
          'content-type': 'application/json'
        }
      })

      if (response.statusCode === 200) {
        Taro.showToast({ title: '提交成功', icon: 'success' })
        this.setState({ name: '', email: '', message: '' })
      } else {
        throw new Error('Server error')
      }
    } catch (err) {
       console.error(err)
       Taro.showToast({ 
         title: '提交失败：网络异常', 
         icon: 'error' 
       })
       // Do not clear form so user doesn't lose data
    } finally {
      this.setState({ loading: false })
    }
  }

  render () {
    return (
      <View className='contact'>
        <View className='header'>
           <Text className='title'>联系我们</Text>
           <Text className='subtitle'>期待您的留言</Text>
        </View>

        <AtForm>
          <AtInput 
            name='name' 
            title='姓名' 
            type='text' 
            placeholder='您的称呼' 
            value={this.state.name} 
            onChange={this.handleNameChange} 
          />
          <AtInput 
            name='email' 
            title='邮箱' 
            type='text' 
            placeholder='(可选) 您的邮箱' 
            value={this.state.email} 
            onChange={this.handleEmailChange} 
          />
          <View className='textarea-wrap'>
            <Text className='label'>留言内容 *</Text>
            <AtTextarea 
              value={this.state.message} 
              onChange={this.handleMessageChange} 
              maxLength={200}
              placeholder='请输入您的需求或建议...'
            />
          </View>

          <View className='btn-wrap'>
             <AtButton type='primary' loading={this.state.loading} onClick={this.handleSubmit.bind(this)}>提交留言</AtButton>
          </View>
        </AtForm>
      </View>
    )
  }
}
