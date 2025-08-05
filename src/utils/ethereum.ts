import { ethers } from 'ethers';

export class EthereumUtils {
  /**
   * Validate if a string is a valid Ethereum address
   */
  static isValidAddress(address: string): boolean {
    return ethers.isAddress(address);
  }

  /**
   * Get checksum address
   */
  static getChecksumAddress(address: string): string | null {
    try {
      return ethers.getAddress(address);
    } catch {
      return null;
    }
  }

  /**
   * Convert Wei to Ether
   */
  static weiToEth(wei: string | bigint): string {
    return ethers.formatEther(wei);
  }

  /**
   * Convert Ether to Wei
   */
  static ethToWei(eth: string): bigint {
    return ethers.parseEther(eth);
  }

  /**
   * Format gas price from Wei to Gwei
   */
  static weiToGwei(wei: string | bigint): string {
    return ethers.formatUnits(wei, 'gwei');
  }

  /**
   * Check if a transaction hash is valid format
   */
  static isValidTxHash(hash: string): boolean {
    return /^0x[a-fA-F0-9]{64}$/.test(hash);
  }

  /**
   * Generate a timestamp string
   */
  static getTimestamp(): string {
    return new Date().toISOString();
  }
}

export default EthereumUtils;
