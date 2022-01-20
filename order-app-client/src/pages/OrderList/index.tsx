import React from 'react'
import { Table, Tag, Space, Card, message, Button } from 'antd'
import { useNavigate } from 'react-router'

import Header from '../../components/Header/index'
import Footer from '../../components/Footer/index'
import CartButton from '../../components/Cart/CartButton/index'
import { orderMessage } from '../../components/common/interface'
import { OrderService } from '../../services/order.service'
import './styles.css'
import { STATUS_COLOR } from '../../contants/contants'

const OrderList = () => {
  const navigate = useNavigate()
  const [orderList, setOrderList] = React.useState([])
  const [loading, setLoading] = React.useState(false)

  const handleCancelOrder = async (id: string) => {
    await OrderService.cancelOrder(id).then(() => {
      message.success(orderMessage.CANCELED)
    })
  }

  const getOrderList = async () => {
    setLoading(true)
    await OrderService.getOrders().then((data: any) => {
      const convertOrderList = data?.map((item: any) => {
        return Object.assign({}, item, {
          key: item._id,
        })
      })
      setOrderList(convertOrderList)
    })
    setLoading(false)
  }

  React.useEffect(() => {
    getOrderList()
    const fetchInterval = setInterval(() => {
      getOrderList()
    }, 5000)
    return () => clearInterval(fetchInterval)
  }, [])

  const columns = [
    {
      title: 'Products',
      dataIndex: 'products',
      key: 'products',
      render: (value: any) => {
        const orderInfo = value.map((item: any) => {
          return (
            <div className="product" key={item._id}>
              <img src={item.image} alt="" className="order-item-image"></img>
              <p className="info">
                {item.name}: {item.price} x {item.quantity} ={' '}
                {item.price * item.quantity} USD
              </p>
            </div>
          )
        })
        return <div className="order-item">{orderInfo}</div>
      },
    },
    {
      title: 'Time Created',
      dataIndex: 'createdAt',
      key: 'time',
      render: (value: any) => {
        return (
          <>
            <span> {new Date(value).toLocaleTimeString()}</span>
            <span> {new Date(value).toLocaleDateString()}</span>
          </>
        )
      },
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (value: any) => {
        return <Tag color={STATUS_COLOR[value]}>{value.toUpperCase()}</Tag>
      },
    },
    {
      title: 'Action',
      dataIndex: 'status',
      key: 'action',
      render: (value: string, record: any) => {
        return (
          <Space size="middle">
            <Button
              disabled={value !== 'created' && value !== 'confirmed'}
              onClick={() => handleCancelOrder(record._id)}
            >
              Cancel Order
            </Button>
          </Space>
        )
      },
    },
  ]

  return (
    <div>
      <Header />
      <div className="orders">
        <Card title={'List Order'}>
          <Table columns={columns} dataSource={orderList} loading={loading} />
        </Card>
      </div>
      <CartButton />
      <Footer />
    </div>
  )
}

export default OrderList
