// 🔴
export type VrstaObroka = "zajtrk" | "kosilo" | "večerja";

export interface Recept {
  id: string,
  naslov: string,
  opis: string,
  vrsta: VrstaObroka,
  sestavine: string[],    // 🔴🟠
  navodila: string
}

export type NoviRecept = Omit<Recept, "id">;