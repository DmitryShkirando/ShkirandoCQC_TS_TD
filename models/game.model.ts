export interface GameModel {
  name: string;
  fullPrice: number;
  discountedPrice?: number;
  sale?: number;
  link: string;
}

export class Game implements GameModel {
  name: string;
  fullPrice: number;
  discountedPrice?: number | undefined;
  sale?: number | undefined;
  link: string;

  constructor(gameInfo?: GameModel) {
    this.name = gameInfo?.name ?? String(null);
    this.fullPrice = gameInfo?.fullPrice ?? -1;
    this.discountedPrice = gameInfo?.discountedPrice ?? -1;
    this.sale = gameInfo?.sale ?? 0;
    this.link = gameInfo?.link ?? String(null);
  }

  hasDiscount(): boolean {
    return !!this.sale && this.sale > 0;
  }

  // get discountedPrice(): number {
  //   if (!this.sale) return this.price;
  //   return this.price * (1 - this.sale / 100);
  // }
}
