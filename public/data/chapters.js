PP.addChapters([
  { id: 'principii', nr: 1, title: 'Noțiuni introductive, principii, izvoare, norma penală',
    short: 'Principii și izvoare', mitrache: 'Titlul I, Cap. I și Cap. II, Secț. I (pp. 21–76)' },
  { id: 'timp', nr: 2, title: 'Aplicarea legii penale în timp',
    short: 'Legea penală în timp', mitrache: 'Titlul I, Cap. II, Secț. a II-a (pp. 77–104)' },
  { id: 'spatiu', nr: 3, title: 'Aplicarea legii penale în spațiu',
    short: 'Legea penală în spațiu', mitrache: 'Titlul I, Cap. II, Secț. a III-a (pp. 105–131)' },
  { id: 'infractiunea', nr: 4, title: 'Infracțiunea: trăsături, conținut, vinovăție',
    short: 'Infracțiunea', mitrache: 'Titlul II, Cap. I–II (pp. 135–177)' },
  { id: 'cauze', nr: 5, title: 'Cauzele justificative și cauzele de neimputabilitate',
    short: 'Cauze justificative / neimputabilitate', mitrache: 'Titlul II, Cap. III (pp. 178–221)' },
  { id: 'pedepse', nr: 6, title: 'Sancțiunile de drept penal. Pedepsele',
    short: 'Pedepsele', mitrache: 'Titlul II, Cap. IV–V (pp. 222–269)' },
  { id: 'masuri', nr: 7, title: 'Măsurile de siguranță',
    short: 'Măsurile de siguranță', mitrache: 'Titlul II, Cap. VI (pp. 270–288)' },
]);

/* Structura simulării: câte o grilă din fiecare grup, în ordinea din modelele de examen. */
PP.simSlots = [
  ['principii'],
  ['timp'],
  ['spatiu'],
  ['infractiunea'],
  ['cauze'],
  ['pedepse', 'masuri'],
];
