import axios from 'axios'
import { message } from 'antd'

import { ORDER_API_URL } from './config'

const headers = {
  Accept: 'application/json',
  'Content-Type': 'application/json',
}

export const client = axios.create({
  baseURL: ORDER_API_URL,
  headers,
})

client.interceptors.response.use(
  (response: any) => response.data,
  (error: any) => {
    message.error(error?.response?.data?.message)
    throw error
  }
)
