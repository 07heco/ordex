import { message } from 'antd'
import type { ArgsProps } from 'antd/es/message'

interface ToastOptions extends Partial<ArgsProps> {
  content: string
  duration?: number
}

const defaultDuration = 3

const Toast = {
  success: (content: string | ToastOptions) => {
    if (typeof content === 'string') {
      return message.success(content, defaultDuration)
    }
    return message.success({ ...content, duration: content.duration ?? defaultDuration })
  },

  error: (content: string | ToastOptions) => {
    if (typeof content === 'string') {
      return message.error(content, defaultDuration)
    }
    return message.error({ ...content, duration: content.duration ?? defaultDuration })
  },

  warning: (content: string | ToastOptions) => {
    if (typeof content === 'string') {
      return message.warning(content, defaultDuration)
    }
    return message.warning({ ...content, duration: content.duration ?? defaultDuration })
  },

  info: (content: string | ToastOptions) => {
    if (typeof content === 'string') {
      return message.info(content, defaultDuration)
    }
    return message.info({ ...content, duration: content.duration ?? defaultDuration })
  },

  loading: (content: string | ToastOptions) => {
    if (typeof content === 'string') {
      return message.loading(content, 0)
    }
    return message.loading({ ...content, duration: content.duration ?? 0 })
  },

  destroy: () => {
    message.destroy()
  },
}

export const showSuccess = (content: string, duration?: number) => {
  return Toast.success({ content, duration })
}

export const showError = (content: string, duration?: number) => {
  return Toast.error({ content, duration })
}

export const showWarning = (content: string, duration?: number) => {
  return Toast.warning({ content, duration })
}

export const showInfo = (content: string, duration?: number) => {
  return Toast.info({ content, duration })
}

export const showLoading = (content: string = '加载中...') => {
  return Toast.loading({ content })
}

export default Toast
