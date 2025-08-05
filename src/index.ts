import { Elysia } from 'elysia';
import { cors } from '@elysiajs/cors';
import { swagger } from '@elysiajs/swagger';
import { ethers } from 'ethers';
import { ethereumRoutes } from './routes/ethereum';

// Sepolia testnet RPC URL from environment or default
const SEPOLIA_RPC_URL = process.env.SEPOLIA_RPC_URL || 'https://eth-sepolia.public.blastapi.io';
const PORT = process.env.PORT || 3000;

// Initialize Ethereum provider
export const provider = new ethers.JsonRpcProvider(SEPOLIA_RPC_URL);

const app = new Elysia()
  .use(cors())
  .use(swagger({
    documentation: {
      info: {
        title: 'Elisia Ethereum API',
        version: '1.0.0',
        description: 'Ethereum API for Sepolia testnet interactions'
      },
      tags: [
        { name: 'Ethereum', description: 'Ethereum blockchain operations' },
        { name: 'Health', description: 'API health check' }
      ]
    }
  }))
  .get('/', () => {
    return {
      message: 'Elisia Ethereum API',
      version: '1.0.0',
      network: 'Sepolia Testnet',
      timestamp: new Date().toISOString()
    };
  })
  .get('/health', () => {
    return {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    };
  })
  .use(ethereumRoutes)
  .listen(PORT);

console.log(`🚀 Elisia Ethereum API is running on http://localhost:${PORT}`);
console.log(`📚 API Documentation available at http://localhost:${PORT}/swagger`);
