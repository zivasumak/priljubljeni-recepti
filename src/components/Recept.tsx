import type {Recept} from "../types/Recept"

type Props = {
  recept: Recept,
  onOdpri: () => void
}

export default function Recept({recept, onOdpri}:Props) {
  return(
    <div>
      <h3>{recept.naslov}</h3>
      <p>Opis: {recept.opis}</p>
      <button onClick={onOdpri}>podrobnosti</button>
    </div>
  );
}