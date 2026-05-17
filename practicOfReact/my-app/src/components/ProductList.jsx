import React, { useState, useEffect } from "react";
import { Row, Col, Input, Select, Spin } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import axios from "axios";
import ProductCard from "./ProductCard";

const ProductList = ({ cartItems, onAddToCart, onRemoveFromCart }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    // Дача аз JSON server гирифтан (Unsplash сурат)
    const fetchProducts = async () => {
      try {
        // JSON server аз пурти 3000 кӯшиш кунем
        const response = await axios.get("http://localhost:3000/products").catch(() => {
          // Агар JSON server кор накунад, байҳа сурат истифода кунем
          return Promise.resolve({
            data: [
              {
                id: 1,
                name: "Смартфон Samsung",
                price: 5999,
                category: "phones",
                image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
                description: "Қиматии бақаи 6.5 инчӣ AMOLED дисплей"
              },
              {
                id: 2,
                name: "Laptop Lenovo",
                price: 12999,
                category: "computers",
                image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
                description: "Intel i5, 8GB RAM, SSD 512GB"
              },
              {
                id: 3,
                name: "Speaker Bluetooth",
                price: 899,
                category: "audio",
                image: "https://images.unsplash.com/photo-1585386959984-a41552231658?w=400",
                description: "Овози қавӣ, 20 соат батарея"
              },
              {
                id: 4,
                name: "Наушники Sony",
                price: 1499,
                category: "audio",
                image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
                description: "Шунавак бе сим, Noise Cancelling"
              },
              {
                id: 5,
                name: "iPad Pro",
                price: 8999,
                category: "tablets",
                image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400",
                description: "12.9 инчӣ дисплей, M2 чип"
              },
              {
                id: 6,
                name: "Watch Apple",
                price: 3999,
                category: "watches",
                image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=400",
                description: "Часалӣ дарёфт, аниқи биомарк"
              },
              {
                id: 7,
                name: "Дорифет USB",
                price: 49,
                category: "accessories",
                image: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?w=400",
                description: "USB-C кабал узун 2м"
              },
              {
                id: 8,
                name: "Қуфл USB",
                price: 399,
                category: "storage",
                image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400",
                description: "256GB USB 3.0 скорати тез"
              }
            ]
          });
        });
        
        setProducts(response.data);
        setFilteredProducts(response.data);
      } catch (error) {
        console.error("Хатои дача гирифтан:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    let filtered = products;

    // Филтер пас категорияҳо
    if (selectedCategory !== "all") {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Қидод аз уно номи маҳсулот
    if (searchText) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  }, [searchText, selectedCategory, products]);

  const categories = [
    { value: "all", label: "Ҳамма" },
    { value: "phones", label: "Смартфонҳо" },
    { value: "computers", label: "Компютерҳо" },
    { value: "audio", label: "Овозакӣ" },
    { value: "tablets", label: "Плансетҳо" },
    { value: "watches", label: "Часалӣ" },
    { value: "accessories", label: "Аксессуарҳо" },
    { value: "storage", label: "Нигоҳдорӣ" }
  ];

  if (loading) {
    return <Spin size="large" style={{ display: "flex", justifyContent: "center", marginTop: "50px" }} />;
  }

  return (
    <div style={{ padding: "30px 20px" }}>
      <div style={{ marginBottom: "30px" }}>
        <Row gutter={[16, 16]}>
          <Col xs={24} md={12}>
            <Input
              placeholder="Қидод маҳсулот..."
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              size="large"
            />
          </Col>
          <Col xs={24} md={12}>
            <Select
              style={{ width: "100%" }}
              value={selectedCategory}
              onChange={setSelectedCategory}
              options={categories}
              size="large"
            />
          </Col>
        </Row>
      </div>

      <Row gutter={[16, 16]}>
        {filteredProducts.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            isInCart={cartItems.some(item => item.id === product.id)}
            onAddToCart={onAddToCart}
            onRemoveFromCart={onRemoveFromCart}
          />
        ))}
      </Row>

      {filteredProducts.length === 0 && (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
          <p style={{ fontSize: "18px", color: "#999" }}>Маҳсулот ёфт нашуд</p>
        </div>
      )}
    </div>
  );
};

export default ProductList;
