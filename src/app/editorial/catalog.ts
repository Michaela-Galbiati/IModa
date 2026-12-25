export const COLLECTIONS = [
  { id: 'feminino', name: 'Moda feminina', short: 'Feminina', guide: 'Combine referências com peças que já fazem parte do seu guarda-roupa.' },
  { id: 'masculino', name: 'Moda masculina', short: 'Masculina', guide: 'Priorize proporções, caimento e combinações que funcionem na sua rotina.' },
  { id: 'infantil', name: 'Moda infantil', short: 'Infantil', guide: 'Escolha combinações confortáveis, adequadas à idade e à liberdade de movimento.' }
] as const;
export type SeasonId = "primavera" | "verao" | "outono" | "inverno";
export interface Season { id: SeasonId; name: string; theme: string; guide: string; prompts: readonly string[]; }
export const SEASONS: readonly Season[] = [
  { id: 'primavera', name: 'Primavera', theme: 'Cores e leveza', guide: 'Experimente cores em pequenos pontos e camadas leves para dias de temperatura variável.', prompts: ['Escolha uma cor de destaque.', 'Combine tecidos leves com uma camada removível.', 'Adapte a composição à temperatura do dia.'] },
  { id: 'verao', name: 'Verão', theme: 'Frescor e praticidade', guide: 'Busque tecidos respiráveis e combinações que funcionem no calor sem perder o conforto.', prompts: ['Priorize ventilação e movimento.', 'Observe o caimento em dias quentes.', 'Considere proteção do sol ao ar livre.'] },
  { id: 'outono', name: 'Outono', theme: 'Texturas e sobreposições', guide: 'Experimente contrastes de textura e camadas para o clima de transição.', prompts: ['Comece por uma base versátil.', 'Acrescente uma textura ou cor complementar.', 'Escolha uma camada fácil de retirar.'] },
  { id: 'inverno', name: 'Inverno', theme: 'Camadas e conforto', guide: 'Equilibre conforto térmico e proporção com camadas que podem ser ajustadas ao ambiente.', prompts: ['Comece por uma camada confortável.', 'Ajuste o volume das sobreposições.', 'Escolha peças exteriores de acordo com o clima.'] }
] as const;
export type CollectionId = typeof COLLECTIONS[number]['id'];
export interface Look { id: string; image: string; title: string; number: number; idea: string; collection: typeof COLLECTIONS[number]; season: typeof SEASONS[number]; }
// Mantém os 116 identificadores e links originais; o novo arquivo usa 36 conceitos visuais
// como moodboards para 116 ideias de combinação, não 116 fotografias distintas.
const COUNTS: Record<string, number> = {
 'feminino/primavera':10,'feminino/verao':10,'feminino/outono':10,'feminino/inverno':9,
 'masculino/primavera':9,'masculino/verao':9,'masculino/outono':9,'masculino/inverno':10,
 'infantil/primavera':10,'infantil/verao':10,'infantil/outono':10,'infantil/inverno':10
};
const PAIRS: Record<SeasonId, readonly string[]> = {
 primavera:['Rosa e creme','Lavanda e branco','Sálvia e areia','Florais e neutros','Rosa e lavanda'],
 verao:['Cobalto e branco','Amarelo e areia','Coral e creme','Azul e linho','Amarelo e coral'],
 outono:['Terracota e creme','Caramelo e chocolate','Oliva e areia','Ferrugem e bege','Chocolate e mostarda'],
 inverno:['Marinho e carvão','Ameixa e cinza','Azul gelo e creme','Marinho e ameixa','Cinza e azul']
};
const FINISHES: Record<CollectionId, readonly string[]> = {
 feminino:['com sapatilha ou tênis discreto','com camada removível'],
 masculino:['com tênis neutro','com calçado e sobreposição coordenados'],
 infantil:['com calçado confortável','com camada leve para brincar']
};
export const LOOKS: Look[] = COLLECTIONS.flatMap(collection => SEASONS.flatMap(season =>
 Array.from({length: COUNTS[collection.id + '/' + season.id]}, (_, index) => ({
   id: collection.id + '-' + season.id + '-' + (index+1),
   image: 'campaigns/' + season.id + '-' + collection.id + '-' + (index%3+1) + '.webp',
   number: index+1, title: 'Look ' + String(index+1).padStart(2,'0'),
   idea: PAIRS[season.id][index%5] + ' ' + FINISHES[collection.id][Math.floor(index/5)], collection, season
 }))
));
export function gallery(collection: string, season: string): Look[] {
  return LOOKS.filter(look => look.collection.id === collection && look.season.id === season);
}
export function normalize(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}
export function findLooks(query = '', collection = '', season = ''): Look[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  return LOOKS.filter(look => (!collection || look.collection.id === collection) &&
    (!season || look.season.id === season) &&
    terms.every(term => normalize([look.title, look.idea, look.collection.name, look.season.name, look.season.theme].join(' ')).includes(term)));
}

