import type {NoviRecept} from "../types/Recept"
import {useState, type ChangeEvent, type FormEvent} from "react"
import type {VrstaObroka} from "../types/Recept"

type Props = {
  onDodaj: (novi: NoviRecept) => void;
}

// 🔴🟠
const initialState: NoviRecept = {
  naslov: "",
  opis: "",
  vrsta: "zajtrk",
  sestavine: [],
  navodila: ""
}

const vrste: VrstaObroka[] = ["zajtrk", "kosilo", "večerja"];

export default function DodajRecept({onDodaj}: Props) {

  const [recept, setRecept] = useState<NoviRecept>(initialState);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const {name, value} = e.target;
    setRecept(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    onDodaj(recept);
    setRecept(initialState);
  }

  return(
    <div>
      <h2>Obrazec: dodaj recept</h2>
      <form onSubmit={handleSubmit}>

        <input 
          name="naslov"
          value={recept.naslov}
          onChange={handleChange}
          placeholder="Naslov"
        />

        <input 
          name="opis"
          value={recept.opis}
          onChange={handleChange}
          placeholder="Opis"
        />

{/* 🔴 */}
        <select value={recept.vrsta} name="vrsta" onChange={handleChange}>
          {vrste.map(v => (
            <option key={v} value={v}>
              {v}
            </option>
          ))}
        </select>

        <input 
          name="sestavine"
          value={recept.sestavine}
          onChange={handleChange}
          placeholder="Sestavine..."
        />

        <input 
          name="navodila"
          value={recept.navodila}
          onChange={handleChange}
          placeholder="Navodila..."
        />
        



        <button type="submit" >Dodaj</button>
      </form>
    </div>
  );
}