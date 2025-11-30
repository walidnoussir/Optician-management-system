import mongoose from "mongoose";
import dotenv from "dotenv";
import Client from "../models/Client.js";
import Prescription from "../models/Prescription.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import Payment from "../models/Payment.js";

dotenv.config();

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/optic-app";

const seedData = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    // Clear existing data
    await Client.deleteMany({});
    await Prescription.deleteMany({});
    await Product.deleteMany({});
    await Order.deleteMany({});
    await Payment.deleteMany({});

    // Create Products
    const products = await Product.insertMany([
      {
        name: "Classic Black Frame",
        type: "Frame",
        brand: "Ray-Ban",
        price: 150.0,
        quantity: 20,
        description: "Classic black frame for everyday use",
      },
      {
        name: "Blue Light Lens",
        type: "Lens",
        brand: "Zeiss",
        price: 80.0,
        quantity: 50,
        description: "Blue light filtering lens",
      },
      {
        name: "Aviator Sunglasses",
        type: "SunGlasses",
        brand: "Oakley",
        price: 200.0,
        quantity: 15,
        description: "Premium aviator style sunglasses",
      },
      {
        name: "Cleaning Kit",
        type: "Accessories",
        brand: "Generic",
        price: 15.0,
        quantity: 100,
        description: "Lens cleaning kit with microfiber cloth",
      },
      {
        name: "Progressive Lens",
        type: "Lens",
        brand: "Essilor",
        price: 250.0,
        quantity: 30,
        description: "Progressive lens for presbyopia",
      },
    ]);

    // Create Clients
    const clients = await Client.insertMany([
      {
        fullName: "John Doe",
        phone: "+1234567890",
        email: "john.doe@example.com",
        address: "123 Main St, City, State",
        age: 35,
        gender: "Male",
      },
      {
        fullName: "Jane Smith",
        phone: "+1234567891",
        email: "jane.smith@example.com",
        address: "456 Oak Ave, City, State",
        age: 28,
        gender: "Female",
      },
      {
        fullName: "Robert Johnson",
        phone: "+1234567892",
        email: "robert.j@example.com",
        address: "789 Pine Rd, City, State",
        age: 45,
        gender: "Male",
      },
    ]);

    // Create Prescriptions
    const prescriptions = await Prescription.insertMany([
      {
        clientId: clients[0]._id,
        rightEyeSphere: -2.5,
        rightEyeCylinder: -0.5,
        rightEyeAxis: 90,
        leftEyeSphere: -2.0,
        leftEyeCylinder: -0.75,
        leftEyeAxis: 85,
        pupillaryDistance: 64,
        doctorName: "Dr. Sarah Williams",
        dateIssued: new Date("2024-01-15"),
      },
      {
        clientId: clients[1]._id,
        rightEyeSphere: -1.5,
        rightEyeCylinder: 0,
        rightEyeAxis: 0,
        leftEyeSphere: -1.75,
        leftEyeCylinder: -0.25,
        leftEyeAxis: 180,
        pupillaryDistance: 62,
        doctorName: "Dr. Michael Brown",
        dateIssued: new Date("2024-02-20"),
      },
      {
        clientId: clients[2]._id,
        rightEyeSphere: 1.0,
        rightEyeCylinder: 0.5,
        rightEyeAxis: 45,
        leftEyeSphere: 1.25,
        leftEyeCylinder: 0.25,
        leftEyeAxis: 135,
        pupillaryDistance: 66,
        doctorName: "Dr. Sarah Williams",
        dateIssued: new Date("2024-03-10"),
      },
    ]);

    // Update clients with prescriptions
    clients[0].eyePrescription = prescriptions[0]._id;
    clients[0].history.push(prescriptions[0]._id);
    await clients[0].save();

    clients[1].eyePrescription = prescriptions[1]._id;
    clients[1].history.push(prescriptions[1]._id);
    await clients[1].save();

    clients[2].eyePrescription = prescriptions[2]._id;
    clients[2].history.push(prescriptions[2]._id);
    await clients[2].save();

    // Create Orders
    const orders = await Order.insertMany([
      {
        clientId: clients[0]._id,
        products: [
          { productId: products[0]._id, quantity: 1 },
          { productId: products[1]._id, quantity: 1 },
        ],
        totalPrice: 230.0,
        prescriptionId: prescriptions[0]._id,
        paymentStatus: "paid",
        dateCreated: new Date("2024-01-20"),
      },
      {
        clientId: clients[1]._id,
        products: [{ productId: products[2]._id, quantity: 1 }],
        totalPrice: 200.0,
        prescriptionId: prescriptions[1]._id,
        paymentStatus: "pending",
        dateCreated: new Date("2024-02-25"),
      },
      {
        clientId: clients[2]._id,
        products: [
          { productId: products[0]._id, quantity: 1 },
          { productId: products[4]._id, quantity: 1 },
          { productId: products[3]._id, quantity: 2 },
        ],
        totalPrice: 430.0,
        prescriptionId: prescriptions[2]._id,
        paymentStatus: "unpaid",
        dateCreated: new Date("2024-03-15"),
      },
    ]);

    // Create Payments
    await Payment.insertMany([
      {
        orderId: orders[0]._id,
        amount: 230.0,
        method: "card",
        datePaid: new Date("2024-01-20"),
      },
      {
        orderId: orders[1]._id,
        amount: 100.0,
        method: "cash",
        datePaid: new Date("2024-02-25"),
      },
    ]);

    console.log("Seed data created successfully!");
    console.log(
      `Created: ${clients.length} clients, ${prescriptions.length} prescriptions, ${products.length} products, ${orders.length} orders`
    );
    process.exit(0);
  } catch (error) {
    console.error("Error seeding data:", error);
    process.exit(1);
  }
};

seedData();
