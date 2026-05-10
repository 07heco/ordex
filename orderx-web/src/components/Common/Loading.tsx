import React from 'react'
import { Spin } from 'antd'

interface LoadingProps {
  tip?: string
  fullscreen?: boolean
  size?: 'small' | 'default' | 'large'
  spinning?: boolean
  children?: React.ReactNode
}

const Loading: React.FC<LoadingProps> = ({
  tip = '加载中...',
  fullscreen = false,
  size = 'default',
  spinning = true,
  children,
}) => {
  if (fullscreen) {
    return (
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          zIndex: 9999,
        }}
      >
        <Spin tip={tip} size={size} />
      </div>
    )
  }

  if (children) {
    return (
      <Spin tip={tip} size={size} spinning={spinning}>
        {children}
      </Spin>
    )
  }

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '50px 0',
      }}
    >
      <Spin tip={tip} size={size} />
    </div>
  )
}

export default Loading
