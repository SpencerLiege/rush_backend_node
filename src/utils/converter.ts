import { CairoCustomEnum } from "starknet";


type Position = "Home" | "Away" | "A" | "B" | "C" | "D";
export const makeCairoEnum = (position: Position) => {
  switch (position) {
    case "Home":
      return new CairoCustomEnum({ Home: {} });
    case "Away":
      return new CairoCustomEnum({ Away: {} });
    case "A":
      return new CairoCustomEnum({ A: {} });
    case "B":
      return new CairoCustomEnum({ B: {} });
    case "C":
      return new CairoCustomEnum({ C: {} });
    case "D":
      return new CairoCustomEnum({ D: {} });
    default:
      throw new Error("Invalid position");
  }
};

export type PricePosition = "up" | "down"
export const makePriceEnum = (position: PricePosition ) => {
  switch (position) {
    case "up" :
      return new CairoCustomEnum({ Up: {} })
    case "down":
      return new CairoCustomEnum({ Down: {} })

    default:
      throw new Error("Invalid position")
  }
}