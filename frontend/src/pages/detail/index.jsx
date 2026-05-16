import React, { Component } from 'react'
import { View, Text, Image, Video } from '@tarojs/components'
import { AtButton, AtIcon } from 'taro-ui'
import Taro from '@tarojs/taro'
import config from '../../config/config'
import './index.scss'

export default class Detail extends Component {
  constructor() {
    super(...arguments)
    this.state = {
      product: null,
      loading: true,
      error: null
    }
  }

  componentDidMount() {
    const { id } = Taro.getCurrentInstance().router.params
    this.fetchProduct(id)
  }

  async fetchProduct(id) {
    try {
      this.setState({ loading: true, error: null })
      
      const response = await Taro.request({
        url: `${config.endpoints.products}/${id}`,
        method: 'GET'
      })

      if (response.statusCode === 200) {
        this.setState({
          product: response.data,
          loading: false
        })
      } else if (response.statusCode === 404) {
        this.setState({
          error: '产物未找到 (Product not found)',
          loading: false
        })
      } else {
        throw new Error('Failed to fetch product')
      }
    } catch (err) {
      console.error('Error fetching product:', err)
      this.setState({
        error: '无法加载详情，请稍后重试',
        loading: false
      })
    }
  }

  goBack() {
    Taro.navigateBack()
  }

  goToContact() {
    Taro.switchTab({
      url: '/pages/contact/index'
    })
  }

  render () {
    const { product, loading, error } = this.state
    
    if (loading) {
      return (
        <View className='detail-page loading'>
          <View className='loading-spinner'></View>
          <Text>载入中...</Text>
        </View>
      )
    }

    if (error) {
      return (
        <View className='detail-page error'>
          <Text className='error-msg'>{error}</Text>
          <AtButton type='primary' className='btn-back' onClick={this.goBack}>返回上一页</AtButton>
        </View>
      )
    }

    if (!product) return null

    return (
      <View className='detail-page'>
        <View className='media-section'>
          {product.videoUrl ? (
            process.env.TARO_ENV === 'h5' ? (
              <video
                className='detail-video'
                src={product.videoUrl}
                poster={product.imageUrl}
                controls
                playsInline
                webkit-playsinline='true'
                x5-video-player-type='h5-page'
                preload='metadata'
              />
            ) : (
              <Video 
                className='detail-video'
                src={product.videoUrl}
                poster={product.imageUrl}
                initialTime={0}
                controls={true}
                autoplay={false}
                loop={false}
                muted={false}
              />
            )
          ) : (
            <Image className='detail-image' src={product.imageUrl} mode='widthFix' />
          )}
        </View>

        <View className={`content-section ${product.videoUrl ? 'no-overlap' : ''}`}>
          <View className='content-header'>
            <Text className='category-badge'>{product.category || '精选产物'}</Text>
            <Text className='product-title'>{product.title}</Text>
          </View>
          
          <View className='divider'></View>
          
          <View className='description-box'>
            <Text className='section-label'>产物介绍</Text>
            <Text className='product-desc'>{product.description}</Text>
          </View>

          <View className='conversion-bar'>
            <View className='action-group'>
              <AtButton type='primary' className='btn-contact' onClick={this.goToContact.bind(this)}>
                 <AtIcon value='message' size='20' color='#fff'></AtIcon>
                 <Text className='btn-text'>立即咨询</Text>
              </AtButton>
            </View>
            <AtButton full={false} className='btn-back-home' onClick={this.goBack}>
              返回首页
            </AtButton>
          </View>
        </View>
      </View>
    )
  }
}
