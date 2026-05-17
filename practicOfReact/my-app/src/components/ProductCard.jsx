import React from "react";
import { Card, Button, Row, Col, Tag } from "antd";
import { ShoppingCartOutlined, DeleteOutlined, StarOutlined } from "@ant-design/icons";

const ProductCard = ({ product, isInCart, onAddToCart, onRemoveFromCart }) => {
  return (
    <Col xs={24} sm={12} md={8} lg={6} style={{ marginBottom: "20px" }}>
      <Card
        hoverable
        style={{ 
          height: "100%",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-10px)"}
        onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
        cover={
          <div
            style={{
              height: "250px",
              backgroundColor: "#f0f0f0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              position: "relative"
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{ 
                maxHeight: "100%", 
                maxWidth: "100%",
                objectFit: "contain"
              }}
              onError={(e) => {
                e.target.style.display = "flex";
                e.target.style.alignItems = "center";
              }}
            />
            <Tag color="blue" style={{ position: "absolute", top: 10, right: 10 }}>
              Ҷонишин
            </Tag>
          </div>
        }
      >
        <Card.Meta
          title={<div style={{ fontSize: "14px", fontWeight: "600", minHeight: "40px" }}>{product.name}</div>}
          description={<div style={{ fontSize: "12px", color: "#999", minHeight: "40px" }}>{product.description}</div>}
        />
        <div style={{ marginTop: "15px", marginBottom: "15px" }}>
          <p style={{ fontSize: "20px", fontWeight: "bold", color: "#667eea", margin: "0 0 5px 0" }}>
            {product.price.toLocaleString()} с.м
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "5px", color: "#faad14" }}>
            <StarOutlined /> <span style={{ fontSize: "12px" }}>4.5 (120 баҳо)</span>
          </div>
        </div>
        {isInCart ? (
          <Button
            danger
            block
            icon={<DeleteOutlined />}
            onClick={() => onRemoveFromCart(product.id)}
            size="large"
          >
            Бартараф кунед
          </Button>
        ) : (
          <Button
            type="primary"
            block
            icon={<ShoppingCartOutlined />}
            onClick={() => onAddToCart(product)}
            size="large"
          >
            Илова кунед
          </Button>
        )}
      </Card>
    </Col>
  );
};

export default ProductCard;
