interface GameModel {
  name: string;
  price: number;
  sale?: number;
}

class Game implements GameModel {
  name: string;
  price: number;
  sale?: number | undefined;

  constructor(gameInfo?: GameModel) {
    this.name = gameInfo?.name ?? '';
    this.price = gameInfo?.price ?? -1;
  }
}

//////////////////
() => {
  let rust: Game = new Game({ name: 'Rust', price: 99 });
};
