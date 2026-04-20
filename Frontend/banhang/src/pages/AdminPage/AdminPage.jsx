import React, { useState } from 'react'
import { Menu } from 'antd'
import { AppstoreOutlined } from '@ant-design/icons'

import HeaderComponent from '../../components/HeaderComponent/HeaderComponent'
import AdminProduct from '../../components/AdminProduct/AdminProduct'

const AdminPage = () => {
  const [keySelected, setKeySelected] = useState('products')

  const items = [
    {
      key: 'products',
      icon: <AppstoreOutlined />,
      label: 'Sản phẩm',
    },
  ]

  return (
    <>
      <HeaderComponent isHiddenSearch isHiddenCart />

      <div style={{ display: 'flex' }}>
        <Menu
          mode="inline"
          selectedKeys={[keySelected]}
          style={{
            width: 256,
            height: '100vh',
            boxShadow: '1px 1px 2px #ccc',
          }}
          items={items}
          onClick={({ key }) => setKeySelected(key)}
        />

        <div style={{ flex: 1, padding: 20 }}>
          {keySelected === 'products' && <AdminProduct />}
        </div>
      </div>
    </>
  )
}

export default AdminPage


console.log(AdminPage);