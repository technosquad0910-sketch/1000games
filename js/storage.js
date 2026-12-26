const KEY = "playzone.v1";
const defaults = {favorites:[],recent:[],scores:{},plays:{}};
export function loadData(){try{return {...defaults,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch{return structuredClone(defaults)}}
export function saveData(data){localStorage.setItem(KEY,JSON.stringify(data))}
export function toggleFavorite(id){const d=loadData();d.favorites=d.favorites.includes(id)?d.favorites.filter(x=>x!==id):[...d.favorites,id];saveData(d);return d.favorites}
export function addRecent(id){const d=loadData();d.recent=[id,...d.recent.filter(x=>x!==id)].slice(0,8);d.plays[id]=(d.plays[id]||0)+1;saveData(d);return d}
export function saveScore(id,score){const d=loadData();d.scores[id]=Math.max(d.scores[id]||0,Math.floor(score||0));saveData(d);return d.scores[id]}
