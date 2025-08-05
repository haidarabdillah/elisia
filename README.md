# Elisia Ethereum API

A modern backend API built with [Elysia](https://elysiajs.com/) for Ethereum Sepolia testnet interactions. This API provides endpoints for fetching dummy transaction data, validating Ethereum addresses, and checking ETH balances on the Sepolia testnet.

## Features

- 🚀 **Fast & Modern**: Built with Elysia.js for high performance
- 🔗 **Ethereum Integration**: Connect to Sepolia testnet using ethers.js
- 📊 **Transaction Data**: Get dummy Ethereum transaction data
- ✅ **Address Validation**: Validate and checksum Ethereum addresses
- 💰 **Balance Checking**: Fetch real ETH balances from Sepolia testnet
- 📚 **API Documentation**: Auto-generated Swagger documentation
- 🛡️ **CORS Support**: Cross-origin resource sharing enabled

## Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js 18+
- Internet connection for Sepolia testnet access

## Quick Start

1. **Clone and setup**:

```bash
cd elisia
bun install
```

2. **Configure environment**:

```bash
cp .env.example .env
# Edit .env with your RPC URL if needed (optional)
```

3. **Start development server**:

```bash
bun run dev
```

4. **Access the API**:

- API: <http://localhost:3000>
- Documentation: <http://localhost:3000/swagger>

## API Endpoints

### Health Check

- `GET /` - API information
- `GET /health` - Health status

### Ethereum Operations

- `GET /api/ethereum/transactions` - Get dummy transaction data
- `GET /api/ethereum/transactions/:hash` - Get specific transaction by hash
- `GET /api/ethereum/address/:address/validate` - Validate Ethereum address
- `GET /api/ethereum/address/:address/balance` - Get address balance on Sepolia
- `GET /api/ethereum/network/info` - Get Sepolia network information

## Example Requests

### Get Dummy Transactions

```bash
curl http://localhost:3000/api/ethereum/transactions
```

### Validate Ethereum Address

```bash
curl http://localhost:3000/api/ethereum/address/0x742E8a9c98F8E4e0d5F5F5F5F5F5F5F5F5F5F5F5/validate
```

### Check Balance (Sepolia Testnet)

```bash
curl http://localhost:3000/api/ethereum/address/0x742E8a9c98F8E4e0d5F5F5F5F5F5F5F5F5F5F5F5/balance
```

### Get Network Info

```bash
curl http://localhost:3000/api/ethereum/network/info
```

## Configuration

### Environment Variables

- `SEPOLIA_RPC_URL`: Sepolia testnet RPC endpoint (default: public RPC)
- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment (development/production)
- `INFURA_PROJECT_ID`: Optional Infura project ID
- `ALCHEMY_API_KEY`: Optional Alchemy API key

### RPC Providers

The API supports multiple RPC providers for Sepolia testnet:

1. **Public RPC** (default): `https://eth-sepolia.public.blastapi.io`
2. **Infura**: `https://sepolia.infura.io/v3/YOUR_PROJECT_ID`
3. **Alchemy**: `https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY`

## Scripts

- `bun run dev` - Start development server with hot reload
- `bun run build` - Build for production
- `bun run start` - Start production server
- `bun run type-check` - Type checking

## Project Structure

```
elisia/
├── src/
│   ├── index.ts          # Main application entry
│   └── routes/
│       └── ethereum.ts   # Ethereum API routes
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── .env                  # Environment variables
├── .env.example          # Environment template
└── README.md            # This file
```

## Response Format

All API responses follow a consistent format:

```json
{
  "success": true,
  "data": { ... },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

Error responses:

```json
{
  "success": false,
  "error": "Error message",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## Testing with Sepolia Testnet

To test balance checking functionality:

1. Get Sepolia ETH from faucets:
   - [Sepolia Faucet](https://sepoliafaucet.com/)
   - [Alchemy Sepolia Faucet](https://sepoliafaucet.com/)

2. Use the balance endpoint with your address:

   ```bash
   curl http://localhost:3000/api/ethereum/address/YOUR_ADDRESS/balance
   ```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

For questions or issues, please open an issue in the repository.
