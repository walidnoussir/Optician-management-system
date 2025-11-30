# Optic Shop Management System

A complete full-stack Electron application for managing an optician shop, built with React, Vite, Express, and MongoDB.

## Features

- ✅ **Clients Management** - Full CRUD operations for client information
- ✅ **Prescriptions Management** - Manage eye prescriptions with detailed measurements
- ✅ **Products Management** - Inventory management for frames, lenses, sunglasses, and accessories
- ✅ **Orders Management** - Create and track orders with product associations
- ✅ **Payments Management** - Track payments and payment status
- ✅ **PDF Generation** - Generate printable client/order sheets
- ✅ **Search & Filtering** - Search and filter across all entities
- ✅ **Pagination** - Efficient data pagination for large datasets
- ✅ **Modern UI** - Clean dashboard with TailwindCSS

## Tech Stack

### Frontend

- React 19
- Vite
- React Router
- TailwindCSS
- jsPDF
- Axios

### Backend

- Node.js
- Express
- MongoDB with Mongoose
- Joi Validation

### Desktop

- Electron

## Project Structure

```
my-electron-app/
├── backend/
│   ├── controllers/     # Request handlers
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── services/        # Business logic
│   ├── validation/      # Joi validation schemas
│   ├── middleware/      # Custom middleware
│   └── scripts/         # Seed data script
├── electron/            # Electron main process
├── src/
│   ├── components/      # React components
│   ├── pages/          # Page components
│   ├── services/       # API service layer
│   ├── context/        # React context
│   └── utils/          # Utility functions
├── server.js           # Express server
└── package.json
```

## Installation

1. **Clone or navigate to the project directory:**

   ```bash
   cd my-electron-app
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Set up MongoDB:**

   - Make sure MongoDB is installed and running
   - Default connection: `mongodb://localhost:27017/optic-app`
   - Or set `MONGODB_URI` in `.env` file

4. **Seed the database (optional):**
   ```bash
   npm run seed
   ```

## Running the Application

### Development Mode

Run all services concurrently (server, React, Electron):

```bash
npm run dev
```

This will:

- Start the Express server on port 5000
- Start the Vite dev server on port 5173
- Launch the Electron application

### Individual Services

Run only the backend server:

```bash
npm run server
```

Run only the React frontend:

```bash
npm run dev:react
```

Run only Electron:

```bash
npm run dev:electron
```

## API Endpoints

### Clients

- `GET /api/clients` - Get all clients (with pagination and search)
- `GET /api/clients/:id` - Get client by ID
- `POST /api/clients` - Create new client
- `PUT /api/clients/:id` - Update client
- `DELETE /api/clients/:id` - Delete client

### Prescriptions

- `GET /api/prescriptions` - Get all prescriptions
- `GET /api/prescriptions/:id` - Get prescription by ID
- `POST /api/prescriptions` - Create new prescription
- `PUT /api/prescriptions/:id` - Update prescription
- `DELETE /api/prescriptions/:id` - Delete prescription

### Products

- `GET /api/products` - Get all products (with search and type filter)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Orders

- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id` - Update order
- `DELETE /api/orders/:id` - Delete order

### Payments

- `GET /api/payments` - Get all payments
- `GET /api/payments/:id` - Get payment by ID
- `POST /api/payments` - Create new payment
- `PUT /api/payments/:id` - Update payment
- `DELETE /api/payments/:id` - Delete payment

### PDF

- `GET /api/pdf/client/:clientId` - Get client data for PDF
- `GET /api/pdf/client/:clientId/order/:orderId` - Get client and order data for PDF

## Usage

1. **Start the application** using `npm run dev`
2. **Navigate** through the sidebar menu:

   - Dashboard - View statistics
   - Clients - Manage clients
   - Prescriptions - Manage prescriptions
   - Products - Manage inventory
   - Orders - Manage orders
   - Payments - Manage payments

3. **Create records** using the "+ Add" buttons
4. **Edit records** by clicking "Edit" on any row
5. **Delete records** by clicking "Delete" (with confirmation)
6. **Generate PDFs** by clicking "Print PDF" on clients or orders

## Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/optic-app
NODE_ENV=development
```

## Building for Production

To build the React app:

```bash
npm run build
```

## Notes

- The application uses MongoDB for data persistence
- All API requests are validated using Joi
- PDF generation uses jsPDF on the client side
- The Electron app loads the React app from `http://localhost:5173` in development

## License

MIT
