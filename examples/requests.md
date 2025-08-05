# Elisia Ethereum API - Example Requests

This file contains example HTTP requests you can use to test the API endpoints.

## Base URL

```
http://localhost:3000
```

## Health Check Endpoints

### Get API Information

```bash
curl -X GET http://localhost:3000/
```

### Health Check

```bash
curl -X GET http://localhost:3000/health
```

## Ethereum Endpoints

### 1. Get All Dummy Transactions

```bash
curl -X GET http://localhost:3000/api/ethereum/transactions
```

**Expected Response:**

```json
{
  "success": true,
  "network": "Sepolia Testnet",
  "data": [
    {
      "hash": "0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef",
      "from": "0x742E8a9c98F8E4e0d5F5F5F5F5F5F5F5F5F5F5F5",
      "to": "0x456E8a9c98F8E4e0d5F5F5F5F5F5F5F5F5F5F5F5",
      "value": "1000000000000000000",
      "gasPrice": "20000000000",
      "gasLimit": "21000",
      "blockNumber": 4745325,
      "timestamp": "2024-01-15T10:30:00Z",
      "status": "success"
    }
  ],
  "count": 3,
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### 2. Get Specific Transaction by Hash

```bash
curl -X GET http://localhost:3000/api/ethereum/transactions/0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef
```

### 3. Validate Ethereum Address

```bash
# Valid address
curl -X GET http://localhost:3000/api/ethereum/address/0x742E8a9c98F8E4e0d5F5F5F5F5F5F5F5F5F5F5F5/validate

# Invalid address
curl -X GET http://localhost:3000/api/ethereum/address/invalid_address/validate
```

**Expected Response (Valid):**

```json
{
  "success": true,
  "data": {
    "address": "0x742E8a9c98F8E4e0d5F5F5F5F5F5F5F5F5F5F5F5",
    "isValid": true,
    "checksumAddress": "0x742E8a9c98F8E4e0d5F5F5F5F5F5F5F5F5F5F5F5",
    "network": "Sepolia Testnet"
  },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### 4. Get Address Balance (Sepolia Testnet)

```bash
# Replace with a real Sepolia address that has some ETH
curl -X GET http://localhost:3000/api/ethereum/address/0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045/balance

# Example with a test address (might have 0 balance)
curl -X GET http://localhost:3000/api/ethereum/address/0x742E8a9c98F8E4e0d5F5F5F5F5F5F5F5F5F5F5F5/balance
```

**Expected Response:**

```json
{
  "success": true,
  "network": "Sepolia Testnet",
  "data": {
    "address": "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045",
    "balance": {
      "wei": "1000000000000000000",
      "eth": "1.0",
      "formatted": "1.0 ETH"
    }
  },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### 5. Get Sepolia Network Information

```bash
curl -X GET http://localhost:3000/api/ethereum/network/info
```

**Expected Response:**

```json
{
  "success": true,
  "data": {
    "name": "sepolia",
    "chainId": "11155111",
    "currentBlock": 4745330,
    "gasPrice": {
      "gasPrice": "20000000000",
      "maxFeePerGas": "30000000000",
      "maxPriorityFeePerGas": "2000000000"
    }
  },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## Testing with Real Addresses

### Get Sepolia ETH for Testing

1. **Sepolia Faucet**: <https://sepoliafaucet.com/>
2. **Alchemy Faucet**: <https://www.alchemy.com/faucets/ethereum-sepolia>
3. **Infura Faucet**: <https://www.infura.io/faucet/sepolia>

### Example Addresses with Sepolia ETH

These addresses typically have some Sepolia ETH for testing:

```bash
# Ethereum Foundation address
curl -X GET http://localhost:3000/api/ethereum/address/0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045/balance

# Vitalik's address (for testing)
curl -X GET http://localhost:3000/api/ethereum/address/0xAb5801a7D398351b8bE11C439e05C5B3259aeC9B/balance
```

## Using with Different HTTP Clients

### Using with HTTPie

```bash
# Install HTTPie: pip install httpie
http GET localhost:3000/api/ethereum/transactions
http GET localhost:3000/api/ethereum/address/0x742E8a9c98F8E4e0d5F5F5F5F5F5F5F5F5F5F5F5/validate
```

### Using with Postman

1. Import the endpoints as a new collection
2. Set base URL to `http://localhost:3000`
3. Test each endpoint individually

### Using with JavaScript/Fetch

```javascript
// Get transactions
const response = await fetch('http://localhost:3000/api/ethereum/transactions');
const data = await response.json();
console.log(data);

// Validate address
const addressResponse = await fetch('http://localhost:3000/api/ethereum/address/0x742E8a9c98F8E4e0d5F5F5F5F5F5F5F5F5F5F5F5/validate');
const addressData = await addressResponse.json();
console.log(addressData);
```

## Error Handling

### Invalid Address Format

```bash
curl -X GET http://localhost:3000/api/ethereum/address/invalid/balance
```

**Response:**

```json
{
  "success": false,
  "error": "Invalid Ethereum address format",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Transaction Not Found

```bash
curl -X GET http://localhost:3000/api/ethereum/transactions/0xinvalidhash
```

**Response:**

```json
{
  "success": false,
  "error": "Transaction not found",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```
