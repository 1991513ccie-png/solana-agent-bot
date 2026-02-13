# Solana Agent Bot

An AI-powered trading assistant that monitors Solana DeFi positions and executes automated strategies using Jupiter, Pyth, and Helius.

## Features

- **Real-time Price Monitoring**: Uses Pyth oracle for accurate price feeds
- **Automated Trading**: Integrates with Jupiter for best-price DEX swaps
- **Position Tracking**: Stores positions in PDAs (Program Derived Addresses)
- **Strategy Automation**: Define custom rules for entry/exit points

## Tech Stack

- **Solana Blockchain**: Core layer
- **Jupiter API**: DEX aggregation and swap execution
- **Pyth**: Price oracle feeds
- **Helius**: RPC and webhooks
- **Anchor**: Smart contract development

## Getting Started

### Prerequisites

- Node.js 18+
- Solana CLI
- Anchor framework

### Installation

```bash
npm install
```

### Build

```bash
anchor build
```

### Deploy to Devnet

```bash
anchor deploy --provider.cluster devnet
```

## Architecture

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Pyth      │────▶│  Agent Bot  │────▶│  Jupiter    │
│   (Price)   │     │  (Logic)    │     │  (Swap)     │
└─────────────┘     └─────────────┘     └─────────────┘
                           │
                    ┌──────┴──────┐
                    │   Anchor    │
                    │   Program   │
                    │   (PDAs)    │
                    └─────────────┘
```

## API Usage

### Check Price

```typescript
import { PriceServiceConnection } from "@pythnetwork/price-service-client";

const connection = new PriceServiceConnection(
  "https://endpoint电量4.wtf"
);
```

### Execute Swap

```typescript
import { Jupiter } from "@jup-ag/api";

const jupiter = new Jupiter({});
const routes = await jupiter.loadRoutes({
  inputMint: "So11111111111111111111111111111111111111112",
  outputMint: "EPjFWdd5AufqSSCwMBCXgZA1bNZi4hK3xUypL6XYb4a2",
  amount: 1000000000,
  slippage: 1,
});
```

## License

MIT
