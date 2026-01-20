import {useState, useEffect} from "react";
import type {NoviRecept, Recept} from "./types/Recept"
import SeznamReceptov from "./components/SeznamReceptov"
import DodajRecept from "./components/DodajRecept"
import Podrobnosti from "./components/Podrobnosti"
import {api} from "./api/api"

type Stran = "seznam" | "dodaj" | "podrobnosti"

export default function App() {
  
  const [recepti, setRecepti] = useState<Recept[]>([]);
  const [stran, setStran] = useState<Stran>("seznam");
  const [izbran, setIzbran] = useState<Recept | null>(null)

  // GET
  useEffect(() => {
    const fetchRecepti = async () => {
      try {
        const res = await api.get<Recept[]>("/recepti");
        setRecepti(res.data);
      } catch (e) {
        console.log(e);
      }
    }
    fetchRecepti();
  }, [])

  // POST
  const dodajRecept = async (novi: NoviRecept) => {
    try {
      const res = await api.post<Recept>("/recepti", novi);
      setRecepti(prev => [...prev, res.data]);
    } catch (e) {
      console.log(e);
    }
  }

  // PODROBNOSTI
  const odpriRecept = (r: Recept) => {
    setIzbran(r);
    setStran("podrobnosti");
  }

  return(
    <div>
      <h1>Priljubljeni recepti</h1>

      <button onClick={() => setStran("seznam")}>Seznam receptov</button>
      <button onClick={() => setStran("dodaj")}>Dodaj recept</button>
      
      {stran === "seznam" && <SeznamReceptov recepti={recepti} onOdpri={odpriRecept}/>}
      {stran === "dodaj" && <DodajRecept onDodaj={dodajRecept}/>}
      {stran === "podrobnosti" && izbran && (<Podrobnosti recept={izbran} onNazaj={() => setStran("seznam")}/>)}
    </div>
  );
}