# DLos Token Backend

A Node.js backend API for DLos Token project.

## Getting Started

### Installation

```bash
npm install
```

### Environment Variables

Copy `.env.example` to `.env` and configure your environment variables.
├─ Dockerfile
├─ docker-compose.yml
├─ public/
│  ├─ assets/
├─ logs/
├─ tests/
├─ src/
│  ├─ index.js           # app entry
│  ├─ app.js             # express app setup
│  ├─ bootstrap/
│  │  ├─ config.js       # environment config
│  │  └─ db.js           # DB init
│  ├─ routes/
│  │  └─ v1/
│  ├─ controllers/
│  ├─ models/
│  ├─ services/
│  ├─ middleware/
│  ├─ utils/
│  └─ validators/
└─ scripts/
   └─ migration/
```

## Authentication Flow

The API uses wallet-based authentication (Web3). Here's how to authenticate:

1. **Request a Nonce**: Call `GET /api/v1/auth/:address` with the user's wallet address to get a unique nonce
2. **Sign the Message**: Have the user sign the nonce message with their wallet (MetaMask, WalletConnect, etc.)
3. **Authenticate**: Send the signed message to `POST /api/v1/auth` to receive a JWT token
4. **Use Token**: Include the JWT token in the Authorization header for protected endpoints:
   ```
   Authorization: Bearer <jwt-token>
   ```

**Security Features:**
- Each nonce is single-use and expires after 5 minutes
- Signature verification ensures the user controls the wallet
- JWT tokens for secure session management

## API Endpoints

### Authentication

All authentication endpoints use wallet-based authentication (Web3).

#### Get Nonce
**GET** `/api/v1/auth/:address`

Get a unique nonce for wallet authentication.

**Parameters:**
- `address` (path parameter) - The wallet address

**Response:**
```json
{
  "nonce": "unique-nonce-string"
}
```

**Example:**
```bash
curl http://localhost:3000/api/v1/auth/0x1234567890abcdef1234567890abcdef12345678
```

#### Authenticate User
**POST** `/api/v1/auth`

Verify signed message and authenticate user.

**Request Body:**
```json
{
  "message": "Sign this message to authenticate with DLos Token:\n\nNonce: unique-nonce-string",
  "signature": "0x..."
}
```

**Response:**
```json
{
  "success": true,
  "token": "jwt-token",
  "user": {
    "walletAddress": "0x...",
    "createdAt": "2025-12-20T..."
  }
}
```

**Example:**
```bash
curl -X POST http://localhost:3000/api/v1/auth \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Sign this message to authenticate with DLos Token:\n\nNonce: abc123",
    "signature": "0x..."
  }'
```

### Proposals
- `GET /api/v1/proposals` - Get all proposals
- `GET /api/v1/proposals/:proposalId` - Get proposal by ID


## Features

### Authentication System
- **Wallet-Based Authentication**: Users authenticate using their Web3 wallet (MetaMask, WalletConnect, etc.)
- **Nonce-Based Security**: Each authentication request uses a unique nonce to prevent replay attacks
- **JWT Tokens**: Secure JSON Web Tokens for session management
- **Signature Verification**: Uses ethers.js to verify wallet signatures

### Proposal Management
- View all proposals
- Get detailed proposal information
- (Additional features to be implemented)

## Development

### Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0

### Running the Server
```bash
npm start
```

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Environment Variables

Copy `.env.example` to `.env` and configure your environment variables:

```bash
cp .env.example .env
```

**Key Configuration:**
- `PORT` - Server port (default: 3000)
- `JWT_SECRET` - Secret key for JWT token signing (⚠️ Change in production!)
- `JWT_EXPIRES_IN` - JWT token expiration time (default: 24h)
- `CORS_ORIGIN` - Allowed CORS origins
- `CHAIN_ID` - Blockchain chain ID
- `RPC_URL` - RPC endpoint URL

## License

ISC

