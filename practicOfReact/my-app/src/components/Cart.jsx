import React from "react";
import { Table, Button, Empty, Row, Col, Card, Modal, InputNumber } from "antd";
import { DeleteOutlined, ShoppingOutlined } from "@ant-design/icons";

const Cart = ({ cartItems, onRemoveFromCart, onUpdateQuantity, onClose }) => {
  const columns = [
    {
      title: "Номи маҳсулот",
      dataIndex: "name",
      key: "name",
      render: (text) => <span>{text}</span>,
    },
    {
      title: "Қиммати як",
      dataIndex: "price",
      key: "price",
      render: (price) => <span>{price.toLocaleString()} с.м</span>,
    },
    {
      title: "Миқдор",
      dataIndex: "quantity",
      key: "quantity",
      render: (quantity, record) => (
        <InputNumber
          min={1}
          max={100}
          value={quantity || 1}
          onChange={(value) => onUpdateQuantity(record.id, value)}
        />
      ),
    },
    {
      title: "Қиммати умумӣ",
      key: "total",
      render: (_, record) => (
        <span>{((record.price || 0) * (record.quantity || 1)).toLocaleString()} с.м</span>
      ),
    },
    {
      title: "Амали",
      key: "action",
      render: (_, record) => (
        <Button
          danger
          icon={<DeleteOutlined />}
          onClick={() => onRemoveFromCart(record.id)}
        >
          Бартараф
        </Button>
      ),
    },
  ];

  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);

  return (
    <Modal
      title="🛒 Корзинаи сабраи"
      open={true}
      onCancel={onClose}
      width={1000}
      footer={[
        <Button key="close" onClick={onClose}>
          Пӯшиш
        </Button>,
        <Button
          key="checkout"
          type="primary"
          size="large"
          disabled={cartItems.length === 0}
          onClick={() => {
            Modal.success({
              title: "Сафорами мўффақиёнӣ! ✅",
              content: `Шумо мўффақиёнӣ сафорам додед!\n\nҚиммати умумӣ: ${totalPrice.toLocaleString()} с.м\n\nСпасибо барои харид!`,
            });
            cartItems.forEach(item => onRemoveFromCart(item.id));
            onClose();
          }}
        >
          Якмакон харид ({totalPrice.toLocaleString()} с.м)
        </Button>,
      ]}
    >
      {cartItems.length === 0 ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="Корзина холи аст"
          style={{ marginTop: "50px" }}
        />
      ) : (
        <>
          <Table
            columns={columns}
            dataSource={cartItems.map(item => ({ ...item, key: item.id }))}
            pagination={false}
            style={{ marginBottom: "20px" }}
            bordered
          />
          <Card style={{ backgroundColor: "#f0f2f5" }}>
            <Row justify="space-between" align="middle">
              <Col>
                <h3>Қиммати умумӣ:</h3>
              </Col>
              <Col>
                <h2 style={{ color: "#667eea", margin: 0 }}>
                  {totalPrice.toLocaleString()} с.м
                </h2>
              </Col>
            </Row>
          </Card>
        </>
      )}
    </Modal>
  );
};

export default Cart;
