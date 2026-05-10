import React from 'react'
import { Empty, Button } from 'antd'
import type { ButtonProps } from 'antd'

interface EmptyStateProps {
  image?: React.ReactNode
  description?: string
  actionText?: string
  onAction?: () => void
  actionProps?: ButtonProps
}

const EmptyState: React.FC<EmptyStateProps> = ({
  image,
  description = '暂无数据',
  actionText,
  onAction,
  actionProps,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 0',
      }}
    >
      <Empty
        image={image || Empty.PRESENTED_IMAGE_SIMPLE}
        description={description}
      >
        {actionText && onAction && (
          <Button type="primary" onClick={onAction} {...actionProps}>
            {actionText}
          </Button>
        )}
      </Empty>
    </div>
  )
}

export default EmptyState
