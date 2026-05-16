import React, { Component } from 'react'
import { View, Text, Image } from '@tarojs/components'
import { AtButton, AtCard, AtGrid } from 'taro-ui'
import Taro from '@tarojs/taro'
import config from '../../config/config'
import './index.scss'

export default class Index extends Component {
  constructor() {
    super(...arguments)
    this.state = {
      products: [],
      loading: false,
      loadingMore: false,
      error: null,
      page: 1,
      limit: 4,
      hasMore: true
    }
  }

  componentDidMount() {
    this.fetchProducts(1)
  }

  // Taro lifecycle method for infinite scroll
  onReachBottom() {
    if (this.state.hasMore && !this.state.loadingMore) {
      this.fetchProducts(this.state.page + 1)
    }
  }

  async fetchProducts(page = 1) {
    try {
      if (page === 1) {
        this.setState({ loading: true, error: null })
      } else {
        this.setState({ loadingMore: true })
      }
      
      const { limit } = this.state
      const response = await Taro.request({
        url: `${config.endpoints.products}?page=${page}&limit=${limit}`,
        method: 'GET'
      })

      if (response.statusCode === 200) {
        const { products, totalPages } = response.data
        this.setState(prevState => ({
          products: page === 1 ? products : [...prevState.products, ...products],
          loading: false,
          loadingMore: false,
          page: page,
          hasMore: page < totalPages
        }))
      } else {
        throw new Error('Failed to fetch products')
      }
    } catch (err) {
      console.error('Error fetching products:', err)
      this.setState({
        error: '无法加载产品列表，请稍后重试',
        loading: false,
        loadingMore: false
      })
    }
  }

  goToDetail(id) {
    Taro.navigateTo({
      url: `/pages/detail/index?id=${id}`
    })
  }

  goToContact() {
    Taro.switchTab({
      url: '/pages/contact/index'
    })
  }

  render () {
    const { products, loading, loadingMore, error, hasMore } = this.state
    
    return (
      <View className='index-page'>
        <View className='home-header'>
          <Text className='title'>精选产物云集</Text>
          <View className='title-line'></View>
          <Text className='subtitle'>品质生活，从这里开始 (Premium Showcase)</Text>
        </View>

        {loading && (
          <View className='loading-container'>
            <View className='loading-spinner'></View>
            <Text>正在加载精彩内容...</Text>
          </View>
        )}

        {error && (
          <View className='error-container'>
            <Text>{error}</Text>
            <AtButton size='small' type='primary' onClick={() => this.fetchProducts(1)}>重试</AtButton>
          </View>
        )}

        {!loading && !error && (
          <View className='product-grid'>
            {products.map(product => (
              <View className='product-item' key={product.id} onClick={() => this.goToDetail(product.id)}>
                <Image className='product-thumb' src={product.imageUrl} mode='aspectFill' />
                <View className='product-details'>
                  <Text className='product-name'>{product.title}</Text>
                  <Text className='product-summary'>{product.description}</Text>
                  <View className='product-footer'>
                     <Text className='product-tag'>{product.category || '精选'}</Text>
                     <Text className='btn-view'>查看详情</Text>
                  </View>
                </View>
              </View>
            ))}
            
            {loadingMore && (
              <View className='load-more'>
                <Text>加载中...</Text>
              </View>
            )}
            
            {!hasMore && products.length > 0 && (
              <View className='no-more'>
                <Text>— 已经到底啦 —</Text>
              </View>
            )}
            
            {products.length === 0 && !loading && (
              <View className='empty-state'>
                <Text>暂无相关产物</Text>
              </View>
            )}
          </View>
        )}
      </View>
    )
  }
}
