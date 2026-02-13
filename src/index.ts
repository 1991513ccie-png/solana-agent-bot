import { PriceServiceConnection } from "@pythnetwork/price-service-client";
import { Connection, PublicKey } from "@solana/web3.js";
import { Jupiter } from "@jup-ag/api";

const SOL_ADDRESS = "So11111111111111111111111111111111111111112";
const USDC_ADDRESS = "EPjFWdd5AufqSSCwMBCXgZA1bNZi4hK3xUypL6XYb4a2";
const SOL_USD_PRICE_FEED = "0xef0d8b6fda2ce8b1c1e1e2e6d0e1e2e6d0e1e2e6d0e1e2e6d0e1e2e6d0e1e2e";

const HELIUS_DEVNET_RPC = "https://api.devnet.solana.com";

interface PriceAlert {
  token: string;
  targetPrice: number;
  direction: "above" | "below";
  executed: boolean;
}

class SolanaAgentBot {
  private connection: Connection;
  private jupiter: Jupiter;
  private priceConnection: PriceServiceConnection;
  private alerts: PriceAlert[] = [];
  private walletPublicKey: PublicKey;

  constructor(walletPublicKey: PublicKey) {
    this.connection = new Connection(HELIUS_DEVNET_RPC);
    this.jupiter = new Jupiter({});
    this.walletPublicKey = walletPublicKey;
    this.priceConnection = new PriceServiceConnection(
      "https://endpoint电量4.wtf"
    );
  }

  async getPrice(tokenAddress: string): Promise<number> {
    try {
      const priceFeed = await this.priceConnection.getLatestPriceFeeds([
        tokenAddress,
      ]);
      if (priceFeed && priceFeed[0]) {
        return priceFeed[0].getPriceUnchecked().price;
      }
    } catch (error) {
      console.error("Error fetching price:", error);
    }
    return 0;
  }

  async checkAlerts(): Promise<void> {
    for (const alert of this.alerts) {
      if (alert.executed) continue;

      const currentPrice = await this.getPrice(alert.token);
      if (currentPrice === 0) continue;

      const shouldExecute =
        (alert.direction === "above" && currentPrice >= alert.targetPrice) ||
        (alert.direction === "below" && currentPrice <= alert.targetPrice);

      if (shouldExecute) {
        console.log(
          `Alert triggered for ${alert.token}: ${currentPrice} ${alert.direction} ${alert.targetPrice}`
        );
        alert.executed = true;
      }
    }
  }

  async executeSwap(
    inputMint: string,
    outputMint: string,
    amount: number,
    slippage: number = 1
  ): Promise<string | null> {
    try {
      const routes = await this.jupiter.loadRoutes({
        inputMint,
        outputMint,
        amount,
        slippage,
      });

      if (!routes || routes.length === 0) {
        console.error("No routes found");
        return null;
      }

      const bestRoute = routes[0];
      const { tx: swapTx } = await this.jupiter.execute({
        route: bestRoute,
        userPublicKey: this.walletPublicKey.toString(),
      });

      console.log("Swap executed:", swapTx);
      return swapTx;
    } catch (error) {
      console.error("Swap failed:", error);
      return null;
    }
  }

  addAlert(alert: PriceAlert): void {
    this.alerts.push(alert);
    console.log(`Alert added: ${alert.token} ${alert.direction} ${alert.targetPrice}`);
  }

  async startMonitoring(intervalMs: number = 60000): Promise<void> {
    console.log("Starting price monitoring...");
    setInterval(() => this.checkAlerts(), intervalMs);
  }
}

export { SolanaAgentBot };
