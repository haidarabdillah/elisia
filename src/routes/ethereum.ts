import { Elysia, t } from 'elysia';
import { ethers } from 'ethers';
import { provider } from '../index';

// Dummy transaction data for testing
const DUMMY_TRANSACTIONS = [
  {
    hash: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
    from: '0x742E8a9c98F8E4e0d5F5F5F5F5F5F5F5F5F5F5F5',
    to: '0x456E8a9c98F8E4e0d5F5F5F5F5F5F5F5F5F5F5F5',
    value: '1000000000000000000', // 1 ETH in wei
    gasPrice: '20000000000', // 20 Gwei
    gasLimit: '21000',
    blockNumber: 4745325,
    timestamp: '2024-01-15T10:30:00Z',
    status: 'success'
  },
  {
    hash: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
    from: '0x789E8a9c98F8E4e0d5F5F5F5F5F5F5F5F5F5F5F5',
    to: '0x456E8a9c98F8E4e0d5F5F5F5F5F5F5F5F5F5F5F5',
    value: '500000000000000000', // 0.5 ETH in wei
    gasPrice: '18000000000', // 18 Gwei
    gasLimit: '21000',
    blockNumber: 4745320,
    timestamp: '2024-01-15T10:25:00Z',
    status: 'success'
  },
  {
    hash: '0x9876543210fedcba9876543210fedcba9876543210fedcba9876543210fedcba',
    from: '0x123E8a9c98F8E4e0d5F5F5F5F5F5F5F5F5F5F5F5',
    to: '0x987E8a9c98F8E4e0d5F5F5F5F5F5F5F5F5F5F5F5',
    value: '250000000000000000', // 0.25 ETH in wei
    gasPrice: '22000000000', // 22 Gwei
    gasLimit: '21000',
    blockNumber: 4745318,
    timestamp: '2024-01-15T10:20:00Z',
    status: 'failed'
  }
];

export const ethereumRoutes = new Elysia({ prefix: '/api/ethereum' })
  .get('/transactions', () => {
    return {
      success: true,
      network: 'Sepolia Testnet',
      data: DUMMY_TRANSACTIONS,
      count: DUMMY_TRANSACTIONS.length,
      timestamp: new Date().toISOString()
    };
  }, {
    detail: {
      summary: 'Get dummy Ethereum transactions',
      description: 'Returns a list of dummy Ethereum transactions for testing purposes',
      tags: ['Ethereum']
    }
  })
  
  .get('/transactions/:hash', ({ params: { hash } }) => {
    const transaction = DUMMY_TRANSACTIONS.find(tx => tx.hash === hash);
    
    if (!transaction) {
      return {
        success: false,
        error: 'Transaction not found',
        timestamp: new Date().toISOString()
      };
    }
    
    return {
      success: true,
      network: 'Sepolia Testnet',
      data: transaction,
      timestamp: new Date().toISOString()
    };
  }, {
    detail: {
      summary: 'Get transaction by hash',
      description: 'Returns a specific transaction by its hash',
      tags: ['Ethereum']
    },
    params: t.Object({
      hash: t.String({ description: 'Transaction hash' })
    })
  })

  .get('/address/:address/validate', ({ params: { address } }) => {
    try {
      const isValid = ethers.isAddress(address);
      const checksumAddress = isValid ? ethers.getAddress(address) : null;
      
      return {
        success: true,
        data: {
          address: address,
          isValid: isValid,
          checksumAddress: checksumAddress,
          network: 'Sepolia Testnet'
        },
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      return {
        success: false,
        error: 'Invalid Ethereum address format',
        data: {
          address: address,
          isValid: false,
          checksumAddress: null
        },
        timestamp: new Date().toISOString()
      };
    }
  }, {
    detail: {
      summary: 'Validate Ethereum address',
      description: 'Validates an Ethereum address and returns checksum format',
      tags: ['Ethereum']
    },
    params: t.Object({
      address: t.String({ description: 'Ethereum address to validate' })
    })
  })

  .get('/address/:address/balance', async ({ params: { address } }) => {
    try {
      // Validate address first
      if (!ethers.isAddress(address)) {
        return {
          success: false,
          error: 'Invalid Ethereum address format',
          timestamp: new Date().toISOString()
        };
      }

      const checksumAddress = ethers.getAddress(address);
      const balanceWei = await provider.getBalance(checksumAddress);
      const balanceEth = ethers.formatEther(balanceWei);
      
      return {
        success: true,
        network: 'Sepolia Testnet',
        data: {
          address: checksumAddress,
          balance: {
            wei: balanceWei.toString(),
            eth: balanceEth,
            formatted: `${balanceEth} ETH`
          }
        },
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      return {
        success: false,
        error: `Failed to fetch balance: ${error instanceof Error ? error.message : 'Unknown error'}`,
        timestamp: new Date().toISOString()
      };
    }
  }, {
    detail: {
      summary: 'Get Ethereum address balance',
      description: 'Returns the ETH balance of an address on Sepolia testnet',
      tags: ['Ethereum']
    },
    params: t.Object({
      address: t.String({ description: 'Ethereum address to check balance' })
    })
  })

  .get('/network/info', async () => {
    try {
      const network = await provider.getNetwork();
      const blockNumber = await provider.getBlockNumber();
      const gasPrice = await provider.getFeeData();
      
      return {
        success: true,
        data: {
          name: network.name,
          chainId: network.chainId.toString(),
          currentBlock: blockNumber,
          gasPrice: {
            gasPrice: gasPrice.gasPrice?.toString() || '0',
            maxFeePerGas: gasPrice.maxFeePerGas?.toString() || '0',
            maxPriorityFeePerGas: gasPrice.maxPriorityFeePerGas?.toString() || '0'
          }
        },
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      return {
        success: false,
        error: `Failed to fetch network info: ${error instanceof Error ? error.message : 'Unknown error'}`,
        timestamp: new Date().toISOString()
      };
    }
  }, {
    detail: {
      summary: 'Get network information',
      description: 'Returns current Sepolia testnet information including block number and gas prices',
      tags: ['Ethereum']
    }
  });
