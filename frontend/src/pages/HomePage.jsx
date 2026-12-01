import { useState, useEffect } from "react";
import { buscarPartidas } from '../services/api';
import { formatarData } from '../utils/formatadores';

function HomePage() {
  const [partidas, setPartidas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

    useEffect(() => {   
    buscarPartidas()
    .then((dados) => setPartidas(dados))
    .catch((e) => setError(e.message))
    .finally(() => setLoading(false));
    }, []);

    if (loading) {
            return <p>Carregando...</p>;
    }
    else if (error) {
            return <p>Erro: {error}</p>;
    }
    else { 
        return(
            <div>
                <h1>Partidas</h1>
                <ul>
                    {partidas.map((partida) => (
                        <li key={partida.idJogo}>
                            {partida.timeCasa} {partida.golsCasa} x {partida.golsFora} {partida.timeFora} - {formatarData(partida.data)}
                        </li>
                    ))}
                </ul>
            </div>
        )
    } 

}