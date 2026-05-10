import React from 'react'
import { Modal, Button } from 'antd'
import type { ModalProps } from 'antd'

interface ConfirmModalProps {
  open: boolean
  title?: string
  content?: React.ReactNode
  confirmText?: string
  cancelText?: string
  onConfirm?: () => void
  onCancel?: () => void
  loading?: boolean
  width?: number | string
  modalProps?: Omit<ModalProps, 'open' | 'title' | 'onCancel' | 'footer'>
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({
  open,
  title = '确认操作',
  content,
  confirmText = '确认',
  cancelText = '取消',
  onConfirm,
  onCancel,
  loading = false,
  width = 400,
  modalProps,
}) => {
  const handleCancel = () => {
    onCancel?.()
  }

  const handleConfirm = () => {
    onConfirm?.()
  }

  return (
    <Modal
      open={open}
      title={title}
      onCancel={handleCancel}
      width={width}
      footer={
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <Button onClick={handleCancel}>{cancelText}</Button>
          <Button type="primary" loading={loading} onClick={handleConfirm}>
            {confirmText}
          </Button>
        </div>
      }
      {...modalProps}
    >
      {content}
    </Modal>
  )
}

export default ConfirmModal
