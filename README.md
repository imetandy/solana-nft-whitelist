# Solana NFT Whitelist PoC

A quick implementation for checking NFT ownership across different Solana NFT standards to determine whitelist eligibility.

## Overview

This project demonstrates how to implement a whitelist system that can verify ownership of NFTs from different collections that use different Solana NFT standards:

- **Seeker NFTs**: Use the standard SPL Token Program
- **Superteam NFTs**: Use MPL Core 

## Architecture

1. **SPL Token Program Check**: For Seeker NFTs, we use the Solana RPC to check token account ownership
2. **MPL Core Check**: For Superteam NFTs, we use the Digital Asset Standard (DAS) API to check collection membership

## Supported NFT Standards

### SPL Token Program (Seeker)
- Uses `@solana/kit` for RPC interactions
- Checks token account ownership via `getTokenAccountsByOwner`
- Verifies specific mint addresses

### MPL Core (Superteam)
- Uses `@metaplex-foundation/umi` and DAS API
- Checks collection membership via update authority
- More flexible for MPL Core collections

## Installation

```bash
# Install dependencies
yarn install

# Set up environment variables
cp .env.example .env
```

## Environment Variables

Create a `.env` file with:

```env
RPC_ADDRESS=your_solana_rpc_endpoint
WALLET_KEY=your_wallet_private_key_for_testing
```

## Usage

```bash
# Run the whitelist check
yarn test
```

## How It Works

1. **Primary Check**: First checks for Seeker Phone NFT ownership using SPL Token Program
2. **Fallback Check**: If no Seeker NFT found, checks for Superteam Member NFT using MPL Core
3. **Authorization**: Returns `true` if either NFT is found, `false` otherwise

## Whitelist Configuration

The current whitelist includes:

```typescript
const whitelistNFTs = [
    {
        mint: "2DMMamkkxQ6zDMBtkFp8KH7FoWzBMBA1CGTYwom4QH6Z",
        type: "SPL-Token",
        name: "Seeker Phone"
    },
    {
        mint: "Str4rEwcTfvMRUsnF1mUEE5EMgaiBwpc5zw1axC9Ktk",
        type: "MPL-Core",
        name: "Superteam Member NFT"
    }
];
```
