<<<<<<< HEAD
# E-Commerce Website

A full-stack e-commerce application built with React frontend and Node.js/Express backend using MySQL database.

## Features

- User authentication (register/login)
- Product catalog with categories
- Shopping cart functionality
- Order management
- Responsive design
- RESTful API

## Tech Stack

### Frontend
- React 18
- React Router DOM
- Axios for API calls
- CSS3 for styling

### Backend
- Node.js
- Express.js
- MySQL2 for database
- JWT for authentication
- bcryptjs for password hashing
- CORS for cross-origin requests

### Database
- MySQL

## Project Structure

```
ecommerce-app/
├── frontend/          # React application
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React context for state management
│   │   └── App.js         # Main app component
├── backend/           # Node.js/Express API
│   ├── config/        # Database configuration
│   ├── middleware/    # Custom middleware
│   ├── routes/        # API routes
│   └── server.js      # Main server file
├── database/          # MySQL schema and sample data
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

### Database Setup

1. Install and start MySQL server
2. Create a new database:
   ```sql
   CREATE DATABASE ecommerce_db;
   ```
3. Run the schema file:
   ```bash
   mysql -u root -p ecommerce_db < database/schema.sql
   ```
4. (Optional) Insert sample data:
   ```bash
   mysql -u root -p ecommerce_db < database/sample_data.sql
   ```

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your database credentials:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=ecommerce_db
   JWT_SECRET=your_jwt_secret_key
   PORT=5000
   ```

5. Start the backend server:
   ```bash
   npm run dev
   ```

The backend will run on http://localhost:5000

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The frontend will run on http://localhost:3000

### Running Both Servers

From the root directory, you can run both servers simultaneously:

```bash
npm run install:all  # Install all dependencies
npm run dev          # Start both frontend and backend
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/category/:categoryId` - Get products by category
- `GET /api/products/categories/all` - Get all categories

### Cart (Protected)
- `GET /api/cart` - Get user's cart items
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update/:productId` - Update item quantity
- `DELETE /api/cart/remove/:productId` - Remove item from cart

### Orders (Protected)
- `GET /api/orders` - Get user's orders
- `POST /api/orders/create` - Create new order

## Usage

1. **Register/Login**: Create an account or login with existing credentials
2. **Browse Products**: View all products or filter by category
3. **Product Details**: Click on any product to view detailed information
4. **Add to Cart**: Add products to your shopping cart
5. **Manage Cart**: Update quantities or remove items from cart
6. **Checkout**: Provide shipping address and payment method to place order
7. **View Orders**: Check your order history and status

## Sample Users

After running the sample data script, you can use these test accounts:
- Email: `test@example.com`, Password: `password123`

## Development

### Adding New Features

1. **Backend**: Add new routes in the `backend/routes/` directory
2. **Frontend**: Create new components in `frontend/src/components/` or pages in `frontend/src/pages/`
3. **Database**: Update schema in `database/schema.sql`

### Environment Variables

Make sure to set up proper environment variables for production:
- Use strong JWT secrets
- Configure proper database credentials
- Set up CORS for production domains

## Production Deployment

1. Build the frontend:
   ```bash
   cd frontend && npm run build
   ```

2. Configure environment variables for production
3. Set up reverse proxy (nginx) to serve frontend and proxy API requests
4. Use process manager like PM2 for the backend
5. Set up SSL certificates

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
=======
# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
>>>>>>> frontend-repo/master
