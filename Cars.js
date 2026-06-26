import React from "react";
import Car from "./Car";

const Cars = () =>{
    const cars = [
  {
    name: "Swift Dzire",
    brand: "Maruti Suzuki",
    mileage: "22 km/l",
    category: "Sedan",
    type: "Petrol",
    pricePerDay: 1800,
    transmission: "Manual",
    image: "https://example.com/swift-dzire.jpg",
    seater: 5
  },
  {
    name: "Hyundai Creta",
    brand: "Hyundai",
    mileage: "17 km/l",
    category: "SUV",
    type: "Petrol",
    pricePerDay: 3500,
    transmission: "Automatic",
    image: "https://example.com/hyundai-creta.jpg",
    seater: 5
  },
  {
    name: "Toyota Innova Crysta",
    brand: "Toyota",
    mileage: "15 km/l",
    category: "MUV",
    type: "Diesel",
    pricePerDay: 4500,
    transmission: "Manual",
    image: "https://example.com/innova-crysta.jpg",
    seater: 7
  },
  {
    name: "Mahindra Thar",
    brand: "Mahindra",
    mileage: "15 km/l",
    category: "Off-Road",
    type: "Diesel",
    pricePerDay: 4200,
    transmission: "Automatic",
    image: "https://example.com/mahindra-thar.jpg",
    seater: 4
  },
  {
    name: "Tata Nexon EV",
    brand: "Tata",
    mileage: "300 km range",
    category: "SUV",
    type: "Electric",
    pricePerDay: 3200,
    transmission: "Automatic",
    image: "https://example.com/tata-nexon-ev.jpg",
    seater: 5
  },
  {
    name: "Honda City",
    brand: "Honda",
    mileage: "18 km/l",
    category: "Sedan",
    type: "Petrol",
    pricePerDay: 2600,
    transmission: "Manual",
    image: "https://example.com/honda-city.jpg",
    seater: 5
  },
  {
    name: "Kia Seltos",
    brand: "Kia",
    mileage: "16 km/l",
    category: "SUV",
    type: "Diesel",
    pricePerDay: 3700,
    transmission: "Automatic",
    image: "https://example.com/kia-seltos.jpg",
    seater: 5
  },
  {
    name: "Hyundai Verna",
    brand: "Hyundai",
    mileage: "19 km/l",
    category: "Sedan",
    type: "Petrol",
    pricePerDay: 2400,
    transmission: "Manual",
    image: "https://example.com/hyundai-verna.jpg",
    seater: 5
  },
  {
    name: "Maruti Baleno",
    brand: "Maruti Suzuki",
    mileage: "21 km/l",
    category: "Hatchback",
    type: "Petrol",
    pricePerDay: 1600,
    transmission: "Manual",
    image: "https://example.com/baleno.jpg",
    seater: 5
  },
  {
    name: "Toyota Fortuner",
    brand: "Toyota",
    mileage: "12 km/l",
    category: "SUV",
    type: "Diesel",
    pricePerDay: 6500,
    transmission: "Automatic",
    image: "https://example.com/fortuner.jpg",
    seater: 7
  },
  {
    name: "Mercedes-Benz GLC",
    brand: "Mercedes-Benz",
    mileage: "10 km/l",
    category: "Luxury SUV",
    type: "Petrol",
    pricePerDay: 12000,
    transmission: "Automatic",
    image: "https://example.com/mercedes-glc.jpg",
    seater: 5
  },
  {
    name: "BMW 5 Series",
    brand: "BMW",
    mileage: "12 km/l",
    category: "Luxury Sedan",
    type: "Petrol",
    pricePerDay: 15000,
    transmission: "Automatic",
    image: "https://example.com/bmw-5series.jpg",
    seater: 5
  },
  {
    name: "Audi A6",
    brand: "Audi",
    mileage: "11 km/l",
    category: "Luxury Sedan",
    type: "Petrol",
    pricePerDay: 16000,
    transmission: "Automatic",
    image: "https://example.com/audi-a6.jpg",
    seater: 5
  },
  {
    name: "Renault Triber",
    brand: "Renault",
    mileage: "18 km/l",
    category: "MUV",
    type: "Petrol",
    pricePerDay: 2000,
    transmission: "Manual",
    image: "https://example.com/triber.jpg",
    seater: 7
  },
  {
    name: "Mahindra XUV700",
    brand: "Mahindra",
    mileage: "15 km/l",
    category: "SUV",
    type: "Diesel",
    pricePerDay: 4800,
    transmission: "Automatic",
    image: "https://example.com/xuv700.jpg",
    seater: 7
  }
];
    return (
        <div className="cars">
            <h1>All Available Cars</h1>
            {
                cars.map((car)=>{
                    return <Car car={car}/>
                })
            }
        </div>
    )

}

export default Cars