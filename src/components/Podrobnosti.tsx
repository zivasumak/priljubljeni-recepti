import type {Recept} from "../types/Recept"

type Props = {
  recept: Recept,
  onNazaj: () => void
}

export default function Podrobnosti({recept, onNazaj}: Props) {
  return(
    <div>
      <h3>{recept.naslov}</h3>
      <p>Opis: {recept.opis}</p>
      <p>Vrsta: {recept.vrsta}</p>
      <p>Sestavine: {recept.sestavine}</p>
      <p>Navoidla: {recept.navodila}</p>

      <button onClick={onNazaj}>Nazaj</button>
    </div>
  )
}