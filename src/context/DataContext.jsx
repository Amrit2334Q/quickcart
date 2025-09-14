import { createContext, useContext, useState } from "react";

export const DataContext = createContext(null);

const mockProducts = [
  {
    id: 1,
    title: "Wireless Headphones",
    description: "High quality wireless headphones with noise cancellation.",
    price: 199,
    category: "Electronics",
    brand: "SoundMagic",
    image: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=400&q=80" // Headphones
  },
  {
    id: 2,
    title: "Smart Watch",
    description: "Track your fitness and notifications on the go.",
    price: 149,
    category: "Wearables",
    brand: "FitTech",
    image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=400&q=80" // Smart Watch
  },
  {
    id: 3,
    title: "Bluetooth Speaker",
    description: "Portable speaker with deep bass and long battery life.",
    price: 89,
    category: "Electronics",
    brand: "BoomBox",
    image: "https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=400&q=80" // Bluetooth Speaker
  },
  {
    id: 4,
    title: "Gaming Mouse",
    description: "Ergonomic mouse with customizable buttons.",
    price: 59,
    category: "Accessories",
    brand: "GamePro",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80" // Gaming Mouse
  },
  {
    id: 5,
    title: "4K LED TV",
    description: "Ultra HD Smart TV with vibrant colors and streaming apps.",
    price: 799,
    category: "Electronics",
    brand: "ViewPlus",
    image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80" // TV
  },
  {
    id: 6,
    title: "Fitness Tracker",
    description: "Monitor your health and activity 24/7.",
    price: 99,
    category: "Wearables",
    brand: "FitTech",
    image: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80" // Fitness Tracker
  },
  {
    id: 7,
    title: "Laptop Backpack",
    description: "Water-resistant backpack with laptop compartment.",
    price: 49,
    category: "Accessories",
    brand: "UrbanGear",
    image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80" // Backpack
  },
  {
    id: 8,
    title: "Wireless Charger",
    description: "Fast wireless charging pad for smartphones.",
    price: 29,
    category: "Accessories",
    brand: "ChargeIt",
    image: "https://images.unsplash.com/photo-1512446733611-9099a758e082?auto=format&fit=crop&w=400&q=80" // Wireless Charger
  },
  {
    id: 9,
    title: "Noise Cancelling Earbuds",
    description: "Compact earbuds with active noise cancellation.",
    price: 129,
    category: "Electronics",
    brand: "SoundMagic",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80" // Earbuds
  },
  {
    id: 10,
    title: "Mechanical Keyboard",
    description: "RGB backlit mechanical keyboard for gaming.",
    price: 109,
    category: "Accessories",
    brand: "GamePro",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80" // Keyboard
  },
  {
    id: 11,
    title: "Smartphone Gimbal",
    description: "Stabilize your videos with this 3-axis gimbal.",
    price: 159,
    category: "Electronics",
    brand: "SteadyShot",
    image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80" // Gimbal
  },
  {
    id: 12,
    title: "Portable SSD",
    description: "High-speed portable SSD for data storage.",
    price: 179,
    category: "Electronics",
    brand: "DataSafe",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80" // SSD
  }
];

export const DataProvider = ({ children }) => {
    const [data, setData] = useState(mockProducts);

    const getUniqueCategory = (data, property) =>{
        let newVal = data?.map((curElem) =>{
            return curElem[property]
        })
        newVal = ["All",...new Set(newVal)]
        return newVal
      }
    
      const categoryOnlyData = getUniqueCategory(data, "category")
      const brandOnlyData = getUniqueCategory(data, "brand")
    return <DataContext.Provider value={{ data, setData, categoryOnlyData, brandOnlyData }}>
        {children}
    </DataContext.Provider>
}

export const getData = ()=> useContext(DataContext)
