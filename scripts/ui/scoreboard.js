import { setTextByID } from "../utils/dom.js";

export function render(rounds) {
    const map = {};

    rounds.forEach(r => map[r.key] = r);

    const tb = (map.penalti?.barca || 0) + (map.gol?.barca || 0) + (map.roja?.barca || 0);
    const tm = (map.penalti?.madrid || 0) + (map.gol?.madrid || 0) + (map.roja?.madrid || 0);

    setTextByID('marcador-barca-goles', map.gol?.barca || 0);
    setTextByID('marcador-barca-rojas', map.roja?.barca || 0);
    setTextByID('marcador-madrid-goles', map.gol?.madrid || 0);
    setTextByID('marcador-madrid-rojas', map.roja?.madrid || 0);
    setTextByID('marcador-barca-penaltis', map.penalti?.barca || 0);
    setTextByID('marcador-madrid-penaltis', map.penalti?.madrid || 0);

    setTextByID('marcador-barca-total', tb);
    setTextByID('marcador-score-barca', tb);
    setTextByID('marcador-score-madrid', tm);
    setTextByID('marcador-madrid-total', tm);
}