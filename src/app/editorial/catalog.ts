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
export interface Look { id: string; image: string; title: string; number: number; collection: typeof COLLECTIONS[number]; season: typeof SEASONS[number]; }
const IMAGES: Record<string, readonly string[]> = {
  'feminino/primavera': ['fp1.jpg', 'fp2.jpg', 'fp3.jpg', 'fp4.jpg', 'fp5.jpg', 'fp6.jpg', 'fp7.jpg', 'fp8.jpg', 'fp9.jpg', 'fp10.jpg'],
  'feminino/verao': ['fv1.jpg', 'fv2.jpg', 'fv3.jpg', 'fv4.jpg', 'fv5.jpg', 'fv6.jpg', 'fv7.jpg', 'fv8.jpg', 'fv9.jpg', 'fv10.jpg'],
  'feminino/outono': ['fo1.jpg', 'fo2.webp', 'fo3.jpg', 'fo4.jpg', 'fo5.jpg', 'fo6.jpg', 'fo7.jpg', 'fo8.jpg', 'fo9.jpg', 'fo10.jpg'],
  'feminino/inverno': ['fi1.jpg', 'fi2.jpg', 'fi3.jpg', 'fi4.jpg', 'fi5.jpg', 'fi6.jpg', 'fi7.jpg', 'fi8.jpg', 'fi9.jpg'],
  'masculino/primavera': ['mp1.jpg', 'mp2.jpg', 'mp3.jpg', 'mp4.webp', 'mp5.jpg', 'mp6.jpg', 'mp7.jpg', 'mp8.jpg', 'mp9.jpg'],
  'masculino/verao': ['mv1.webp', 'mv2.webp', 'mv3.jpg', 'mv4.jpg', 'mv5.jpg', 'mv6.jpg', 'mv7.jpg', 'mv8.webp', 'mv9.jpg'],
  'masculino/outono': ['mo1.jpg', 'mo2.jpg', 'mo3.jpg', 'mo4.jpg', 'mo5.jpg', 'mo6.jpg', 'mo7.jpg', 'mo8.jpg', 'mo9.jpg'],
  'masculino/inverno': ['mi1.jpg', 'mi2.webp', 'mi3.jpg', 'mi4.jpg', 'mi5.webp', 'mi6.jpg', 'mi7.jpg', 'mi8.jpg', 'mi9.jpg', 'mi10.jpg'],
  'infantil/primavera': ['p1.jpg', 'p2.jpg', 'p3.jpg', 'p4.jpg', 'p5.jpg', 'p6.jpg', 'p7.jpg', 'p8.jpg', 'p9.jpg', 'p10.jpg'],
  'infantil/verao': ['v1.jpg', 'v2.jpg', 'v3.jpg', 'v4.jpg', 'v5.jpg', 'v6.jpg', 'v7.jpg', 'v8.jpg', 'v9.jpg', 'v10.jpg'],
  'infantil/outono': ['o1.jpg', 'o2.jpg', 'o3.jpg', 'o4.jpg', '05.jpg', 'o6.jpg', 'o7.jpg', 'o8.jpg', 'o9.jpg', 'o10.jpg'],
  'infantil/inverno': ['i1.jpg', 'i2.jpg', 'i3.jpg', 'i4.jpg', 'i5.jpg', 'i6.jpg', 'i7.jpg', 'i8.jpg', 'i9.jpg', 'i10.jpg'],
};
export const LOOKS: Look[] = COLLECTIONS.flatMap(collection => SEASONS.flatMap(season =>
  (IMAGES[collection.id + '/' + season.id] || []).map((image, index) => ({
    id: collection.id + '-' + season.id + '-' + (index + 1),
    image, number: index + 1, title: 'Look ' + String(index + 1).padStart(2, '0'), collection, season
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
    terms.every(term => normalize([look.title, look.collection.name, look.season.name, look.season.theme].join(' ')).includes(term)));
}
