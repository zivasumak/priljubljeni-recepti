import type {Recept as ReceptType} from "../types/Recept"
import Recept from "./Recept"

type Props = {
  recepti: ReceptType[],
  onOdpri: (r: ReceptType) => void
}

export default function SeznamReceptov({recepti, onOdpri}: Props) {

  return(
    <div>
      <h2>SEZNAM:</h2>
      <ol>
        {recepti.map(r => (
          <li key={r.id}>
          <Recept recept={r} onOdpri={() => onOdpri(r)} />
          </li>
        ))}
      </ol>
    </div>
  );

}