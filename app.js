const ISO2 = {
"Afghanistan":"AF","Albania":"AL","Algeria":"DZ","Angola":"AO","Argentina":"AR","Armenia":"AM",
"Azerbaijan":"AZ","Bahrain":"BH","Bangladesh":"BD","Belarus":"BY","Benin":"BJ","Bolivia":"BO","Brazil":"BR",
"Bulgaria":"BG","Burkina Faso":"BF","Burundi":"BI","Cambodia":"KH","Cameroon":"CM","Cape Verde":"CV",
"Central African Republic":"CF","Chad":"TD","Chile":"CL","China":"CN","Colombia":"CO",
"Comoros":"KM","Congo":"CG","Costa Rica":"CR","Cuba":"CU","Cyprus":"CY","Czechoslovakia":"CZ",
"Democratic Republic of the Congo":"CD","Djibouti":"DJ","Dominica":"DM","Dominican Republic":"DO",
"East Timor":"TL","Ecuador":"EC","Egypt":"EG","El Salvador":"SV","Equatorial Guinea":"GQ",
"Eritrea":"ER","Ethiopia":"ET","Fiji":"FJ","France":"FR","Gabon":"GA","Gambia":"GM","Georgia":"GE",
"German Democratic Republic":"DE","Germany":"DE","Ghana":"GH","Greece":"GR","Grenada":"GD","Guatemala":"GT",
"Guinea":"GN","Guinea-Bissau":"GW","Guyana":"GY","Haiti":"HT","Honduras":"HN","Hungary":"HU","India":"IN",
"Indonesia":"ID","Iran":"IR","Iraq":"IQ","Italy":"IT","Ivory Coast":"CI","Jamaica":"JM","Japan":"JP","Jordan":"JO",
"Kazakhstan":"KZ","Kenya":"KE","Kuwait":"KW","Kyrgyzstan":"KG","Laos":"LA","Lebanon":"LB",
"Lesotho":"LS","Liberia":"LR","Libya":"LY","Luxembourg":"LU","Madagascar":"MG","Malawi":"MW","Malaysia":"MY",
"Maldives":"MV","Mali":"ML","Mauritania":"MR","Mexico":"MX","Moldova":"MD","Mongolia":"MN","Montenegro":"ME","Morocco":"MA",
"Mozambique":"MZ","Myanmar":"MM","Nepal":"NP","Nicaragua":"NI","Niger":"NE","Nigeria":"NG","North Korea":"KP",
"Oman":"OM","Pakistan":"PK","Panama":"PA","Papua New Guinea":"PG","Paraguay":"PY","Peru":"PE",
"Philippines":"PH","Poland":"PL","Portugal":"PT","Qatar":"QA","Republic of Vietnam":"VN",
"Romania":"RO","Russia":"RU","Rwanda":"RW","Sao Tome and Principe":"ST","Saudi Arabia":"SA",
"Senegal":"SN","Serbia":"RS","Seychelles":"SC","Sierra Leone":"SL","Solomon Islands":"SB",
"Somalia":"SO","South Africa":"ZA","South Korea":"KR","South Sudan":"SS","Spain":"ES","Sri Lanka":"LK","St. Kitts & Nevis":"KN","Sudan":"SD",
"Suriname":"SR","Swaziland":"SZ","Syria":"SY","Tajikistan":"TJ","Tanzania":"TZ","Thailand":"TH",
"Togo":"TG","Trinidad and Tobago":"TT","Tunisia":"TN","Turkey":"TR","Turkmenistan":"TM","Uganda":"UG","Ukraine":"UA",
"United Arab Emirates":"AE","United States":"US","Uruguay":"UY","Vanuatu":"VU","Venezuela":"VE",
"Vietnam":"VN","Yemen":"YE","Yemen Arab Republic; N. Yemen":"YE","Yemen People's Republic; S. Yemen":"YE",
"Zambia":"ZM","Zimbabwe":"ZW"
};
function flagEmoji(country){
  const code = ISO2[country];
  if(!code) return '🏳️';
  return String.fromCodePoint(...[...code].map(c => 127397 + c.charCodeAt(0)));
}
function escAttr(s){ return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

// Manual [lon, lat] override for the event-count dot of countries whose real geometric centroid
// gets pulled toward a distant overseas territory (Alaska for the US, French Guiana for France),
// landing the dot somewhere awkward instead of on the mainland.
const DOT_CENTER_OVERRIDE = { 840: [-98.6, 39.5], 250: [2.5, 46.6] };
function dotCenter(d, pathFn, proj){
  const ov = DOT_CENTER_OVERRIDE[+d.id];
  return ov ? proj(ov) : pathFn.centroid(d);
}

const COUNTRY_REGIONS = {
  'Algeria':'África','Angola':'África','Benin':'África','Burkina Faso':'África',
  'Burundi':'África','Cameroon':'África','Cape Verde':'África',
  'Central African Republic':'África','Chad':'África','Comoros':'África',
  'Congo':'África','Democratic Republic of the Congo':'África','Djibouti':'África',
  'Equatorial Guinea':'África','Eritrea':'África','Ethiopia':'África','Gabon':'África',
  'Gambia':'África','Ghana':'África','Guinea':'África','Guinea-Bissau':'África',
  'Ivory Coast':'África','Kenya':'África','Lesotho':'África','Liberia':'África',
  'Libya':'África','Madagascar':'África','Malawi':'África','Mali':'África',
  'Mauritania':'África','Mauritius':'África','Morocco':'África','Mozambique':'África',
  'Niger':'África','Nigeria':'África','Rwanda':'África','Sao Tome and Principe':'África',
  'Senegal':'África','Seychelles':'África','Sierra Leone':'África','Somalia':'África',
  'South Sudan':'África','Sudan':'África','Swaziland':'África','Tanzania':'África',
  'Togo':'África','Tunisia':'África','Uganda':'África','Zambia':'África',
  'Zaire':'África','Zimbabwe':'África',
  'Argentina':'Américas','Belize':'Américas','Bolivia':'Américas','Brazil':'Américas',
  'Chile':'Américas','Colombia':'Américas','Costa Rica':'Américas','Cuba':'Américas',
  'Dominican Republic':'Américas','Ecuador':'Américas','El Salvador':'Américas',
  'Grenada':'Américas','Guatemala':'Américas','Guyana':'Américas','Haiti':'Américas',
  'Honduras':'Américas','Jamaica':'Américas','Mexico':'Américas','Nicaragua':'Américas',
  'Panama':'Américas','Paraguay':'Américas','Peru':'Américas','Suriname':'Américas',
  'Trinidad and Tobago':'Américas','United States':'Américas','Uruguay':'Américas',
  'Venezuela':'Américas',
  'Afghanistan':'Ásia e Pacífico','Bangladesh':'Ásia e Pacífico','Cambodia':'Ásia e Pacífico',
  'China':'Ásia e Pacífico','East Timor':'Ásia e Pacífico','Fiji':'Ásia e Pacífico',
  'India':'Ásia e Pacífico','Indonesia':'Ásia e Pacífico','Japan':'Ásia e Pacífico',
  'Kazakhstan':'Ásia e Pacífico','Kyrgyzstan':'Ásia e Pacífico','Laos':'Ásia e Pacífico',
  'Malaysia':'Ásia e Pacífico','Maldives':'Ásia e Pacífico','Mongolia':'Ásia e Pacífico',
  'Myanmar':'Ásia e Pacífico','Nepal':'Ásia e Pacífico','North Korea':'Ásia e Pacífico',
  'Pakistan':'Ásia e Pacífico','Papua New Guinea':'Ásia e Pacífico','Philippines':'Ásia e Pacífico',
  'Republic of Vietnam':'Ásia e Pacífico','Solomon Islands':'Ásia e Pacífico',
  'South Korea':'Ásia e Pacífico','South Vietnam':'Ásia e Pacífico','Sri Lanka':'Ásia e Pacífico',
  'Tajikistan':'Ásia e Pacífico','Thailand':'Ásia e Pacífico','Tonga':'Ásia e Pacífico',
  'Turkmenistan':'Ásia e Pacífico','Uzbekistan':'Ásia e Pacífico','Vanuatu':'Ásia e Pacífico',
  'Vietnam':'Ásia e Pacífico',
  'Albania':'Europa','Armenia':'Europa','Azerbaijan':'Europa','Belarus':'Europa',
  'Bulgaria':'Europa','Czechoslovakia':'Europa','Cyprus':'Europa','France':'Europa',
  'Georgia':'Europa','German Democratic Republic':'Europa','Germany':'Europa',
  'Greece':'Europa','Hungary':'Europa','Italy':'Europa','Moldova':'Europa',
  'Montenegro':'Europa','Poland':'Europa','Portugal':'Europa','Romania':'Europa',
  'Russia':'Europa','Serbia':'Europa','Spain':'Europa','Ukraine':'Europa',
  'Yugoslavia':'Europa',
  'Bahrain':'Oriente Médio','Egypt':'Oriente Médio','Iran':'Oriente Médio',
  'Iraq':'Oriente Médio','Jordan':'Oriente Médio','Kuwait':'Oriente Médio',
  'Lebanon':'Oriente Médio','Oman':'Oriente Médio','Qatar':'Oriente Médio',
  'Saudi Arabia':'Oriente Médio','Syria':'Oriente Médio','Turkey':'Oriente Médio',
  'United Arab Emirates':'Oriente Médio','Yemen':'Oriente Médio',
  'Yemen Arab Republic; N. Yemen':'Oriente Médio',
  "Yemen People's Republic; S. Yemen":'Oriente Médio',
};

// Copied from country_names_translation.csv — NOT loaded at runtime (fetch() of a sibling file
// fails under file://), so edit the CSV for your own records, then re-sync this table by hand.
//
// Keys are COUPS_DATA's r.country strings verbatim (also used by COUNTRY_REGIONS, ISO2/
// ISO_NUMERIC, map topology and search-selection) — for ~6 historical/renamed entities the
// dataset's key is not the CSV row's English column (e.g. the dataset uses the bare
// "Swaziland", not the CSV's "Eswatini; Swaziland"), so the key had to be swapped to the
// dataset's spelling for the lookup to resolve at all. Whenever that happens the pt/es VALUES
// are still copied in full and verbatim from the CSV row — nothing is trimmed or reordered.
// use countryName(en) wherever a country name is shown to the user.
const COUNTRY_I18N = {
  'Afghanistan': {pt:'Afeganistão', es:'Afganistán'},
  'Albania': {pt:'Albânia', es:'Albania'},
  'Algeria': {pt:'Argélia', es:'Argelia'},
  'Angola': {pt:'Angola', es:'Angola'},
  'Argentina': {pt:'Argentina', es:'Argentina'},
  'Armenia': {pt:'Armênia', es:'Armenia'},
  'Azerbaijan': {pt:'Azerbaijão', es:'Azerbaiyán'},
  'Bahrain': {pt:'Barein', es:'Baréin'},
  'Bangladesh': {pt:'Bangladesh', es:'Bangladesh'},
  'Belarus': {pt:'Belarus', es:'Bielorrusia'},
  'Benin': {pt:'Benim', es:'Benín'},
  'Bolivia': {pt:'Bolívia', es:'Bolivia'},
  'Brazil': {pt:'Brasil', es:'Brasil'},
  'Bulgaria': {pt:'Bulgária', es:'Bulgaria'},
  'Burkina Faso': {pt:'Burkina Fasso', es:'Burkina Faso'},
  'Burundi': {pt:'Burundi', es:'Burundi'},
  'Cambodia': {pt:'Camboja', es:'Camboya'},
  'Cameroon': {pt:'Camarões', es:'Camerún'},
  'Cape Verde': {pt:'Cabo Verde', es:'Cabo Verde'},
  'Central African Republic': {pt:'República Centro-Africana', es:'República Centroafricana'},
  'Chad': {pt:'Chade', es:'Chad'},
  'Chile': {pt:'Chile', es:'Chile'},
  'China': {pt:'China', es:'China'},
  'Colombia': {pt:'Colômbia', es:'Colombia'},
  'Comoros': {pt:'Comores', es:'Comores'},
  'Congo': {pt:'Congo', es:'Congo'},
  'Costa Rica': {pt:'Costa Rica', es:'Costa Rica'},
  'Cuba': {pt:'Cuba', es:'Cuba'},
  'Cyprus': {pt:'Chipre', es:'Chipre'},
  'Czechoslovakia': {pt:'Tchecoslováquia', es:'Checoslovaquia'},
  'Democratic Republic of the Congo': {pt:'República Democrática do Congo', es:'República Democrática del Congo'},
  'Djibouti': {pt:'Djibuti', es:'Djibouti; Yibuti'},
  'Dominica': {pt:'Dominica', es:'Dominica'},
  'Dominican Republic': {pt:'República Dominicana', es:'República Dominicana'},
  'East Timor': {pt:'Timor-Leste', es:'Timor Oriental'},
  'Ecuador': {pt:'Equador', es:'Ecuador'},
  'Egypt': {pt:'Egito', es:'Egipto'},
  'El Salvador': {pt:'El Salvador', es:'El Salvador'},
  'Equatorial Guinea': {pt:'Guiné Equatorial', es:'Guinea Ecuatorial'},
  'Eritrea': {pt:'Eritreia', es:'Eritrea'},
  'Ethiopia': {pt:'Etiópia', es:'Etiopía'},
  'Fiji': {pt:'Fiji', es:'Fiyi'},
  'France': {pt:'França', es:'Francia'},
  'Gabon': {pt:'Gabão', es:'Gabón'},
  'Gambia': {pt:'Gâmbia', es:'Gambia'},
  'Georgia': {pt:'Geórgia', es:'Georgia'},
  'German Democratic Republic': {pt:'Alemanha Oriental; República Democrática Alemã', es:'Alemania Oriental; República Democrática Alemana', en:'East Germany; German Democratic Republic'},
  'Germany': {pt:'Alemanha', es:'Alemania'},
  'Ghana': {pt:'Gana', es:'Ghana'},
  'Greece': {pt:'Grécia', es:'Grecia'},
  'Grenada': {pt:'Granada', es:'Granada'},
  'Guatemala': {pt:'Guatemala', es:'Guatemala'},
  'Guinea': {pt:'Guiné', es:'Guinea'},
  'Guinea-Bissau': {pt:'Guiné-Bissau', es:'Guinea-Bisáu'},
  'Guyana': {pt:'Guiana', es:'Guyana'},
  'Haiti': {pt:'Haiti', es:'Haití'},
  'Honduras': {pt:'Honduras', es:'Honduras'},
  'Hungary': {pt:'Hungria', es:'Hungría'},
  'India': {pt:'Índia', es:'India'},
  'Indonesia': {pt:'Indonésia', es:'Indonesia'},
  'Iran': {pt:'Irã', es:'Irán'},
  'Iraq': {pt:'Iraque', es:'Iraq'},
  'Italy': {pt:'Itália', es:'Italia'},
  'Ivory Coast': {pt:'Costa do Marfim', es:'Costa de Marfil'},
  'Jamaica': {pt:'Jamaica', es:'Jamaica'},
  'Japan': {pt:'Japão', es:'Japón'},
  'Jordan': {pt:'Jordânia', es:'Jordania'},
  'Kazakhstan': {pt:'Cazaquistão', es:'Kazajstán'},
  'Kenya': {pt:'Quênia', es:'Kenia'},
  'Kuwait': {pt:'Kuwait', es:'Kuwait'},
  'Kyrgyzstan': {pt:'Quirguistão', es:'Kirguistán'},
  'Laos': {pt:'Laos', es:'Laos'},
  'Lebanon': {pt:'Líbano', es:'Líbano'},
  'Lesotho': {pt:'Lesoto', es:'Lesotho'},
  'Liberia': {pt:'Libéria', es:'Liberia'},
  'Libya': {pt:'Líbia', es:'Libia'},
  'Luxembourg': {pt:'Luxemburgo', es:'Luxemburgo'},
  'Madagascar': {pt:'Madagascar', es:'Madagascar'},
  'Malawi': {pt:'Malaui', es:'Malawi'},
  'Malaysia': {pt:'Malásia', es:'Malasia'},
  'Maldives': {pt:'Maldivas', es:'Maldivas'},
  'Mali': {pt:'Mali', es:'Malí'},
  'Mauritania': {pt:'Mauritânia', es:'Mauritania'},
  'Mexico': {pt:'México', es:'México'},
  'Moldova': {pt:'Moldávia', es:'Moldavia'},
  'Mongolia': {pt:'Mongólia', es:'Mongolia'},
  'Montenegro': {pt:'Montenegro', es:'Montenegro'},
  'Morocco': {pt:'Marrocos', es:'Marruecos'},
  'Mozambique': {pt:'Moçambique', es:'Mozambique'},
  'Myanmar': {pt:'Mianmar', es:'Myanmar'},
  'Nepal': {pt:'Nepal', es:'Nepal'},
  'Nicaragua': {pt:'Nicarágua', es:'Nicaragua'},
  'Niger': {pt:'Níger', es:'Níger'},
  'Nigeria': {pt:'Nigéria', es:'Nigeria'},
  'North Korea': {pt:'Coreia do Norte', es:'Corea del Norte'},
  'Oman': {pt:'Omã', es:'Omán'},
  'Pakistan': {pt:'Paquistão', es:'Pakistán'},
  'Panama': {pt:'Panamá', es:'Panamá'},
  'Papua New Guinea': {pt:'Papua-Nova Guiné', es:'Papúa Nueva Guinea'},
  'Paraguay': {pt:'Paraguai', es:'Paraguay'},
  'Peru': {pt:'Peru', es:'Perú'},
  'Philippines': {pt:'Filipinas', es:'Filipinas'},
  'Poland': {pt:'Polônia', es:'Polonia'},
  'Portugal': {pt:'Portugal', es:'Portugal'},
  'Qatar': {pt:'Catar', es:'Qatar'},
  'Republic of Vietnam': {pt:'Vietnã do Sul; República do Vietnã', es:'Vietnam del Sur; República de Vietnam', en:'South Vietnam; Republic of Vietnam'},
  'Romania': {pt:'Romênia', es:'Rumanía'},
  'Russia': {pt:'Rússia', es:'Rusia'},
  'Rwanda': {pt:'Ruanda', es:'Ruanda'},
  'Sao Tome and Principe': {pt:'São Tomé e Príncipe', es:'Santo Tomé y Príncipe'},
  'Saudi Arabia': {pt:'Arábia Saudita', es:'Arabia Saudita'},
  'Senegal': {pt:'Senegal', es:'Senegal'},
  'Serbia': {pt:'Sérvia', es:'Serbia'},
  'Seychelles': {pt:'Seicheles', es:'Seychelles'},
  'Sierra Leone': {pt:'Serra Leoa', es:'Sierra Leona'},
  'Solomon Islands': {pt:'Ilhas Salomão', es:'Islas Salomón'},
  'Somalia': {pt:'Somália', es:'Somalia'},
  'South Africa': {pt:'África do Sul', es:'Sudáfrica'},
  'South Korea': {pt:'Coreia do Sul', es:'Corea del Sur'},
  'South Sudan': {pt:'Sudão do Sul', es:'Sudán del Sur'},
  'Spain': {pt:'Espanha', es:'España'},
  'Sri Lanka': {pt:'Sri Lanka', es:'Sri Lanka'},
  'St. Kitts & Nevis': {pt:'São Cristóvão e Névis', es:'San Cristóbal y Nieves'},
  'Sudan': {pt:'Sudão', es:'Sudán'},
  'Suriname': {pt:'Suriname', es:'Surinam'},
  'Swaziland': {pt:'Essuatíni; Suazilândia', es:'Esuatini; Suazilandia', en:'Eswatini; Swaziland'},
  'Syria': {pt:'Síria', es:'Siria'},
  'Tajikistan': {pt:'Tadjiquistão', es:'Tayikistán'},
  'Tanzania': {pt:'Tanzânia', es:'Tanzania'},
  'Thailand': {pt:'Tailândia', es:'Tailandia'},
  'Togo': {pt:'Togo', es:'Togo'},
  'Trinidad and Tobago': {pt:'Trinidad e Tobago', es:'Trinidad y Tobago'},
  'Tunisia': {pt:'Tunísia', es:'Túnez'},
  'Turkey': {pt:'Turquia', es:'Turquía'},
  'Turkmenistan': {pt:'Turcomenistão', es:'Turkmenistán'},
  'Uganda': {pt:'Uganda', es:'Uganda'},
  'Ukraine': {pt:'Ucrânia', es:'Ucrania'},
  'United Arab Emirates': {pt:'Emirados Árabes Unidos', es:'Emiratos Árabes Unidos'},
  'United States': {pt:'Estados Unidos', es:'Estados Unidos'},
  'Uruguay': {pt:'Uruguai', es:'Uruguay'},
  'Vanuatu': {pt:'Vanuatu', es:'Vanuatu'},
  'Venezuela': {pt:'Venezuela', es:'Venezuela'},
  'Vietnam': {pt:'Vietnã', es:'Vietnam'},
  'Yemen': {pt:'Iêmen', es:'Yemen'},
  'Yemen Arab Republic; N. Yemen': {pt:'Iêmen do Norte; República Árabe do Iêmen', es:'Yemen del Norte; República Árabe de Yemen', en:'North Yemen; Yemen Arab Republic (YAR)'},
  "Yemen People's Republic; S. Yemen": {pt:'Iêmen do Sul; República Popular do Iêmen', es:'Yemen del Sur; República Popular de Yemen', en:"South Yemen; Yemen People's Republic (PDRY)"},
  'Zambia': {pt:'Zâmbia', es:'Zambia'},
  'Zimbabwe': {pt:'Zimbábue', es:'Zimbabwe'},
};
// Display name for a country in the current UI language; falls back to the raw dataset key
// when there's no translation on file. A few historical/renamed entities also carry an `en`
// override (e.g. Swaziland -> "Eswatini; Swaziland") since the dataset key alone is a plain
// single name, not the fuller English label the CSV documents.
function countryName(en){
  const tr = COUNTRY_I18N[en];
  return (tr && tr[currentLang]) || en;
}
// COUNTRY_REGIONS values are the Portuguese region names, used internally as lookup keys
// (MAP_REGIONS, region <select> option values, filter matching) — this only maps them to a
// translated display string via the region <select>'s existing i18n keys.
const REGION_KEY_TO_I18N = {
  'África':'regionAfrica', 'Américas':'regionAmericas', 'Ásia e Pacífico':'regionAsiaPacific',
  'Europa':'regionEurope', 'Oriente Médio':'regionMiddleEast',
};
function regionName(region){
  const key = REGION_KEY_TO_I18N[region];
  return key ? t(key) : (region === 'Outros' ? t('regionOther') : region);
}
const LOCALE_BY_LANG = {pt:'pt-BR', en:'en-US', es:'es-ES'};
// Number formatting (thousands/decimal separators) per the current UI language, instead of
// always rendering the Portuguese "1.439" grouping regardless of language.
function localeNum(n){ return n.toLocaleString(LOCALE_BY_LANG[currentLang] || 'pt-BR'); }
// Free-text search matches a country typed in either its English key or its current-language
// display name, so switching languages doesn't strand an already-typed query.
// Strips diacritics (á, ã, ç, í…) so a query typed without accents — very common on
// non-PT/ES keyboards, and just fast typing — still matches an accented display name.
function stripDiacritics(s){ return s.normalize('NFD').replace(/[̀-ͯ]/g, ''); }
function countryMatchesQuery(country, q){
  const qn = stripDiacritics(q);
  if(stripDiacritics(country.toLowerCase()).includes(qn)) return true;
  const translated = countryName(country).toLowerCase();
  return stripDiacritics(translated).includes(qn);
}

const SOURCE_LABELS = {
  'CAM': 'CAM (Holger, Koehler & Schutz)',
  'Cline': 'Cline (Peyton et al.)',
  'CSP': 'CSP (Marshall & Marshall)',
  'Colpus': 'Colpus (Chin, Carter & Wright)',
  'Global': 'Global (Powell & Thyne)',
  'Regime': 'Regime (Bjørnskov & Rode)',
};
// ---- i18n: UI chrome only (buttons, labels, tabs, tooltips, onboarding). Long-form content —
// academic definitions/citations in the Bases tab, footer methodology, and event data —
// intentionally stays in Portuguese, since those are data/citations, not UI text. Country names
// ARE translated (see COUNTRY_I18N above) since users search/scan them constantly.
const I18N = {
  pt: {
    introSub: "Explore a biblioteca de golpes de Estado e descubra quais são consensuais ou disputados nas principais bases de dados.",
    statEvents: "eventos", statCountries: "países", statBases: "bases de dados", statPeriod: "período",
    introHint: "Acessar",
    welcomeTitle: "Como saber se um evento foi ou não um golpe de Estado?",
    welcomeText: "Compilamos diversas bases de dados para esclarecer quais eventos podem ser classificados como golpes de Estado, com maior ou menor grau de certeza. Disponibilizamos uma biblioteca, com estatísticas e ferramentas de pesquisa. As fontes originais, seus critérios e sites também podem ser consultadas.",
    continueBtn: "Continuar", skipIntroBtn: "Pular introdução",
    symbolsTitle: "Símbolos", eventTypeTitle: "Tipo de evento",
    successLbl: "Sucesso", successDesc: "Golpe bem-sucedido.",
    attemptLbl: "Tentativa", attemptDesc: "Golpe frustrado.",
    conspiracyLbl: "Conspiração", conspiracyDesc: "Golpe não executado (alegado ou planejado).",
    countConspLbl: "Contar conspirações", countConspDesc: "Esse botão mostra conspirações. Poucas bases as listam, por isso a consistência média é mais fiel com apenas sucesso e tentativa.",
    consistencyDegreeTitle: "Nível de consistência",
    consensusLbl: "Consenso (100%)", consensusDesc: "Todas as bases registram o evento.",
    highLbl: "Elevado (≥67%)", highDesc: "A maioria das bases registra o evento.",
    midLbl: "Moderado (≥33%)", midDesc: "Algumas das bases registram o evento.",
    lowLbl: "Disputado (<33%)", lowDesc: "Quase nenhuma base registra o evento.",
    startExploringBtn: "Começar a explorar", skipBtn: "Pular",
    readingTitle: "Como ler cada linha",
    readingBarsTitle: "As seis caixas ao lado do evento",
    readingBarsFullLbl: "Uma caixa por base de dados",
    readingBarsFullDesc: "A base registra o evento quando sua caixa está preenchida. A porcentagem mostra a consistência de registro entre as bases. Uma barra com todas as caixas preenchidas tem 100% de consistência.",
    readingBarsEmptyLbl: "Vazia: a base não reconhece",
    readingBarsEmptyDesc: "A base não registrou o evento. Isso significa discordância entre as fontes, e reduz a porcentagem da consistência.",
    readingBarsDottedLbl: "Sem caixa: fora da cobertura",
    readingBarsDottedDesc: "Bases que não cobrem a data do evento não o registram, logo, não contam como discordância nem no cálculo da consistência.",
    readingSealTitle: "O selo de evidência",
    readingSealCap: "1 base cobre · ela reconhece",
    readingSealLbl: "Quando faltam bases, aparece um selo",
    readingSealDesc: "Mostra quantas bases cobrem a data do evento. Sem selo significa que todas as seis o cobrem (é o caso de 90% dos eventos). Com selo, leia a porcentagem com reserva: 100% sobre uma única base não é o mesmo que 100% sobre seis. Com uma base só, aliás, não existe quem discorde, e o número é 100% por definição.",
    readingAvgTitle: "A consistência padronizada",
    readingAvgDesc: "Eventos cobertos por menos bases tendem a ter sua porcentagem inflada. Para evitar que isso se reflita nos cálculos agregados, apenas nas médias, o lugar de cada base ausente é preenchido com o comportamento médio do acervo, e o evento é recontado sobre as seis.",
    readingAvgDemoRaw: "crua · 2 de 6 cobrem",
    readingAvgDemoFill: "os 4 lugares vazios recebem a média do acervo (56%)",
    readingAvgDemoStd: "padronizada · 6 de 6",
    readingAvgEx1: "Evento com 2 bases, ambas reconhecem → cru 100%",
    readingAvgEx2: "4 lugares vazios preenchidos com a média do acervo (56%) → padronizada 71%",
    readingAvgWhere: "A consistência padronizada vale apenas para médias: a geral, décadas, países, regiões, mapa e comparações. A porcentagem de cada evento na lista e o arquivo exportado seguem sendo a razão literal.",
    stampLabel: "CLASSIFICAÇÃO · 6 FONTES",
    headerSub: "Consistência entre bases de dados sobre golpes de Estado",
    tabListTitle: "Lista de todos os golpes catalogados, com filtros por período, região, tipo e nível de consistência.", tabList: "Lista",
    tabMapTitle: "Mapa mundial com países coloridos pelo grau médio de consistência e círculos proporcionais à quantidade de eventos.", tabMap: "Mapa",
    tabStatsTitle: "Visão geral estatística: distribuição por tipo, nível de consistência, décadas e países.", tabStats: "Estatísticas",
    tabBasesTitle: "Definições operacionais e referências completas das 6 bases de dados.", tabBases: "Bases",
    conspBtnTitle: "Quando ativo, bases que registram o evento apenas como conspiração passam a contar no cálculo da consistência.", conspBtnLbl: "Contar conspirações",
    covBtnTitle: "Quando ativo, todas as 6 bases contam no denominador, mesmo as que não cobrem a data do evento — a leitura mais rígida, que reduz a consistência média.", covBtnLbl: "Ignorar cobertura",
    searchPlaceholder: "Buscar país ou ano…", clearSearchAria: "Limpar busca",
    optAllRegions: "Todas as regiões", regionAfrica: "África", regionAmericas: "Américas", regionAsiaPacific: "Ásia e Pacífico", regionEurope: "Europa", regionMiddleEast: "Oriente Médio",
    optAllLevels: "Todos os níveis", levelConsensus: "Consenso (100%)", levelHigh: "Elevado (≥67%)", levelMid: "Moderado (≥33%)", levelLow: "Disputado (<33%)",
    optAllTypes: "Todos os tipos", typeSuccess: "Sucesso", typeAttempt: "Tentativa", typeConspiracy: "Conspiração",
    optAllBases: "Todas as bases", basesWrapTitle: "Mostrar apenas eventos reconhecidos por uma base de dados específica.",
    resetBtnTitle: "Limpar todos os filtros.", resetBtnLbl: "Limpar",
    periodLbl: "Período:", compareBtnLbl: "Comparar",
    sortLbl: "Ordenar por", sortPctDesc: "Maior consistência primeiro", sortPctAsc: "Mais disputado primeiro", sortYearDesc: "Ano (recente → antigo)", sortYearAsc: "Ano (antigo → recente)", sortCountryAsc: "País (A–Z)", sortCountryDesc: "País (Z–A)",
    mapModeFull: "Consistência + Eventos", mapModeConsensus: "Consistência", mapModeCount: "Eventos", mapModeType: "Tipo",
    enlargeMapsBtn: "Ampliar mapas", reduceMapsBtn: "Reduzir mapas",
    mapRegionBtnsTitle: "Selecionar todos os países da região em bloco, como se fosse um único país.",
    hintScrollZoom: "Scroll para zoom", hintDragMove: "Arraste para mover", hintClickDetails: "Clique para detalhes",
    scopeChipTitle: "Aplicar apenas ao período {sc}.", nSelected: "{n} selecionados",
    showAllBtnLbl: "Mostrar tudo", showMoreN: "Mostrar mais {n}", showingCount: "Exibindo {shown} de {total} itens",
    statsNoResults: "Nenhum resultado",
    noResultsFilter: "Nenhum golpe encontrado para este filtro.",
    noResultsGeneric: "Nenhum golpe encontrado.",
    kpiEventsCatalogued: "Eventos",
    kpiEventsCataloguedTip: "Total de eventos relacionados com golpes de Estados registrados em ao menos uma das 6 bases de dados no conjunto filtrado. O mesmo episódio pode constar em múltiplas bases. Quando isso ocorre, o nível de consistência do evento é maior.",
    kpiDisaggregated: "datas distintas",
    kpiDisaggregatedTip: "Datas específicas distintas no conjunto filtrado — um evento pode ter várias (Bangladesh 1975: 6, 7 e 8/11). Datas repetidas entre bases contam uma vez; datas só com mês ou ano são absorvidas por uma data mais precisa do período.",
    kpiCountriesTerr: "Países / territórios",
    kpiCountriesTerrTip: "Número de países ou territórios distintos com ao menos um evento relacionado com golpes de Estado registrado no conjunto filtrado.",
    kpiPeriodCovered: "Período coberto",
    kpiPeriodCoveredTip: "Intervalo entre o evento mais antigo e o mais recente no conjunto filtrado. Use o slider de período para restringir o intervalo. Use o botão comparar para visualizar dois períodos distintos lado a lado.",
    kpiAvgConsistency: "Consistência padronizada",
    kpiAvgConsistencyTip: "Proporção média das bases que registraram o mesmo evento, entre as que cobrem a data dele. Cada base tem um período de cobertura próprio: quem não alcança a data não conta como discordância. 100% significa que todas as bases capazes de registrar o evento o registraram. A CONSISTÊNCIA PADRONIZADA É UMA MÉDIA AJUSTADA: quando uma base não cobre a data, seu lugar é preenchido com o comportamento médio do acervo e o evento é recalculado sobre as 6 bases — assim 1 de 1 não pesa o mesmo que 6 de 6. Eventos com as 6 bases cobrindo não mudam nada. O ajuste vale só para médias — média por década, país, região, mapa, cores da linha do tempo e tabelas de comparação. O percentual de cada evento na lista, o selo e o export continuam sendo a razão literal, sem ajuste.",
    evidenceTitle: "Base de evidência",
    evFull: "Cobertura completa", evFullTip: "As 6 bases cobrem esta data. A consistência se apoia na evidência máxima disponível.",
    evStrong: "Cobertura ampla", evStrongTip: "{n} das 6 bases cobrem esta data. A consistência se apoia em boa parte da evidência.",
    evPartial: "Cobertura parcial", evPartialTip: "Apenas {n} das 6 bases cobrem esta data. Um percentual alto aqui se apoia em pouca evidência e não equivale ao mesmo percentual sob cobertura completa.",
    evSingle: "Base única", evSingleTip: "Apenas 1 base cobre esta data. Sem outra base para discordar, o percentual é 100% por definição e não mede consenso algum.",
    kpiConsistencyDegreeTip: "Quantas bases registraram o mesmo evento como relacionado a um golpe, em relação às que cobrem a data dele. Quanto mais bases concordam, maior a certeza na literatura sobre o evento.",
    bkLevelFullTitle: "Consenso: todas as bases que cobrem a data registram o evento (100%).",
    bkLevelHighTitle: "Elevado: ao menos dois terços das bases que cobrem a data registram o evento (≥67%).",
    bkLevelMidTitle: "Moderado: ao menos um terço das bases que cobrem a data registra o evento (≥33%).",
    bkLevelLowTitle: "Disputado: menos de um terço das bases que cobrem a data registra o evento (<33%).",
    bkLevelFull: "consenso", bkLevelHigh: "elevado", bkLevelMid: "moderado", bkLevelLow: "disputado",
    kpiEventTypeTip: "Sucesso: golpe bem-sucedido. Tentativa: golpe frustrado. Conspiração: golpe não executado (alegado ou planejado). As bases adotam critérios distintos, consulte a aba \"Bases\".",
    bkTypeSuccessTitle: "Golpe bem-sucedido: o governo foi deposto e/ou os golpistas se mantiveram no poder por algum tempo (depende da base).",
    bkTypeAttemptTitle: "Tentativa fracassada: o golpe foi iniciado, mas não consumado.",
    bkTypeConspiracyTitle: "Conspiração: episódio alegado ou planejado, não executado.",
    bkTypeSuccess: "sucesso", bkTypeAttempt: "tentativa", bkTypeConspiracy: "conspiração",
    consistencyWord: "consistência", typeWord: "tipo",
    mapTipClickDetails: "clique para detalhes",
    mccConsistencyTitle: "CONSISTÊNCIA", mccTypeTitle: "TIPO",
    mccSources6: "6 fontes:", mccSources45: "4–5 fontes:", mccSources23: "2–3 fontes:", mccSources1: "1 fonte:",
    mccConspirAbbrev: "Conspir.",
    mccRemoveRegion: "Remover região", mccRemove: "Remover",
    eventSingular: "evento",
    regionOther: "Outros",
    kpiEventsPerYear: "eventos / ano",
    kpiSuccessRateWord: "taxa de sucesso",
    kpiPeakDecade: "década mais ativa",
    kpiQuietYears: "anos sem golpe",
    statsDistributionByType: "Distribuição por tipo",
    statsByDecade: "Por década",
    statsTop10Countries: "Top 10 países",
    statsByRegionType: "Por região — composição por tipo",
    statsByRegionRateConsistency: "Por região — taxa de sucesso e consistência",
    chipCount: "Contagem", chipRate: "Ritmo (eventos/ano)", chipSuccessRate: "Taxa de sucesso",
    decadeLegendRate: "eventos por ano da década",
    decadeLegendSuccess: "% de golpes bem-sucedidos na década",
    decadeLegendConsensus: "consistência padronizada na década (eventos com poucas bases pesam menos)",
    countryLegendSuccess: "% de golpes bem-sucedidos no país",
    countryLegendConsensus: "consistência padronizada no país (eventos com poucas bases pesam menos)",
    lvlLabelConsensus6: "100% — consenso", lvlLabelHigh45: "≥67% — elevado", lvlLabelMid23: "≥33% — moderado", lvlLabelLow1: "<33% — disputado",
    cmpLvlLabelConsensus6: "100% — consenso", cmpLvlLabelHigh45: "≥67% — alto", cmpLvlLabelMid23: "≥33% — moderado", cmpLvlLabelLow1: "<33% — disputado",
    cmpSecOverview: "Visão geral", cmpSecByRegion: "Por região", cmpSecTopCountries: "Top países (A+B)",
    cmpRowTotalEvents: "Total de eventos", cmpRowEventsPerYear: "Eventos por ano", cmpRowCountriesAffected: "Países afetados",
    cmpTblIndicator: "Indicador",
    cmpStable: "estável",
    mapLegendEventsRelative: "EVENTOS (relativo ao máximo)",
    mapLegendNoData: "sem dados",
    mapLegendDominantType: "TIPO PREDOMINANTE",
    mapLegendAvgConsistency: "CONSISTÊNCIA PADRONIZADA",
    mapLegendEventsCircle: "EVENTOS (círculo)",
    basesDefinitionsTitle: "Definições", basesReferencesTitle: "Bases de dados",
    basesLblAtores: "Atores", basesLblAcao: "Ação", basesLblAlvo: "Alvo", basesLblSucesso: "Sucesso", basesLblTipos: "Tipos", basesLblPeriodo: "Período",
    spanYear: "ano", spanYears: "anos", spanMonth: "mês", spanMonths: "meses", spanAnd: "e",
    basesExpandBtn: "Expandir ▾", basesCollapseBtn: "Recolher ▴", basesFonte: "Fonte: ",
    footMethodologyTtl: "Metodologia",
    footMethodologyP1: "Cada base foi filtrada para reter eventos de golpe, tentativa de golpe e, quando a base distingue, conspirações/planos alegados. Eventos da mesma base, país e data dentro de uma janela de 20 dias foram agrupados como a mesma ocorrência, exceto quando caem em anos civis diferentes — nesse caso permanecem separados. Regime (Bjørnskov & Rode) registra até três golpes por país-ano (ano + mês, sem dia exato); seu registro é associado a qualquer ocorrência datada do mesmo país-ano(-mês), e quando não há mês informado, casa com qualquer ocorrência do mesmo ano — uma limitação conhecida do desenho desse dado, não um erro de pareamento. Países-código seguem o padrão Correlates of War (COW); CSP e Regime foram pareados por nome de país. Percentual = nº de bases que reconhecem a ocorrência / 6.",
    footEventTypeTtl: "Tipo de evento",
    footEventTypeP1: "Apenas Cline e CSP distinguem conspirações das demais bases; CAM, Colpus, Global e Regime classificam somente sucesso/tentativa. O tipo mostrado em cada ocorrência é o predominante entre as fontes que a reconhecem (empate decidido a favor da classificação mais \"forte\": sucesso > tentativa > conspiração); o card de cada fonte mostra a classificação que ela própria atribuiu.",
    footExternalSourcesTtl: "Fontes externas",
    footExternalSourcesP1: "Quando o evento está documentado no Source Document oficial do Cline Center (v2.2.2), mostramos os links de Wikipédia e as manchetes de jornal que a própria equipe da Cline citou como evidência ao codificar aquele evento. O Codebook da CAM (v3.0) também documenta links diretos de notícias para os golpes que adicionou após 2017; quando esse link existe, buscamos uma pré-visualização (imagem/vídeo e descrição) da própria página de origem. Quando nenhuma dessas fontes está disponível, a página faz uma busca ao vivo na API da Wikipédia como alternativa.",
    footAuthorTtl: "Autor",
    footContactLabel: "dúvidas e sugestões",
    exportBtnTitle: "Exportar dados filtrados (CSV ou XLS).",
    exportBtnLbl: "Exportar",
    exportCountry: "País", exportYear: "Ano", exportMonth: "Mês", exportDay: "Dia",
    exportConsistencyPct: "Consistência (%)", exportNSources: "Nº de bases", exportNCovered: "Bases com cobertura",
    timelineCaption: "Eventos por ano · cor = consistência média",
    timelineHint: "clique nas barras para focar anos · clique de novo para tirar",
    srcRecognizes: "reconhece",
    srcConspiracyNotCounted: "conspiração — não contabilizada",
    srcDoesNotRecognize: "não reconhece",
    srcOutOfCoverage: "fora da cobertura",
    listHeadCountryYear: "País · Ano",
    listHeadBases: "Bases (6)",
    extLoadingSources: "Carregando fontes…",
    extLoadingWiki: "Buscando na Wikipédia…",
    newsLinkLabel: "Buscar notícias sobre este golpe",
    wikiMatchOk: "país e ano confirmados no artigo",
    wikiMatchPartial: "ano confirmado, país não encontrado no texto — confira",
    wikiUnverifiedText: "Resultado mais próximo encontrado, mas não foi possível confirmar o país nem o ano de {year} no texto do artigo — pode não ser o evento certo.",
    wikiSearchTitle: "Buscar na Wikipédia.",
    wikiSearchDesc: "Nenhum artigo específico foi identificado automaticamente — clique para pesquisar.",
    journalisticSource: "Fonte jornalística",
    journalisticSourceCAM: "Fonte jornalística (CAM)",
    otherSourcesNote: "Também documentado de forma cruzada pelo Cline Center em: {sources}.",
    noCitationsDocumented: "Sem citações documentadas para este evento.",
    confirmedSourceBadge: "Fonte confirmada",
    openOriginalSource: "Abrir fonte original.",
    extSourcesLabel: "Fontes",
  },
  en: {
    introSub: "Explore the library of coups d'état and discover which are widely recognized or disputed across the major datasets.",
    statEvents: "events", statCountries: "countries", statBases: "datasets", statPeriod: "period",
    introHint: "Access",
    welcomeTitle: "How do you know if an event was or wasn't a coup d'état?",
    welcomeText: "We compiled several datasets to clarify which events can be classified as coups d'état, with a greater or lesser degree of certainty. We provide a library, with statistics and research tools. The original sources, their criteria, and websites can also be consulted.",
    continueBtn: "Continue", skipIntroBtn: "Skip introduction",
    symbolsTitle: "Symbols", eventTypeTitle: "Event type",
    successLbl: "Success", successDesc: "Successful coup.",
    attemptLbl: "Attempt", attemptDesc: "Failed coup.",
    conspiracyLbl: "Conspiracy", conspiracyDesc: "Coup not carried out (alleged or planned).",
    countConspLbl: "Count conspiracies", countConspDesc: "This button shows conspiracies. Few datasets list them, so the average consistency is more accurate with just success and attempt.",
    consistencyDegreeTitle: "Consistency level",
    consensusLbl: "Consensus (100%)", consensusDesc: "Every dataset records the event.",
    highLbl: "High (≥67%)", highDesc: "Most datasets record the event.",
    midLbl: "Moderate (≥33%)", midDesc: "Some datasets record the event.",
    lowLbl: "Disputed (<33%)", lowDesc: "Almost no dataset records the event.",
    startExploringBtn: "Start exploring", skipBtn: "Skip",
    readingTitle: "How to read a row",
    readingBarsTitle: "The six boxes beside each event",
    readingBarsFullLbl: "One box per dataset",
    readingBarsFullDesc: "A dataset records the event when its box is filled. The percentage shows how consistently the datasets record it. A bar with every box filled has 100% consistency.",
    readingBarsEmptyLbl: "Empty: the dataset does not recognise it",
    readingBarsEmptyDesc: "The dataset did not record the event. That means disagreement between the sources, and it lowers the consistency percentage.",
    readingBarsDottedLbl: "No box: outside the coverage window",
    readingBarsDottedDesc: "Datasets that do not cover the event's date do not record it, so they count neither as disagreement nor in the consistency calculation.",
    readingSealTitle: "The evidence seal",
    readingSealCap: "1 dataset covers · it recognises",
    readingSealLbl: "A seal appears when datasets are missing",
    readingSealDesc: "It shows how many datasets cover the event's date. No seal means all six do (the case for 90% of events). With a seal, read the percentage with care: 100% on a single dataset is not the same as 100% on six. With only one, in fact, nothing can disagree, and the figure is 100% by definition.",
    readingAvgTitle: "Standardized consistency",
    readingAvgDesc: "Events covered by fewer datasets tend to carry an inflated percentage. To keep that from reaching the aggregate calculations, in means only, each absent dataset's slot is filled with the corpus-wide behaviour and the event is scored out of six again.",
    readingAvgDemoRaw: "raw · 2 of 6 cover it",
    readingAvgDemoFill: "the 4 empty slots take the corpus rate (56%)",
    readingAvgDemoStd: "standardized · 6 of 6",
    readingAvgEx1: "Event with 2 datasets, both recognise it → raw 100%",
    readingAvgEx2: "4 empty slots filled with the corpus rate (56%) → standardized 71%",
    readingAvgWhere: "Standardized consistency applies to means only: the overall figure, decades, countries, regions, the map and comparisons. Each event's percentage in the list and the exported file remain the literal ratio.",
    stampLabel: "CLASSIFICATION · 6 SOURCES",
    headerSub: "Consistency between datasets on coups d'état",
    tabListTitle: "List of all catalogued coups, with filters by period, region, type and consistency level.", tabList: "List",
    tabMapTitle: "World map with countries colored by average consistency and circles proportional to the number of events.", tabMap: "Map",
    tabStatsTitle: "Statistical overview: distribution by type, consistency level, decades and countries.", tabStats: "Statistics",
    tabBasesTitle: "Operational definitions and full references of the 6 datasets.", tabBases: "Datasets",
    conspBtnTitle: "When active, datasets that record the event only as a conspiracy start counting toward the consistency calculation.", conspBtnLbl: "Count conspiracies",
    covBtnTitle: "When active, all 6 datasets count toward the denominator, including those that do not cover the event's date — the stricter reading, which lowers average consistency.", covBtnLbl: "Ignore coverage",
    searchPlaceholder: "Search country or year…", clearSearchAria: "Clear search",
    optAllRegions: "All regions", regionAfrica: "Africa", regionAmericas: "Americas", regionAsiaPacific: "Asia & Pacific", regionEurope: "Europe", regionMiddleEast: "Middle East",
    optAllLevels: "All levels", levelConsensus: "Consensus (100%)", levelHigh: "High (≥67%)", levelMid: "Moderate (≥33%)", levelLow: "Disputed (<33%)",
    optAllTypes: "All types", typeSuccess: "Success", typeAttempt: "Attempt", typeConspiracy: "Conspiracy",
    optAllBases: "All datasets", basesWrapTitle: "Show only events recognized by a specific dataset.",
    resetBtnTitle: "Clear all filters.", resetBtnLbl: "Clear",
    periodLbl: "Period:", compareBtnLbl: "Compare",
    sortLbl: "Sort by", sortPctDesc: "Highest consistency first", sortPctAsc: "Most disputed first", sortYearDesc: "Year (newest → oldest)", sortYearAsc: "Year (oldest → newest)", sortCountryAsc: "Country (A–Z)", sortCountryDesc: "Country (Z–A)",
    mapModeFull: "Consistency + Events", mapModeConsensus: "Consistency", mapModeCount: "Events", mapModeType: "Type",
    enlargeMapsBtn: "Enlarge maps", reduceMapsBtn: "Shrink maps",
    mapRegionBtnsTitle: "Select every country in the region as a block, as if it were a single country.",
    hintScrollZoom: "Scroll to zoom", hintDragMove: "Drag to pan", hintClickDetails: "Click for details",
    scopeChipTitle: "Apply only to period {sc}.", nSelected: "{n} selected",
    showAllBtnLbl: "Show all", showMoreN: "Show {n} more", showingCount: "Showing {shown} of {total} items",
    statsNoResults: "No results",
    noResultsFilter: "No coups found for this filter.",
    noResultsGeneric: "No coups found.",
    kpiEventsCatalogued: "Events",
    kpiEventsCataloguedTip: "Total events related to coups d'état recorded in at least one of the 6 datasets in the filtered set. The same episode can appear in multiple datasets. When that happens, the event's consistency level is higher.",
    kpiDisaggregated: "distinct dates",
    kpiDisaggregatedTip: "Distinct specific dates in the filtered set — one event may have several (Bangladesh 1975: 6, 7 and 8 Nov). Dates repeated across datasets count once; month- or year-only dates are absorbed by a more precise date in the period.",
    kpiCountriesTerr: "Countries / territories",
    kpiCountriesTerrTip: "Number of distinct countries or territories with at least one coup d'état-related event recorded in the filtered set.",
    kpiPeriodCovered: "Period covered",
    kpiPeriodCoveredTip: "Interval between the earliest and most recent event in the filtered set. Use the period slider to narrow the range. Use the Compare button to view two distinct periods side by side.",
    kpiAvgConsistency: "Standardized consistency",
    kpiAvgConsistencyTip: "Average proportion of the datasets that recorded the same event, among those covering its date. Each dataset has its own coverage window: one that doesn't reach the date isn't counted as disagreement. 100% means every dataset able to record the event did so. STANDARDIZED CONSISTENCY IS AN ADJUSTED MEAN: where a dataset does not cover the date, its slot is filled with the corpus-wide rate and the event is scored out of all 6 — so 1 of 1 does not weigh the same as 6 of 6. Events covered by all 6 datasets are left untouched. The adjustment applies to means only — by decade, country, region, the map, the timeline colours and the compare tables. Each event's own percentage in the list, the seal and the export stay the literal ratio, unadjusted.",
    evidenceTitle: "Evidence base",
    evFull: "Full coverage", evFullTip: "All 6 datasets cover this date. The consistency figure rests on the fullest evidence available.",
    evStrong: "Broad coverage", evStrongTip: "{n} of the 6 datasets cover this date. The consistency figure rests on most of the evidence.",
    evPartial: "Partial coverage", evPartialTip: "Only {n} of the 6 datasets cover this date. A high percentage here rests on thin evidence and does not mean the same as that percentage under full coverage.",
    evSingle: "Single dataset", evSingleTip: "Only 1 dataset covers this date. With no other dataset able to disagree, the percentage is 100% by definition and measures no agreement at all.",
    kpiConsistencyDegreeTip: "How many datasets recorded the same event as coup-related, relative to those covering its date. The more datasets agree, the greater the certainty in the literature about the event.",
    bkLevelFullTitle: "Consensus: every dataset covering the date records the event (100%).",
    bkLevelHighTitle: "High: at least two thirds of the datasets covering the date record the event (≥67%).",
    bkLevelMidTitle: "Moderate: at least one third of the datasets covering the date record the event (≥33%).",
    bkLevelLowTitle: "Disputed: fewer than one third of the datasets covering the date record the event (<33%).",
    bkLevelFull: "consensus", bkLevelHigh: "high", bkLevelMid: "moderate", bkLevelLow: "disputed",
    kpiEventTypeTip: "Success: the coup succeeded. Attempt: the coup failed. Conspiracy: the coup was not carried out (alleged or planned). Datasets use different criteria — see the \"Datasets\" tab.",
    bkTypeSuccessTitle: "Successful coup: the government was deposed and/or the plotters held power for some time (varies by dataset).",
    bkTypeAttemptTitle: "Failed attempt: the coup was launched but not completed.",
    bkTypeConspiracyTitle: "Conspiracy: an alleged or planned episode, not carried out.",
    bkTypeSuccess: "success", bkTypeAttempt: "attempt", bkTypeConspiracy: "conspiracy",
    consistencyWord: "consistency", typeWord: "type",
    mapTipClickDetails: "click for details",
    mccConsistencyTitle: "CONSISTENCY", mccTypeTitle: "TYPE",
    mccSources6: "6 sources:", mccSources45: "4–5 sources:", mccSources23: "2–3 sources:", mccSources1: "1 source:",
    mccConspirAbbrev: "Consp.",
    mccRemoveRegion: "Remove region", mccRemove: "Remove",
    eventSingular: "event",
    regionOther: "Other",
    kpiEventsPerYear: "events / year",
    kpiSuccessRateWord: "success rate",
    kpiPeakDecade: "busiest decade",
    kpiQuietYears: "years without a coup",
    statsDistributionByType: "Distribution by type",
    statsByDecade: "By decade",
    statsTop10Countries: "Top 10 countries",
    statsByRegionType: "By region — type breakdown",
    statsByRegionRateConsistency: "By region — success rate and consistency",
    chipCount: "Count", chipRate: "Rate (events/year)", chipSuccessRate: "Success rate",
    decadeLegendRate: "events per year in the decade",
    decadeLegendSuccess: "% of successful coups in the decade",
    decadeLegendConsensus: "standardized consistency for the decade (events with few datasets weigh less)",
    countryLegendSuccess: "% of successful coups in the country",
    countryLegendConsensus: "standardized consistency for the country (events with few datasets weigh less)",
    lvlLabelConsensus6: "100% — consensus", lvlLabelHigh45: "≥67% — high", lvlLabelMid23: "≥33% — moderate", lvlLabelLow1: "<33% — disputed",
    cmpLvlLabelConsensus6: "100% — consensus", cmpLvlLabelHigh45: "≥67% — high", cmpLvlLabelMid23: "≥33% — moderate", cmpLvlLabelLow1: "<33% — disputed",
    cmpSecOverview: "Overview", cmpSecByRegion: "By region", cmpSecTopCountries: "Top countries (A+B)",
    cmpRowTotalEvents: "Total events", cmpRowEventsPerYear: "Events per year", cmpRowCountriesAffected: "Countries affected",
    cmpTblIndicator: "Indicator",
    cmpStable: "stable",
    mapLegendEventsRelative: "EVENTS (relative to maximum)",
    mapLegendNoData: "no data",
    mapLegendDominantType: "DOMINANT TYPE",
    mapLegendAvgConsistency: "STANDARDIZED CONSISTENCY",
    mapLegendEventsCircle: "EVENTS (circle)",
    basesDefinitionsTitle: "Definitions", basesReferencesTitle: "Datasets",
    basesLblAtores: "Actors", basesLblAcao: "Action", basesLblAlvo: "Target", basesLblSucesso: "Success", basesLblTipos: "Types", basesLblPeriodo: "Period",
    spanYear: "year", spanYears: "years", spanMonth: "month", spanMonths: "months", spanAnd: "and",
    basesExpandBtn: "Expand ▾", basesCollapseBtn: "Collapse ▴", basesFonte: "Source: ",
    footMethodologyTtl: "Methodology",
    footMethodologyP1: "Each dataset was filtered to keep coup, coup-attempt and, where the dataset distinguishes it, alleged conspiracy/plot events. Events from the same dataset, country and date within a 20-day window were grouped as the same occurrence, except when they fall in different calendar years — in that case they are kept separate. Regime (Bjørnskov & Rode) records up to three coups per country-year (year + month, no exact day); its record is matched to any occurrence dated to the same country-year(-month), and when no month is given, it matches any occurrence in the same year — a known limitation of that data's design, not a matching error. Country codes follow the Correlates of War (COW) standard; CSP and Regime were matched by country name. Percentage = number of datasets that recognize the occurrence / 6.",
    footEventTypeTtl: "Event type",
    footEventTypeP1: "Only Cline and CSP distinguish conspiracies from the other event types; CAM, Colpus, Global and Regime classify only success/attempt. The type shown for each occurrence is the predominant one among the sources that recognize it (ties are decided in favor of the \"strongest\" classification: success > attempt > conspiracy); each source's own card shows the classification it assigned itself.",
    footExternalSourcesTtl: "External sources",
    footExternalSourcesP1: "When the event is documented in the Cline Center's official Source Document (v2.2.2), we show the Wikipedia links and news headlines that the Cline team itself cited as evidence when coding that event. The CAM Codebook (v3.0) also documents direct news links for coups it added after 2017; when that link exists, we fetch a preview (image/video and description) of the source page itself. When none of these sources are available, the page runs a live Wikipedia API search as a fallback.",
    footAuthorTtl: "Author",
    footContactLabel: "questions and suggestions",
    exportBtnTitle: "Export filtered data (CSV or XLS).",
    exportBtnLbl: "Export",
    exportCountry: "Country", exportYear: "Year", exportMonth: "Month", exportDay: "Day",
    exportConsistencyPct: "Consistency (%)", exportNSources: "No. of datasets", exportNCovered: "Datasets covering",
    timelineCaption: "Events per year · color = average consistency",
    timelineHint: "click bars to focus years · click again to remove",
    srcRecognizes: "recognizes",
    srcConspiracyNotCounted: "conspiracy — not counted",
    srcDoesNotRecognize: "does not recognize",
    srcOutOfCoverage: "outside coverage",
    listHeadCountryYear: "Country · Year",
    listHeadBases: "Datasets (6)",
    extLoadingSources: "Loading sources…",
    extLoadingWiki: "Searching Wikipedia…",
    newsLinkLabel: "Search news about this coup",
    wikiMatchOk: "country and year confirmed in the article",
    wikiMatchPartial: "year confirmed, country not found in the text — please verify",
    wikiUnverifiedText: "Closest result found, but neither the country nor the year {year} could be confirmed in the article text — this may not be the right event.",
    wikiSearchTitle: "Search Wikipedia.",
    wikiSearchDesc: "No specific article was automatically identified — click to search.",
    journalisticSource: "News source",
    journalisticSourceCAM: "News source (CAM)",
    otherSourcesNote: "Also cross-documented by the Cline Center in: {sources}.",
    noCitationsDocumented: "No documented citations for this event.",
    confirmedSourceBadge: "Confirmed source",
    openOriginalSource: "Open original source.",
    extSourcesLabel: "Sources",
  },
  es: {
    introSub: "Explore la biblioteca de golpes de Estado y descubra cuáles son ampliamente reconocidos o disputados en las principales bases de datos.",
    statEvents: "eventos", statCountries: "países", statBases: "bases de datos", statPeriod: "período",
    introHint: "Acceder",
    welcomeTitle: "¿Cómo saber si un evento fue o no un golpe de Estado?",
    welcomeText: "Recopilamos varias bases de datos para aclarar qué eventos pueden clasificarse como golpes de Estado, con mayor o menor grado de certeza. Ofrecemos una biblioteca, con estadísticas y herramientas de investigación. También se pueden consultar las fuentes originales, sus criterios y sitios web.",
    continueBtn: "Continuar", skipIntroBtn: "Saltar introducción",
    symbolsTitle: "Símbolos", eventTypeTitle: "Tipo de evento",
    successLbl: "Éxito", successDesc: "Golpe exitoso.",
    attemptLbl: "Intento", attemptDesc: "Golpe frustrado.",
    conspiracyLbl: "Conspiración", conspiracyDesc: "Golpe no ejecutado (alegado o planeado).",
    countConspLbl: "Contar conspiraciones", countConspDesc: "Este botón muestra conspiraciones. Pocas bases las incluyen, por lo que la consistencia promedio es más fiel solo con éxito e intento.",
    consistencyDegreeTitle: "Nivel de consistencia",
    consensusLbl: "Consenso (100%)", consensusDesc: "Todas las bases registran el evento.",
    highLbl: "Alto (≥67%)", highDesc: "La mayoría de las bases registran el evento.",
    midLbl: "Moderado (≥33%)", midDesc: "Algunas de las bases registran el evento.",
    lowLbl: "Disputado (<33%)", lowDesc: "Casi ninguna bas registra el evento.",
    startExploringBtn: "Empezar a explorar", skipBtn: "Saltar",
    readingTitle: "Cómo leer cada fila",
    readingBarsTitle: "Las seis casillas junto al evento",
    readingBarsFullLbl: "Una casilla por base de datos",
    readingBarsFullDesc: "La base registra el evento cuando su casilla está rellena. El porcentaje muestra la consistencia de registro entre las bases. Una barra con todas las casillas rellenas tiene un 100% de consistencia.",
    readingBarsEmptyLbl: "Vacía: la base no lo reconoce",
    readingBarsEmptyDesc: "La base no registró el evento. Eso significa desacuerdo entre las fuentes, y reduce el porcentaje de la consistencia.",
    readingBarsDottedLbl: "Sin casilla: fuera de la cobertura",
    readingBarsDottedDesc: "Las bases que no cubren la fecha del evento no lo registran, así que no cuentan como desacuerdo ni en el cálculo de la consistencia.",
    readingSealTitle: "El sello de evidencia",
    readingSealCap: "1 base cubre · la reconoce",
    readingSealLbl: "Cuando faltan bases, aparece un sello",
    readingSealDesc: "Muestra cuántas bases cubren la fecha del evento. Sin sello significa que las seis la cubren (es el caso del 90% de los eventos). Con sello, lea el porcentaje con reserva: 100% sobre una sola base no es lo mismo que 100% sobre seis. Con una sola, además, no hay quien discrepe, y el número es 100% por definición.",
    readingAvgTitle: "La consistencia estandarizada",
    readingAvgDesc: "Los eventos cubiertos por menos bases tienden a tener su porcentaje inflado. Para evitar que eso se refleje en los cálculos agregados, solo en las medias, el lugar de cada base ausente se rellena con el comportamiento medio del acervo y el evento se recalcula sobre las seis.",
    readingAvgDemoRaw: "cruda · 2 de 6 cubren",
    readingAvgDemoFill: "los 4 lugares vacíos reciben la media del acervo (56%)",
    readingAvgDemoStd: "estandarizada · 6 de 6",
    readingAvgEx1: "Evento con 2 bases, ambas lo reconocen → crudo 100%",
    readingAvgEx2: "4 lugares vacíos rellenados con la media del acervo (56%) → estandarizada 71%",
    readingAvgWhere: "La consistencia estandarizada vale solo para medias: la general, décadas, países, regiones, el mapa y las comparaciones. El porcentaje de cada evento en la lista y el archivo exportado siguen siendo la razón literal.",
    stampLabel: "CLASIFICACIÓN · 6 FUENTES",
    headerSub: "Consistencia entre bases de datos sobre golpes de Estado",
    tabListTitle: "Lista de todos los golpes catalogados, con filtros por período, región, tipo y nivel de consistencia.", tabList: "Lista",
    tabMapTitle: "Mapa mundial con países coloreados según el grado medio de consistencia y círculos proporcionales a la cantidad de eventos.", tabMap: "Mapa",
    tabStatsTitle: "Panorama estadístico: distribución por tipo, nivel de consistencia, décadas y países.", tabStats: "Estadísticas",
    tabBasesTitle: "Definiciones operacionales y referencias completas de las 6 bases de datos.", tabBases: "Bases",
    conspBtnTitle: "Cuando está activo, las bases que registran el evento solo como conspiración pasan a contar en el cálculo de consistencia.", conspBtnLbl: "Contar conspiraciones",
    covBtnTitle: "Cuando está activo, las 6 bases cuentan en el denominador, incluso las que no cubren la fecha del evento — la lectura más estricta, que reduce la consistencia media.", covBtnLbl: "Ignorar cobertura",
    searchPlaceholder: "Buscar país o año…", clearSearchAria: "Borrar búsqueda",
    optAllRegions: "Todas las regiones", regionAfrica: "África", regionAmericas: "Américas", regionAsiaPacific: "Asia y Pacífico", regionEurope: "Europa", regionMiddleEast: "Oriente Medio",
    optAllLevels: "Todos los niveles", levelConsensus: "Consenso (100%)", levelHigh: "Alto (≥67%)", levelMid: "Moderado (≥33%)", levelLow: "Disputado (<33%)",
    optAllTypes: "Todos los tipos", typeSuccess: "Éxito", typeAttempt: "Intento", typeConspiracy: "Conspiración",
    optAllBases: "Todas las bases", basesWrapTitle: "Mostrar solo eventos reconocidos por una base de datos específica.",
    resetBtnTitle: "Borrar todos los filtros.", resetBtnLbl: "Borrar",
    periodLbl: "Período:", compareBtnLbl: "Comparar",
    sortLbl: "Ordenar por", sortPctDesc: "Mayor consistencia primero", sortPctAsc: "Más disputado primero", sortYearDesc: "Año (reciente → antiguo)", sortYearAsc: "Año (antiguo → reciente)", sortCountryAsc: "País (A–Z)", sortCountryDesc: "País (Z–A)",
    mapModeFull: "Consistencia + Eventos", mapModeConsensus: "Consistencia", mapModeCount: "Eventos", mapModeType: "Tipo",
    enlargeMapsBtn: "Ampliar mapas", reduceMapsBtn: "Reducir mapas",
    mapRegionBtnsTitle: "Seleccionar todos los países de la región en bloque, como si fuera un solo país.",
    hintScrollZoom: "Desplazar para zoom", hintDragMove: "Arrastrar para mover", hintClickDetails: "Clic para detalles",
    scopeChipTitle: "Aplicar solo al período {sc}.", nSelected: "{n} seleccionados",
    showAllBtnLbl: "Mostrar todo", showMoreN: "Mostrar {n} más", showingCount: "Mostrando {shown} de {total} elementos",
    statsNoResults: "Sin resultados",
    noResultsFilter: "No se encontraron golpes para este filtro.",
    noResultsGeneric: "No se encontraron golpes.",
    kpiEventsCatalogued: "Eventos",
    kpiEventsCataloguedTip: "Total de eventos relacionados con golpes de Estado registrados en al menos una de las 6 bases de datos en el conjunto filtrado. El mismo episodio puede figurar en varias bases. Cuando esto ocurre, el nivel de consistencia del evento es mayor.",
    kpiDisaggregated: "fechas distintas",
    kpiDisaggregatedTip: "Fechas específicas distintas en el conjunto filtrado — un evento puede tener varias (Bangladesh 1975: 6, 7 y 8/11). Las fechas repetidas entre bases cuentan una vez; las fechas solo con mes o año se absorben por una fecha más precisa del período.",
    kpiCountriesTerr: "Países / territorios",
    kpiCountriesTerrTip: "Número de países o territorios distintos con al menos un evento relacionado con golpes de Estado registrado en el conjunto filtrado.",
    kpiPeriodCovered: "Período cubierto",
    kpiPeriodCoveredTip: "Intervalo entre el evento más antiguo y el más reciente en el conjunto filtrado. Use el control deslizante de período para acotar el intervalo. Use el botón Comparar para ver dos períodos distintos lado a lado.",
    kpiAvgConsistency: "Consistencia estandarizada",
    kpiAvgConsistencyTip: "Proporción media de las bases que registraron el mismo evento, entre las que cubren su fecha. Cada base tiene su propio período de cobertura: la que no alcanza la fecha no cuenta como desacuerdo. 100% significa que todas las bases capaces de registrar el evento lo registraron. LA CONSISTENCIA ESTANDARIZADA ES UNA MEDIA AJUSTADA: cuando una base no cubre la fecha, su lugar se rellena con el comportamiento medio del acervo y el evento se recalcula sobre las 6 bases — así 1 de 1 no pesa lo mismo que 6 de 6. Los eventos cubiertos por las 6 bases no cambian. El ajuste vale solo para medias — por década, país, región, el mapa, los colores de la línea de tiempo y las tablas de comparación. El porcentaje de cada evento en la lista, el sello y la exportación siguen siendo la razón literal, sin ajuste.",
    evidenceTitle: "Base de evidencia",
    evFull: "Cobertura completa", evFullTip: "Las 6 bases cubren esta fecha. La consistencia se apoya en la evidencia máxima disponible.",
    evStrong: "Cobertura amplia", evStrongTip: "{n} de las 6 bases cubren esta fecha. La consistencia se apoya en buena parte de la evidencia.",
    evPartial: "Cobertura parcial", evPartialTip: "Solo {n} de las 6 bases cubren esta fecha. Un porcentaje alto aquí se apoya en poca evidencia y no equivale al mismo porcentaje con cobertura completa.",
    evSingle: "Base única", evSingleTip: "Solo 1 base cubre esta fecha. Sin otra base que pueda discrepar, el porcentaje es 100% por definición y no mide consenso alguno.",
    kpiConsistencyDegreeTip: "Cuántas bases registraron el mismo evento como relacionado con un golpe, en relación con las que cubren su fecha. Cuantas más bases coincidan, mayor es la certeza en la literatura sobre el evento.",
    bkLevelFullTitle: "Consenso: todas las bases que cubren la fecha registran el evento (100%).",
    bkLevelHighTitle: "Alto: al menos dos tercios de las bases que cubren la fecha registran el evento (≥67%).",
    bkLevelMidTitle: "Moderado: al menos un tercio de las bases que cubren la fecha registra el evento (≥33%).",
    bkLevelLowTitle: "Disputado: menos de un tercio de las bases que cubren la fecha registra el evento (<33%).",
    bkLevelFull: "consenso", bkLevelHigh: "elevado", bkLevelMid: "moderado", bkLevelLow: "disputado",
    kpiEventTypeTip: "Éxito: el golpe tuvo éxito. Intento: el golpe fracasó. Conspiración: el golpe no se ejecutó (alegado o planeado). Las bases usan criterios distintos, consulte la pestaña \"Bases\".",
    bkTypeSuccessTitle: "Golpe exitoso: el gobierno fue depuesto y/o los golpistas se mantuvieron en el poder por algún tiempo (depende de la base).",
    bkTypeAttemptTitle: "Intento fallido: el golpe se inició, pero no se consumó.",
    bkTypeConspiracyTitle: "Conspiración: episodio alegado o planeado, no ejecutado.",
    bkTypeSuccess: "éxito", bkTypeAttempt: "intento", bkTypeConspiracy: "conspiración",
    consistencyWord: "consistencia", typeWord: "tipo",
    mapTipClickDetails: "clic para detalles",
    mccConsistencyTitle: "CONSISTENCIA", mccTypeTitle: "TIPO",
    mccSources6: "6 fuentes:", mccSources45: "4–5 fuentes:", mccSources23: "2–3 fuentes:", mccSources1: "1 fuente:",
    mccConspirAbbrev: "Conspir.",
    mccRemoveRegion: "Eliminar región", mccRemove: "Eliminar",
    eventSingular: "evento",
    regionOther: "Otros",
    kpiEventsPerYear: "eventos / año",
    kpiSuccessRateWord: "tasa de éxito",
    kpiPeakDecade: "década más activa",
    kpiQuietYears: "años sin golpe",
    statsDistributionByType: "Distribución por tipo",
    statsByDecade: "Por década",
    statsTop10Countries: "Top 10 países",
    statsByRegionType: "Por región — composición por tipo",
    statsByRegionRateConsistency: "Por región — tasa de éxito y consistencia",
    chipCount: "Recuento", chipRate: "Ritmo (eventos/año)", chipSuccessRate: "Tasa de éxito",
    decadeLegendRate: "eventos por año en la década",
    decadeLegendSuccess: "% de golpes exitosos en la década",
    decadeLegendConsensus: "consistencia estandarizada en la década (los eventos con pocas bases pesan menos)",
    countryLegendSuccess: "% de golpes exitosos en el país",
    countryLegendConsensus: "consistencia estandarizada en el país (los eventos con pocas bases pesan menos)",
    lvlLabelConsensus6: "100% — consenso", lvlLabelHigh45: "≥67% — elevado", lvlLabelMid23: "≥33% — moderado", lvlLabelLow1: "<33% — disputado",
    cmpLvlLabelConsensus6: "100% — consenso", cmpLvlLabelHigh45: "≥67% — alto", cmpLvlLabelMid23: "≥33% — moderado", cmpLvlLabelLow1: "<33% — disputado",
    cmpSecOverview: "Visión general", cmpSecByRegion: "Por región", cmpSecTopCountries: "Top países (A+B)",
    cmpRowTotalEvents: "Total de eventos", cmpRowEventsPerYear: "Eventos por año", cmpRowCountriesAffected: "Países afectados",
    cmpTblIndicator: "Indicador",
    cmpStable: "estable",
    mapLegendEventsRelative: "EVENTOS (relativo al máximo)",
    mapLegendNoData: "sin datos",
    mapLegendDominantType: "TIPO PREDOMINANTE",
    mapLegendAvgConsistency: "CONSISTENCIA ESTANDARIZADA",
    mapLegendEventsCircle: "EVENTOS (círculo)",
    basesDefinitionsTitle: "Definiciones", basesReferencesTitle: "Bases de datos",
    basesLblAtores: "Actores", basesLblAcao: "Acción", basesLblAlvo: "Objetivo", basesLblSucesso: "Éxito", basesLblTipos: "Tipos", basesLblPeriodo: "Período",
    spanYear: "año", spanYears: "años", spanMonth: "mes", spanMonths: "meses", spanAnd: "y",
    basesExpandBtn: "Expandir ▾", basesCollapseBtn: "Contraer ▴", basesFonte: "Fuente: ",
    footMethodologyTtl: "Metodología",
    footMethodologyP1: "Cada base fue filtrada para conservar eventos de golpe, intento de golpe y, cuando la base lo distingue, conspiraciones/planes alegados. Los eventos de la misma base, país y fecha dentro de una ventana de 20 días se agruparon como la misma ocurrencia, excepto cuando caen en años civiles diferentes — en ese caso se mantienen separados. Regime (Bjørnskov & Rode) registra hasta tres golpes por país-año (año + mes, sin día exacto); su registro se asocia a cualquier ocurrencia fechada en el mismo país-año(-mes), y cuando no hay mes informado, coincide con cualquier ocurrencia del mismo año — una limitación conocida del diseño de ese dato, no un error de emparejamiento. Los códigos de país siguen el estándar Correlates of War (COW); CSP y Regime se emparejaron por nombre de país. Porcentaje = n.º de bases que reconocen la ocurrencia / 6.",
    footEventTypeTtl: "Tipo de evento",
    footEventTypeP1: "Solo Cline y CSP distinguen conspiraciones de los demás eventos; CAM, Colpus, Global y Regime clasifican solamente éxito/intento. El tipo mostrado en cada ocurrencia es el predominante entre las fuentes que la reconocen (empate decidido a favor de la clasificación más \"fuerte\": éxito > intento > conspiración); la tarjeta de cada fuente muestra la clasificación que ella misma asignó.",
    footExternalSourcesTtl: "Fuentes externas",
    footExternalSourcesP1: "Cuando el evento está documentado en el Source Document oficial del Cline Center (v2.2.2), mostramos los enlaces de Wikipedia y los titulares de prensa que el propio equipo de Cline citó como evidencia al codificar ese evento. El Codebook de CAM (v3.0) también documenta enlaces directos de noticias para los golpes que agregó después de 2017; cuando ese enlace existe, buscamos una vista previa (imagen/video y descripción) de la propia página de origen. Cuando ninguna de estas fuentes está disponible, la página realiza una búsqueda en vivo en la API de Wikipedia como alternativa.",
    footAuthorTtl: "Autor",
    footContactLabel: "preguntas y sugerencias",
    exportBtnTitle: "Exportar datos filtrados (CSV o XLS).",
    exportBtnLbl: "Exportar",
    exportCountry: "País", exportYear: "Año", exportMonth: "Mes", exportDay: "Día",
    exportConsistencyPct: "Consistencia (%)", exportNSources: "N.º de bases", exportNCovered: "Bases con cobertura",
    timelineCaption: "Eventos por año · color = consistencia media",
    timelineHint: "haga clic en las barras para enfocar años · de nuevo para quitar",
    srcRecognizes: "reconoce",
    srcConspiracyNotCounted: "conspiración — no contabilizada",
    srcDoesNotRecognize: "no reconoce",
    srcOutOfCoverage: "fuera de la cobertura",
    listHeadCountryYear: "País · Año",
    listHeadBases: "Bases (6)",
    extLoadingSources: "Cargando fuentes…",
    extLoadingWiki: "Buscando en Wikipedia…",
    newsLinkLabel: "Buscar noticias sobre este golpe",
    wikiMatchOk: "país y año confirmados en el artículo",
    wikiMatchPartial: "año confirmado, país no encontrado en el texto — verifique",
    wikiUnverifiedText: "Se encontró el resultado más cercano, pero no fue posible confirmar el país ni el año {year} en el texto del artículo — puede que no sea el evento correcto.",
    wikiSearchTitle: "Buscar en Wikipedia.",
    wikiSearchDesc: "No se identificó automáticamente ningún artículo específico — haga clic para buscar.",
    journalisticSource: "Fuente periodística",
    journalisticSourceCAM: "Fuente periodística (CAM)",
    otherSourcesNote: "También documentado de forma cruzada por el Cline Center en: {sources}.",
    noCitationsDocumented: "Sin citas documentadas para este evento.",
    confirmedSourceBadge: "Fuente confirmada",
    openOriginalSource: "Abrir fuente original.",
    extSourcesLabel: "Fuentes",
  },
};
let currentLang = 'pt';
try { currentLang = localStorage.getItem('lang') || 'pt'; } catch(e){}
function t(key){
  const L = I18N[currentLang] || I18N.pt;
  return L[key] !== undefined ? L[key] : (I18N.pt[key] !== undefined ? I18N.pt[key] : key);
}
Object.assign(I18N.pt, {shellGuideBtn:"Guia", shellGuideTitle:"Guia de leitura: símbolos, níveis de consistência e como ler cada linha", shellCloseBtn:"✕ Fechar"});
Object.assign(I18N.en, {shellGuideBtn:"Guide", shellGuideTitle:"Reading guide: symbols, consistency levels and how to read each row", shellCloseBtn:"✕ Close"});
Object.assign(I18N.es, {shellGuideBtn:"Guía", shellGuideTitle:"Guía de lectura: símbolos, niveles de consistencia y cómo leer cada fila", shellCloseBtn:"✕ Cerrar"});
Object.assign(I18N.pt, {mapEnlargeTitle:"Ampliar mapa", mapShrinkTitle:"Reduzir mapa", mapZoomIn:"Aproximar", mapZoomOut:"Afastar"});
Object.assign(I18N.en, {mapEnlargeTitle:"Enlarge map", mapShrinkTitle:"Shrink map", mapZoomIn:"Zoom in", mapZoomOut:"Zoom out"});
Object.assign(I18N.es, {mapEnlargeTitle:"Ampliar mapa", mapShrinkTitle:"Reducir mapa", mapZoomIn:"Acercar", mapZoomOut:"Alejar"});
window.toggleMapEnlarge = function(){
  const on = document.body.classList.toggle('map-enlarged');
  const b = document.querySelector('[data-act="toggleMapEnlarge"]');
  if(b){ b.setAttribute('data-i18n-title', on ? 'mapShrinkTitle' : 'mapEnlargeTitle'); b.title = t(on ? 'mapShrinkTitle' : 'mapEnlargeTitle');
    b.innerHTML = on ? '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"></path></svg>' : '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"></path></svg>'; }
};
window.addEventListener('keydown', e => { if(e.key === 'Escape' && document.body.classList.contains('map-enlarged')) window.toggleMapEnlarge(); });
function applyI18n(){
  document.documentElement.lang = currentLang === 'pt' ? 'pt-BR' : currentLang;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  document.querySelectorAll('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
  document.querySelectorAll('[data-i18n-aria-label]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAriaLabel)); });
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === currentLang));

  TYPE_LABELS.success = t('typeSuccess');
  TYPE_LABELS.attempt = t('typeAttempt');
  TYPE_LABELS.conspiracy = t('typeConspiracy');

  // this button's text is fully owned by toggleCmpEnlarge() (it toggles between two states), so a
  // static data-i18n span would get wiped the first time it's clicked — refresh it here instead
  const enlargeBtn = document.getElementById('cmpEnlargeBtn');
  if(enlargeBtn) enlargeBtn.textContent = '⛶ ' + (typeof cmpEnlarged !== 'undefined' && cmpEnlarged ? t('reduceMapsBtn') : t('enlargeMapsBtn'));

  if(typeof syncCustomSelects === 'function') syncCustomSelects();
  if(typeof render === 'function') render();
  if(typeof compareMode !== 'undefined' && compareMode && typeof renderCompare === 'function') renderCompare();
  if(typeof currentView !== 'undefined'){
    if(currentView === 'map' && typeof renderMap === 'function'){
      renderMap(); // also refreshes #mapLegend itself
      // renderMap() doesn't redraw the already-open country card on its own — refresh it too
      // so its country name / labels pick up the new language while a selection is active.
      if(renderMap._sel && renderMap._sel.size && typeof showMapSelection === 'function') showMapSelection();
    }
    if(currentView === 'stats' && typeof renderStatsView === 'function') renderStatsView();
    if(currentView === 'bases' && typeof renderBasesView === 'function') renderBasesView();
  }
}
function setLang(lang){
  currentLang = lang;
  try { localStorage.setItem('lang', lang); } catch(e){}
  applyI18n();
}

const TYPE_LABELS = {success: 'Sucesso', attempt: 'Tentativa', conspiracy: 'Conspiração'};
const TYPE_COLORS = {success: '#3D7691', attempt: '#C1701C', conspiracy: '#5B5142'};
const COLORS = {1:'#8C2F1E', 2:'#B5604C', 3:'#B5604C', 4:'#9C7C2C', 5:'#9C7C2C', 6:'#3F5C3A'};
const LEVEL_COLORS = {low:'#8C2F1E', mid:'#B5604C', high:'#9C7C2C', full:'#3F5C3A'};

// ---- temporal coverage of each database ----
// The six bases do not span the same years, so a base that never covered an event's date is not
// evidence of disagreement — it simply could not have recorded it. Consistency is therefore
// measured against the bases that *could* have seen the event, not against a fixed 6.
// Bounds are inclusive and month-granular: an end of 2022-01 covers all of January 2022.
const DB_COVERAGE = {
  'CAM':    {from:[1950, 1],  to:[2022, 1]},
  'Cline':  {from:[1945, 1],  to:[2026, 1]},
  'CSP':    {from:[1946, 1],  to:[2021, 11]},
  'Colpus': {from:[1946, 1],  to:[2022, 11]},
  'Global': {from:[1950, 1],  to:[2025, 12]},
  'Regime': {from:[1949, 8],  to:[2024, 12]},
};
// Events dated to the year only can't be placed inside a boundary year, so they count as covered
// whenever the year itself touches the window — the lenient reading, which never drops a base that
// might legitimately have recorded the event.
function sourceCovers(name, year, month){
  const c = DB_COVERAGE[name];
  if(!c) return true;
  if(!month) return year >= c.from[0] && year <= c.to[0];
  const ym = year * 12 + month;
  return ym >= c.from[0] * 12 + c.from[1] && ym <= c.to[0] * 12 + c.to[1];
}
// Consistency levels come from the ratio, not from a raw count, so they stay meaningful when the
// denominator shrinks. Integer arithmetic keeps the thresholds exact: with all 6 bases covering,
// the buckets reproduce the original 6 / 4–5 / 2–3 / 1 split precisely.
function levelOf(r){
  const n = r.n_sources, d = r.n_covered || 6;
  if(n >= d) return 'full';
  if(n * 3 >= d * 2) return 'high';
  if(n * 3 >= d) return 'mid';
  return 'low';
}
function levelColor(r){ return LEVEL_COLORS[levelOf(r)] || '#8C2F1E'; }

// ---- evidence tiers ----
// How much evidence a consistency figure rests on, graded by how many bases could have seen the
// event at all. Consistency is a ratio, so 2 of 2 agreeing reads as the same 100% as 6 of 6 while
// standing on a third of the evidence — and 1 of 1 is 100% by definition, since a lone base cannot
// be contradicted, which makes that percentage carry no information about agreement whatsoever.
//
// Deliberately a separate axis from levelOf(): "how many bases could have seen it" and "how many
// agreed" are different questions, and folding them into a single score would bury the very
// ambiguity this is meant to surface. Report the two together, never merged.
//
// Thresholds follow the actual distribution — 90.8% of events are covered by all six, so `full`
// is the norm and anything below it is the exception worth flagging.
const EVIDENCE_TIERS = [
  {id:'full',    min:6, lbl:'evFull',    tip:'evFullTip',    color:'#3F5C3A'},
  {id:'strong',  min:4, lbl:'evStrong',  tip:'evStrongTip',  color:'#9C7C2C'},
  {id:'partial', min:2, lbl:'evPartial', tip:'evPartialTip', color:'#B5604C'},
  {id:'single',  min:1, lbl:'evSingle',  tip:'evSingleTip',  color:'#8C2F1E'},
];
function evidenceTier(r){
  const covered = r.n_covered || 0;
  // the last tier is the floor: anything at or below one covering base is the weakest reading
  return EVIDENCE_TIERS.find(t => covered >= t.min) || EVIDENCE_TIERS[EVIDENCE_TIERS.length - 1];
}
function evidenceOf(r){ return evidenceTier(r).id; }

// ---- coverage imputation, for AGGREGATES ONLY ----
// A ratio over few bases is unstable: 1 of 1 is 100% by construction, 2 of 2 nearly so. Averaging
// those raw alongside 6-of-6 events inflates any aggregate spanning a thinly covered stretch —
// measurably so: the 1940s and 2020s, the only decades without full coverage, were also the only
// two that outranked every fully covered decade in the raw mean.
//
// The correction fills the base slots that could not look with the corpus-wide agreement rate, then
// scores the event out of the full panel of six. In other words: "what would this event's figure be
// if all six bases had existed, assuming the absent ones behaved like the average base?"
//
// The strength is set by what is missing, not by a free parameter — which is the point. An event
// with all six covering has nothing to impute and is left exactly as it is (6/6 stays 100%), so a
// country like Cameroon with a single fully covered event still reads 100%, and a fully covered
// decade's mean does not move by a single decimal. Only thin events shift, and in proportion:
//   6/6 = 100% -> 100%      3/3 = 100% -> 78%      1/1 = 100% -> 63%      1/3 = 33% -> 45%
// Note the last one rises: a low ratio on thin evidence is uncertain in both directions.
//
// USED ONLY IN AGGREGATES — decade/region/country means, the map, the timeline colours, the average
// KPI and the compare tables. Never at event level: the row percentage, the seal, the consistency
// bands and the export all stay the literal n_sources/n_covered, so every figure a reader can trace
// back to the sources remains exactly what the sources say.
const FULL_PANEL = 6;
let _shrinkPrior = 0.5;   // corpus agreement rate; recomputed per dataset in getDataset()
function computeShrinkPrior(rows){
  let hits = 0, slots = 0;
  rows.forEach(r => { hits += r.n_sources; slots += r.n_covered; });
  return slots ? hits / slots : 0.5;
}
function adjustedPercent(r){
  const covered = Math.min(r.n_covered || FULL_PANEL, FULL_PANEL);
  const missing = FULL_PANEL - covered;
  return (r.n_sources + missing * _shrinkPrior) / FULL_PANEL * 100;
}
function evidenceColor(r){ return evidenceTier(r).color; }
function evidenceLabel(r){ return t(evidenceTier(r).lbl); }
// the caveat in words, with the count filled in — e.g. "Apenas 3 das 6 bases cobrem esta data…"
function evidenceNote(r){ return t(evidenceTier(r).tip).replace('{n}', r.n_covered || 0); }
// Marks a row whose percentage rests on partial coverage. Full-coverage events get an empty spacer
// instead of a seal, so the percentages stay in one column and the mark stands out by its rarity.
function evidenceSealHTML(r){
  if(evidenceOf(r) === 'full') return '<span class="ev-seal-pad"></span>';
  return `<span class="ev-seal" style="color:${evidenceColor(r)}" title="${evidenceLabel(r)} — ${evidenceNote(r)}">${r.n_covered}/6</span>`;
}
// Rewrites percent/n_covered on the raw dataset once, at load, so every view (list, map, stats,
// compare, export) reads the same coverage-aware figures. A base that actually recorded the event
// is treated as covering it even if it falls outside the declared window — real data outranks the
// published range, and this can only ever raise the denominator, never drop a recorded base.
(function applyCoverage(){
  COUPS_DATA.forEach(r => {
    let covered = 0;
    r.sources.forEach(s => {
      s.covered = s.present || sourceCovers(s.source, r.year, r.month);
      if(s.covered) covered++;
    });
    r.n_covered = covered || 6;
    r.n_sources = r.sources.filter(s => s.present).length;
    r.percent = r.n_sources / r.n_covered * 100;
  });
})();
const list = document.getElementById('list');
const search = document.getElementById('search');
const sortSel = document.getElementById('sortSel');
const filterSel = document.getElementById('filterSel');
const typeSel = document.getElementById('typeSel');
const regionSel = document.getElementById('regionSel');
const basesSel = document.getElementById('basesSel');
// ---- multi-select state for the toolbar filters ----
// Each filter is a Map<value, scope>, scope in {'both','A','B'} — lets a single
// dropdown (e.g. região) hold "África" scoped to period A and "Europa" scoped to B at once.
const multiSel = { regionSel:new Map(), filterSel:new Map(), typeSel:new Map(), basesSel:new Map() };
function selVals(id){ return multiSel[id] ? [...multiSel[id].keys()] : []; }
function selValsForSide(id, side){
  if(!multiSel[id]) return [];
  const out = [];
  multiSel[id].forEach((scope, val) => { if(scope === 'both' || scope === side) out.push(val); });
  return out;
}
function selActive(id){ return (multiSel[id] && multiSel[id].size > 0); }
// The option values stay '6'/'4-5'/'2-3'/'1' for backwards compatibility with the markup; they now
// denote consistency bands rather than raw counts of bases.
const LEVEL_FILTER = {'6':'full', '4-5':'high', '2-3':'mid', '1':'low'};
function levelMatch(r, vals){
  if(!vals.length) return true;
  const lv = levelOf(r);
  return vals.some(f => LEVEL_FILTER[f] === lv);
}
function regionMatch(r, vals){ return !vals.length || vals.includes(COUNTRY_REGIONS[r.country]); }
function typeMatch(r, vals){ return !vals.length || vals.includes(r.event_type); }
function basesMatch(r, vals){ return !vals.length || r.sources.some(s => vals.includes(s.source) && s.present && (includeConspiracies || s.etype !== 'conspiracy')); }
function passesMultiFilters(r){
  return levelMatch(r, selVals('filterSel'))
    && typeMatch(r, selVals('typeSel'))
    && regionMatch(r, selVals('regionSel'))
    && basesMatch(r, selVals('basesSel'));
}
// ---- compare mode: each selected filter value applies to period A, B, or both, per its own scope ----
function passesFiltersForSide(r, side){
  return levelMatch(r, selValsForSide('filterSel', side))
    && typeMatch(r, selValsForSide('typeSel', side))
    && regionMatch(r, selValsForSide('regionSel', side))
    && basesMatch(r, selValsForSide('basesSel', side));
}
function optionLabel(id, val){
  const sel = document.getElementById(id);
  const opt = sel && Array.from(sel.options).find(o => o.value === val);
  return opt ? opt.text : val;
}
function renderSideMarkers(side, container){
  if(!container) return;
  const chips = [];
  ['regionSel','filterSel','typeSel','basesSel'].forEach(id => {
    multiSel[id].forEach((scope, val) => {
      if(scope === side) chips.push(optionLabel(id, val));
    });
  });
  container.innerHTML = chips.map(c => `<span class="cmp-marker-chip cmp-marker-chip-${side}">${c}</span>`).join('');
}
const resetBtn = document.getElementById('resetBtn');
const countLabel = document.getElementById('countLabel');
const EXPORT_SOURCE_ORDER = ['CAM', 'Cline', 'CSP', 'Colpus', 'Global', 'Regime'];
// Builds the export table (header row + one row per event) from whatever's currently in
// lastFilteredData — i.e. exactly what the active search/region/level/type/bases/year filters
// are showing in the list, translated into the current UI language.
function buildExportRows(data){
  const header = [
    t('exportCountry'), t('exportYear'), t('exportMonth'), t('exportDay'),
    t('eventTypeTitle'), t('exportConsistencyPct'), t('exportNSources'), t('exportNCovered'),
    ...EXPORT_SOURCE_ORDER
  ];
  const rows = data.map(r => {
    const bySource = {};
    r.sources.forEach(s => { bySource[s.source] = s; });
    const sourceCols = EXPORT_SOURCE_ORDER.map(name => {
      const s = bySource[name];
      if(!s) return '';
      if(isUncovered(s)) return '—';   // outside this base's coverage window, so it never counted
      if(!s.present) return '';
      return s.dates && s.dates.length ? s.dates.join('; ') : '✓';
    });
    return [
      countryName(r.country), r.year, r.month || '', r.day || '',
      TYPE_LABELS[r.event_type] || r.event_type, r.percent, r.n_sources, r.n_covered,
      ...sourceCols
    ];
  });
  return [header, ...rows];
}
function csvEscape(cell){
  const s = String(cell ?? '');
  return /[",\r\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
function downloadBlob(content, filename, mime){
  const blob = new Blob([content], {type: mime});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function exportFilename(ext){
  const stamp = new Date().toISOString().slice(0, 10);
  return `coup_consistency_project_${stamp}.${ext}`;
}
function exportFilteredData(format){
  const rows = buildExportRows(lastFilteredData);
  if(format === 'csv'){
    // Leading BOM so Excel opens the UTF-8 file with accented characters intact.
    const csv = String.fromCharCode(0xFEFF) + rows.map(row => row.map(csvEscape).join(',')).join('\r\n');
    downloadBlob(csv, exportFilename('csv'), 'text/csv;charset=utf-8;');
  } else {
    const ws = XLSX.utils.aoa_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Coups');
    XLSX.writeFile(wb, exportFilename('xlsx'));
  }
}
const showMoreWrap = document.getElementById('showMoreWrap');
const showMoreBtn = document.getElementById('showMoreBtn');
const showAllBtn  = document.getElementById('showAllBtn');
const showMoreCount = document.getElementById('showMoreCount');
let currentLimit = 100;
let cmpLimitA = 100;
let cmpLimitB = 100;
let lastFilteredData = [];
let compareMode = false;
// countries selected on the map (supports multi-select) — filters the list/stats to an
// exact match against this set instead of the normal free-text substring search, so e.g.
// clicking "Sudan" doesn't also pull in "South Sudan" or "Niger" doesn't pull in "Nigeria"
let mapCountrySelected = new Set();
const yearMinEl = document.getElementById('yearMin');
const yearMaxEl = document.getElementById('yearMax');
const yearMinLabel = document.getElementById('yearMinLabel');
const yearMaxLabel = document.getElementById('yearMaxLabel');
const dualRangeFill = document.getElementById('dualRangeFill');
const dualRangeFillB = document.getElementById('dualRangeFillB');
// declared here, not beside makeSpanDraggable/positionGrip: initYearSlider() runs before that
// point and calls updateYearSlider(), which reaches all three — declared later they would be read
// inside their temporal dead zone, which throws and takes the whole page down with it
const rangeGrip = document.getElementById('rangeGrip');
const rangeGripB = document.getElementById('rangeGripB');
const THUMB_W = 14;   // native range thumb diameter, per .dual-range input[type=range]::-webkit-slider-thumb
// Years picked directly off the timeline. Kept as a set rather than folded into the slider because
// the slider can only say "from X to Y" — clicking 1964 and 1991 is not a range. When it holds
// anything, the slider brackets the picks and this set narrows within that bracket.
const focusYears = new Set();
const yearBMinRange = document.getElementById('yearBMinRange');
const yearBMaxRange = document.getElementById('yearBMaxRange');
let _d3ReadyMap = {};
let _d3UpdateMap = {};
let _filteredByC = {};
let cmpMapMode = 'full';
let mainMapMode = 'full';
let currentView = 'list';
let includeConspiracies = false;
// When on, coverage windows are ignored and every event is measured against all 6 bases again —
// the stricter reading, in which a base that never spanned the date still counts as a silence.
let ignoreCoverage = false;
// A base outside its window is only rendered as such while coverage is being respected.
function isUncovered(s){ return !ignoreCoverage && !s.covered; }
const _dsCache = {};
const _dsPrior = {};
function getDataset(){
  const key = (includeConspiracies ? 'C' : 'c') + (ignoreCoverage ? 'V' : 'v');
  if(!_dsCache[key]){
    _dsCache[key] = COUPS_DATA.map(r => {
      const n = includeConspiracies
        ? r.n_sources
        : r.sources.filter(s => s.present && s.etype !== 'conspiracy').length;
      const d = ignoreCoverage ? 6 : r.n_covered;
      if(n === r.n_sources && d === r.n_covered) return r;
      const nr = Object.assign({}, r);
      nr.n_sources = n;
      nr.n_covered = d;
      nr.percent = n / d * 100;
      return nr;
    }).filter(r => r.n_sources > 0);
    // the shrinkage prior is a property of the corpus, so it follows whichever variant is active
    _dsPrior[key] = computeShrinkPrior(_dsCache[key]);
  }
  _shrinkPrior = _dsPrior[key];
  return _dsCache[key];
}
let statsMetric = 'count';
function setStatsMetric(m){ statsMetric = m; renderStatsView(); }
let statsMetricCountry = 'count';
function setStatsMetricCountry(m){ statsMetricCountry = m; renderStatsView(); }
// Both toggles live inside KPI cards that statsGridHTML regenerates on every render, so the
// active state is painted from the flag there — nothing to toggle by hand here. The cards are
// also emitted twice in compare mode, which is why the buttons carry a class and not an id.
function syncHeaderToggles(){
  const c = document.getElementById('hdrConspBtn'), v = document.getElementById('hdrCovBtn');
  // tooltip leads with the control's name: "Count conspiracies: …"
  if(c) c.title = t('conspBtnLbl') + ': ' + t('conspBtnTitle');
  if(v) v.title = t('covBtnLbl') + ': ' + t('covBtnTitle');
  if(c){ c.classList.toggle('active', includeConspiracies); c.setAttribute('aria-pressed', includeConspiracies); }
  if(v){ v.classList.toggle('active', ignoreCoverage); v.setAttribute('aria-pressed', ignoreCoverage); }
}
function toggleConspiracies(){
  includeConspiracies = !includeConspiracies;
  syncHeaderToggles();
  render();
  if(currentView === 'stats' && !compareMode) renderStatsView();
}
function toggleCoverage(){
  ignoreCoverage = !ignoreCoverage;
  syncHeaderToggles();
  render();
  if(currentView === 'stats' && !compareMode) renderStatsView();
}

(function initYearSlider(){
  const years = COUPS_DATA.map(r => r.year);
  const dataMin = Math.min(...years);
  const dataMax = Math.max(...years);
  [yearMinEl, yearMaxEl].forEach(el => { el.min = dataMin; el.max = dataMax; });
  yearMinEl.value = dataMin;
  yearMaxEl.value = dataMax;
  yearMinLabel.min = dataMin; yearMinLabel.max = dataMax;
  yearMaxLabel.min = dataMin; yearMaxLabel.max = dataMax;
  [yearBMinRange, yearBMaxRange].forEach(el => { el.min = dataMin; el.max = dataMax; });
  updateYearSlider();
})();

function updateYearSliderB(){
  const lo = parseInt(yearBMinRange.value);
  const hi = parseInt(yearBMaxRange.value);
  const range = parseInt(yearMinEl.max) - parseInt(yearMinEl.min);
  const leftPct  = ((lo - parseInt(yearMinEl.min)) / range) * 100;
  const rightPct = ((parseInt(yearMinEl.max) - hi) / range) * 100;
  dualRangeFillB.style.left  = leftPct + '%';
  dualRangeFillB.style.right = rightPct + '%';
  positionGrip(rangeGripB, yearBMinRange, yearBMaxRange);
  const inMin = document.getElementById('yearBMinInput');
  const inMax = document.getElementById('yearBMaxInput');
  if(inMin) inMin.value = lo;
  if(inMax) inMax.value = hi;
}

yearBMinRange.addEventListener('input', () => {
  if(parseInt(yearBMinRange.value) > parseInt(yearBMaxRange.value)) yearBMinRange.value = yearBMaxRange.value;
  updateYearSliderB(); renderCompare();
});
yearBMaxRange.addEventListener('input', () => {
  if(parseInt(yearBMaxRange.value) < parseInt(yearBMinRange.value)) yearBMaxRange.value = yearBMinRange.value;
  updateYearSliderB(); renderCompare();
});
document.getElementById('yearBMinInput').addEventListener('change', () => {
  const el = document.getElementById('yearBMinInput');
  let v = parseInt(el.value);
  const lo = parseInt(yearBMinRange.min), hi = parseInt(yearBMaxRange.value);
  v = isNaN(v) ? lo : Math.max(lo, Math.min(v, hi));
  el.value = v;
  yearBMinRange.value = v;
  updateYearSliderB(); renderCompare();
});
document.getElementById('yearBMaxInput').addEventListener('change', () => {
  const el = document.getElementById('yearBMaxInput');
  let v = parseInt(el.value);
  const lo = parseInt(yearBMinRange.value), hi = parseInt(yearBMaxRange.max);
  v = isNaN(v) ? hi : Math.max(lo, Math.min(v, hi));
  el.value = v;
  yearBMaxRange.value = v;
  updateYearSliderB(); renderCompare();
});

// Drag the grip at the centre of the span to slide the whole window while keeping its width:
// narrow to 1945–1950 and pull it along to 1946–1951, 1947–1952, … instead of re-picking both ends
// each time. The end thumbs still resize, so the two gestures stay distinct.
function makeSpanDraggable(gripEl, minEl, maxEl, onChange){
  if(!gripEl) return;
  const track = document.getElementById('dualRange');
  let dragging = false, startX = 0, startLo = 0, span = 0, frame = null;
  const bounds = () => [parseInt(minEl.min), parseInt(minEl.max)];

  gripEl.addEventListener('pointerdown', e => {
    const [dataMin, dataMax] = bounds();
    const lo = parseInt(minEl.value), hi = parseInt(maxEl.value);
    if(hi - lo >= dataMax - dataMin) return;   // full width: nowhere to slide
    dragging = true;
    startX = e.clientX;
    startLo = lo;
    span = hi - lo;
    gripEl.classList.add('dragging');
    gripEl.setPointerCapture(e.pointerId);
    e.preventDefault();
    e.stopPropagation();                       // don't let the click reach the track beneath
  });

  gripEl.addEventListener('pointermove', e => {
    if(!dragging) return;
    const width = track.getBoundingClientRect().width;
    if(!width) return;
    const [dataMin, dataMax] = bounds();
    const perPx = (dataMax - dataMin) / width;
    let lo = startLo + Math.round((e.clientX - startX) * perPx);
    lo = Math.max(dataMin, Math.min(lo, dataMax - span));   // slides, never resizes
    if(lo === parseInt(minEl.value)) return;
    minEl.value = lo;
    maxEl.value = lo + span;
    // one repaint per frame — a filter pass per pointermove would stutter on 1400+ events
    if(frame === null) frame = requestAnimationFrame(() => { frame = null; onChange(); });
  });

  const stop = e => {
    if(!dragging) return;
    dragging = false;
    gripEl.classList.remove('dragging');
    if(gripEl.hasPointerCapture(e.pointerId)) gripEl.releasePointerCapture(e.pointerId);
    if(frame !== null){ cancelAnimationFrame(frame); frame = null; }
    onChange();
  };
  gripEl.addEventListener('pointerup', stop);
  gripEl.addEventListener('pointercancel', stop);
}
makeSpanDraggable(rangeGrip, yearMinEl, yearMaxEl, () => { focusYears.clear(); updateYearSlider(); applyFilters(); });
makeSpanDraggable(rangeGripB, yearBMinRange, yearBMaxRange, () => { updateYearSliderB(); renderCompare(); });

function updateYearSlider(){
  const lo = parseInt(yearMinEl.value);
  const hi = parseInt(yearMaxEl.value);
  const range = parseInt(yearMinEl.max) - parseInt(yearMinEl.min);
  const leftPct  = ((lo - parseInt(yearMinEl.min)) / range) * 100;
  const rightPct = ((parseInt(yearMinEl.max) - hi) / range) * 100;
  dualRangeFill.style.left  = leftPct + '%';
  dualRangeFill.style.right = rightPct + '%';
  positionGrip(rangeGrip, yearMinEl, yearMaxEl);
  syncPickStyling();
  // the grip slides a continuous period, which is not what picked years are — so it steps aside
  if(rangeGrip && focusYears.size) rangeGrip.classList.add('inert');
  yearMinLabel.value = lo;
  yearMaxLabel.value = hi;
}

// Switches the fill to its dotted form while years are picked. The slider only brackets them —
// which years are in is already legible on the timeline bars, so it isn't redrawn here.
function syncPickStyling(){
  const wrap = document.getElementById('dualRange');
  if(wrap) wrap.classList.toggle('has-picks', focusYears.size > 0);
}

// What "no period filter" means depends on the mode: a single full-span period normally, or the
// two halves compare mode opens with. Both the reset button and the active-filter highlight are
// measured against this, so clearing inside compare mode settles into a genuinely cleared state
// instead of leaving the button lit by the split it just restored.
function periodDefaults(){
  const dataMin = parseInt(yearMinEl.min);
  const dataMax = parseInt(yearMinEl.max);
  const mid = Math.round((dataMin + dataMax) / 2);
  return compareMode
    ? {aLo:dataMin, aHi:mid, bLo:mid + 1, bHi:dataMax}   // A the earlier half, B the later one
    : {aLo:dataMin, aHi:dataMax};
}
function applyPeriodDefaults(){
  const d = periodDefaults();
  yearMinEl.value = d.aLo;
  yearMaxEl.value = d.aHi;
  updateYearSlider();
  if(compareMode){
    yearBMinRange.value = d.bLo;
    yearBMaxRange.value = d.bHi;
    updateYearSliderB();
  }
}

// Puts the grip exactly midway between the two thumbs. A percentage of the track would miss:
// a native range thumb travels between its own half-widths, so its centre is inset by up to 7px
// at the extremes while a percentage runs the full width — the two disagree most at the ends.
function positionGrip(grip, minEl, maxEl){
  if(!grip) return;
  const width = document.getElementById('dualRange').getBoundingClientRect().width;
  const dataMin = parseInt(minEl.min), dataMax = parseInt(minEl.max);
  const span = dataMax - dataMin;
  const lo = parseInt(minEl.value), hi = parseInt(maxEl.value);
  grip.classList.toggle('inert', hi - lo >= span);
  if(!width || !span) return;
  const thumbCentre = v => ((v - dataMin) / span) * (width - THUMB_W) + THUMB_W / 2;
  grip.style.left = ((thumbCentre(lo) + thumbCentre(hi)) / 2) + 'px';
}
// the offset is in pixels, so it has to be recomputed when the track is resized
window.addEventListener('resize', () => {
  positionGrip(rangeGrip, yearMinEl, yearMaxEl);
  positionGrip(rangeGripB, yearBMinRange, yearBMaxRange);
});

const MONTH_ABBR = {
  pt: ['','jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'],
  en: ['','jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'],
  es: ['','ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'],
};
function monthName(m){
  const names = MONTH_ABBR[currentLang] || MONTH_ABBR.pt;
  return m ? names[m] : '';
}

function renderTimeline(data, yLo, yHi){
  const el = document.getElementById('timelineStrip');
  if(!el) return;
  const yMin = parseInt(yearMinEl.min), yMax = parseInt(yearMinEl.max);
  const byYear = {};
  data.forEach(r => {
    if(!byYear[r.year]) byYear[r.year] = {n:0, pctSum:0};
    byYear[r.year].n++;
    byYear[r.year].pctSum += adjustedPercent(r);
  });
  let maxN = 1;
  Object.values(byYear).forEach(v => { if(v.n > maxN) maxN = v.n; });
  const bLo = compareMode ? parseInt(yearBMinRange.value) : null;
  const bHi = compareMode ? parseInt(yearBMaxRange.value) : null;
  let bars = '';
  for(let y = yMin; y <= yMax; y++){
    const v = byYear[y];
    const n = v ? v.n : 0;
    const h = n ? Math.max(3, Math.round(n / maxN * 34)) : 0;
    const avg = v ? v.pctSum / v.n : 0;
    const col = avg >= 80 ? '#3F5C3A' : avg >= 55 ? '#9C7C2C' : avg >= 30 ? '#B5604C' : '#8C2F1E';
    const inA = y >= yLo && y <= yHi;
    const inB = compareMode && y >= bLo && y <= bHi;
    // with picks active, only the picked years read as live, whatever the slider brackets
    const lit = focusYears.size ? focusYears.has(y) : (inA || inB);
    bars += `<div class="tl-bar${lit ? '' : ' dim'}${focusYears.has(y) ? ' picked' : ''}" data-year="${y}" title="${y} · ${n} ${n===1 ? t('eventSingular') : t('statEvents')}${n ? ' · ' + avg.toFixed(0) + '% ' + t('kpiAvgConsistency').toLowerCase() : ''}"><div style="height:${h}px;background:${n?col:'transparent'}"></div></div>`;
  }
  let axis = '';
  const span = Math.max(1, yMax - yMin);
  for(let d = Math.ceil(yMin/10)*10; d <= yMax; d += 10){
    axis += `<span style="left:${((d - yMin) / span * 100).toFixed(2)}%">${d}</span>`;
  }
  el.innerHTML = `<div class="tl-cap"><span>${t('timelineCaption')}</span><span>${t('timelineHint')}</span></div><div class="tl-bars">${bars}</div><div class="tl-axis">${axis}</div>`;
  el.querySelectorAll('.tl-bar').forEach(b => b.addEventListener('click', () => {
    const y = parseInt(b.dataset.year);
    // each click toggles one year, so several can be held at once; clicking the last one off
    // returns the period to its default rather than leaving an empty selection
    if(focusYears.has(y)) focusYears.delete(y); else focusYears.add(y);
    syncFocusYears();
    if(compareMode) renderCompare(); else applyFilters();
  }));
}

// The period test everything goes through: the slider range, narrowed to the picked years when any
// bar is selected. One predicate so the list, the map and the stats can never drift apart.
function inFocusPeriod(year, lo, hi){
  if(focusYears.size) return focusYears.has(year);
  return year >= lo && year <= hi;
}

// Keeps the slider consistent with the picked years: it brackets them, so the handles never claim
// a period that excludes a lit bar. With nothing picked the period returns to its default.
function syncFocusYears(){
  if(focusYears.size){
    const picks = [...focusYears];
    yearMinEl.value = Math.min(...picks);
    yearMaxEl.value = Math.max(...picks);
    updateYearSlider();
  } else {
    applyPeriodDefaults();
  }
}

function sortData(data){
  const s = sortSel.value;
  if(s === 'pct_desc') data.sort((a,b)=> b.percent - a.percent || a.country.localeCompare(b.country));
  else if(s === 'pct_asc') data.sort((a,b)=> a.percent - b.percent || a.country.localeCompare(b.country));
  else if(s === 'year_desc') data.sort((a,b)=> b.year - a.year || (b.month||0) - (a.month||0) || (b.day||0) - (a.day||0) || a.country.localeCompare(b.country));
  else if(s === 'year_asc') data.sort((a,b)=> a.year - b.year || (a.month||0) - (b.month||0) || (a.day||0) - (b.day||0) || a.country.localeCompare(b.country));
  else if(s === 'country') data.sort((a,b)=> countryName(a.country).localeCompare(countryName(b.country), currentLang) || a.year-b.year || (a.month||0)-(b.month||0) || (a.day||0)-(b.day||0));
  else if(s === 'country_desc') data.sort((a,b)=> countryName(b.country).localeCompare(countryName(a.country), currentLang) || a.year-b.year || (a.month||0)-(b.month||0) || (a.day||0)-(b.day||0));
  return data;
}

function applyFilters(){
  const q = search.value.trim().toLowerCase();
  const searchClearBtn = document.getElementById('searchClear');
  if(searchClearBtn) searchClearBtn.classList.toggle('show', q !== '');

  const yLo = parseInt(yearMinEl.value);
  const yHi = parseInt(yearMaxEl.value);

  // Aggregates driving the map (fills, click/hover eligibility) respect year + região/nível/
  // tipo/bases only — NOT the search box or an active map country selection. Otherwise, once a
  // country is selected the map would narrow to just that country and no other shape would stay
  // clickable, making it impossible to add a second country to the selection.
  const mapBase = getDataset().filter(passesMultiFilters).filter(r => inFocusPeriod(r.year, yLo, yHi));
  _filteredByC = {};
  mapBase.forEach(r => {
    if(!_filteredByC[r.country]) _filteredByC[r.country] = {total:0, pctSum:0, events:[]};
    _filteredByC[r.country].total++;
    _filteredByC[r.country].pctSum += adjustedPercent(r);
    _filteredByC[r.country].events.push(r);
  });

  let data = mapCountrySelected.size
    ? getDataset().filter(r => mapCountrySelected.has(r.country))
    : getDataset().filter(r => countryMatchesQuery(r.country, q) || String(r.year).includes(q));

  data = data.filter(passesMultiFilters);

  const dataNoYear = data;
  data = data.filter(r => inFocusPeriod(r.year, yLo, yHi));
  if(!compareMode) renderTimeline(dataNoYear, yLo, yHi);

  sortData(data);

  lastFilteredData = data;
  countLabel.textContent = data.length + ' eventos';
  renderStats(data);
  updateActiveFilters();
  renderPage();
  if(currentView === 'stats' && !compareMode) renderStatsView();
  if(_d3Ready && _d3Update) _d3Update(renderMap._sel);
  if(compareMode) renderCompare();
}

function render(){
  currentLimit = 100;
  cmpLimitA = 100;
  cmpLimitB = 100;
  applyFilters();
}

function renderPage(){
  const data = lastFilteredData;
  if(data.length === 0){
    list.innerHTML = `<div class="empty-note">${t('noResultsFilter')}</div>`;
    showMoreWrap.classList.remove('show');
    return;
  }

  const slice = data.slice(0, currentLimit);
  const frag = document.createDocumentFragment();
  slice.forEach(r => {
    const row = document.createElement('div');
    row.className = 'row';
    const color = levelColor(r);
    row.innerHTML = `
      <div class="place"><span class="nm">${flagEmoji(r.country)} ${countryName(r.country)}</span><span class="year">${r.year}${r.month ? ' · ' + monthName(r.month) : ''}</span></div>
      <div class="type-badge" style="color:${TYPE_COLORS[r.event_type]}">${TYPE_LABELS[r.event_type]}</div>
      <div class="pct" style="color:${color}">${evidenceSealHTML(r)}<span>${r.percent.toFixed(0)}%</span></div>
      <div class="src-seg">${r.sources.map(s => { const counted = s.present && (includeConspiracies || s.etype !== 'conspiracy'); const cls = counted ? 'on' : (isUncovered(s) ? 'nocov' : ''); return `<i class="${cls}" style="${counted?`background:${color}`:''}" title="${s.source}: ${isUncovered(s) ? t('srcOutOfCoverage') : s.present ? (counted ? t('srcRecognizes') : t('srcConspiracyNotCounted')) : t('srcDoesNotRecognize')}"></i>`; }).join('')}</div>
      <div class="chev"><svg viewBox="0 0 24 24" width="14" height="14"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
    `;
    const detail = document.createElement('div');
    detail.className = 'detail';
    detail.innerHTML = `
      <div class="src-grid">
        ${r.sources.map(s => {
          const bc = s.present ? (TYPE_COLORS[s.etype] || TYPE_COLORS[r.event_type]) : '#A89F8C';
          if(isUncovered(s)) return `
          <div class="src-card nocov">
            <b>${s.source} —</b>
            <span class="dates">${t('srcOutOfCoverage')}</span>
          </div>`;
          return `
          <div class="src-card ${s.present ? 'yes' : 'no'}" style="border-left-color:${bc}">
            <b>${s.source}${s.present ? ' ✓' : ' ✗'}</b>
            <span class="dates">${s.present ? s.dates.join(', ') + (s.etype ? ' · ' + TYPE_LABELS[s.etype] : '') : t('srcDoesNotRecognize')}</span>
          </div>`;
        }).join('')}
      </div>
      <div class="evt-tl" data-evt-tl></div>
      <div class="ext-sources">
        <div class="ext-label">${t('extSourcesLabel')}</div>
        <div class="ext-row" data-ext-row></div>
      </div>
    `;
    let extLoaded = false;
    row.addEventListener('click', () => {
      const isOpen = detail.classList.contains('show');
      detail.classList.toggle('show', !isOpen);
      row.classList.toggle('open', !isOpen);
      if(!isOpen && !extLoaded){
        extLoaded = true;
        loadExternalSources(r, detail.querySelector('[data-ext-row]'));
        if(typeof renderEventTimeline === 'function') renderEventTimeline(r, detail.querySelector('[data-evt-tl]'));
      }
    });
    frag.appendChild(row);
    frag.appendChild(detail);
  });
  list.innerHTML = '';
  const lh = document.createElement('div');
  lh.className = 'list-head';
  lh.innerHTML = `<span>${t('listHeadCountryYear')}</span><span>${t('typeWord')}</span><span style="text-align:right">${t('consistencyWord')}</span><span>${t('listHeadBases')}</span><span></span>`;
  list.appendChild(lh);
  list.appendChild(frag);

  const shown = Math.min(currentLimit, data.length);
  const remaining = data.length - shown;
  showMoreCount.textContent = t('showingCount').replace('{shown}', shown).replace('{total}', data.length);
  if(remaining > 0){
    showMoreBtn.textContent = t('showMoreN').replace('{n}', Math.min(100, remaining));
    showMoreWrap.classList.add('show');
  } else {
    showMoreWrap.classList.remove('show');
  }
}

function renderListToEl(data, el, limit = 100){
  if(!el) return;
  if(!data || data.length === 0){
    el.innerHTML = `<div class="empty-note">${t('noResultsGeneric')}</div>`;
    return;
  }
  const frag = document.createDocumentFragment();
  data.slice(0, limit).forEach(r => {
    const row = document.createElement('div');
    row.className = 'row';
    const color = levelColor(r);
    row.innerHTML = `
      <div class="place"><span class="nm">${flagEmoji(r.country)} ${countryName(r.country)}</span><span class="year">${r.year}${r.month ? ' · ' + monthName(r.month) : ''}</span></div>
      <div class="type-badge" style="color:${TYPE_COLORS[r.event_type]}">${TYPE_LABELS[r.event_type]}</div>
      <div class="pct" style="color:${color}">${evidenceSealHTML(r)}<span>${r.percent.toFixed(0)}%</span></div>
      <div class="src-seg">${r.sources.map(s => { const counted = s.present && (includeConspiracies || s.etype !== 'conspiracy'); const cls = counted ? 'on' : (isUncovered(s) ? 'nocov' : ''); return `<i class="${cls}" style="${counted?`background:${color}`:''}" title="${s.source}: ${isUncovered(s) ? t('srcOutOfCoverage') : s.present ? (counted ? t('srcRecognizes') : t('srcConspiracyNotCounted')) : t('srcDoesNotRecognize')}"></i>`; }).join('')}</div>
    `;
    const detail = document.createElement('div');
    detail.className = 'detail';
    detail.innerHTML = `
      <div class="src-grid">${r.sources.map(s => {
        const bc = s.present ? (TYPE_COLORS[s.etype]||TYPE_COLORS[r.event_type]) : '#A89F8C';
        if(isUncovered(s)) return `<div class="src-card nocov"><b>${s.source} —</b><span class="dates">${t('srcOutOfCoverage')}</span></div>`;
        return `<div class="src-card ${s.present?'yes':'no'}" style="border-left-color:${bc}"><b>${s.source}${s.present?' ✓':' ✗'}</b><span class="dates">${s.present?s.dates.join(', ')+(s.etype?' · '+TYPE_LABELS[s.etype]:''):t('srcDoesNotRecognize')}</span></div>`;
      }).join('')}</div>
      <div class="evt-tl" data-evt-tl></div>
      <div class="ext-sources">
        <div class="ext-label">${t('extSourcesLabel')}</div>
        <div class="ext-row" data-ext-row></div>
      </div>
    `;
    let extLoaded = false;
    row.addEventListener('click', () => {
      const isOpen = detail.classList.contains('show');
      detail.classList.toggle('show', !isOpen);
      row.classList.toggle('open', !isOpen);
      if(!isOpen && !extLoaded){
        extLoaded = true;
        loadExternalSources(r, detail.querySelector('[data-ext-row]'));
        if(typeof renderEventTimeline === 'function') renderEventTimeline(r, detail.querySelector('[data-evt-tl]'));
      }
    });
    frag.appendChild(row);
    frag.appendChild(detail);
  });
  el.innerHTML = '';
  el.appendChild(frag);
}

// A catalogued event bundles every source record falling inside the merge window, so one row can
// hide several distinct calendar dates (e.g. Bangladesh 1975 spans Nov 6, 7 and 8). This counts
// those underlying dates. Two normalisations, so the figure stays a count of *real* dates:
//   - the same date reported by several bases (or repeated within one base) counts once;
//   - a coarser date (Regime's month-only "1975-11", or a bare year) is the same occurrence as a
//     more precise date already recorded in that month/year, so it's absorbed rather than doubled.
// Mirrors the conspiracy predicate used elsewhere, so the figure tracks the "count conspiracies"
// toggle exactly like n_sources does.
function countDisaggregated(data){
  let total = 0;
  data.forEach(r => {
    const dates = new Set();
    r.sources.forEach(s => {
      if(!s.present) return;
      if(!includeConspiracies && s.etype === 'conspiracy') return;
      (s.dates || []).forEach(d => dates.add(d));
    });
    const monthsWithFullDate = new Set([...dates].filter(d => d.length === 10).map(d => d.slice(0, 7)));
    const yearsWithFinerDate = new Set([...dates].filter(d => d.length > 4).map(d => d.slice(0, 4)));
    dates.forEach(d => {
      if(d.length === 7 && monthsWithFullDate.has(d)) return;
      if(d.length === 4 && yearsWithFinerDate.has(d)) return;
      total++;
    });
  });
  return total;
}

// Both toggles are global — they re-scope A and B alike — so there is exactly one of each on
// screen: inside its KPI card in the single-period view, and in a shared row above the panes in
// compare mode, where the halved cards have no room to park them.
function coverageBtnHTML(){
  return `<button class="kpi-btn kpi-btn--cov${ignoreCoverage ? ' active' : ''}" onclick="toggleCoverage()" data-i18n-title="covBtnTitle" title="${t('covBtnTitle')}"><svg viewBox="0 0 13 13" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.1"><rect x="1" y="2.5" width="11" height="8" rx="0.5"/><path d="M1 5.2h11M4.2 2.5v8M8 2.5v8" stroke-width="0.9"/></svg><span data-i18n="covBtnLbl">${t('covBtnLbl')}</span></button>`;
}
function conspiracyBtnHTML(){
  return `<button class="kpi-btn${includeConspiracies ? ' active' : ''}" onclick="toggleConspiracies()" data-i18n-title="conspBtnTitle" title="${t('conspBtnTitle')}"><svg viewBox="0 0 13 13" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.1"><circle cx="6.5" cy="6.5" r="5"/><circle cx="6.5" cy="6.5" r="1.3" fill="currentColor" stroke="none"/></svg><span data-i18n="conspBtnLbl">${t('conspBtnLbl')}</span></button>`;
}
// withChrome=false strips the help tips and the toggles: compare mode halves every card, and the
// explanations are already available from the single-period view.
function statsGridHTML(data, withChrome = true){
  const tip = (label, tipKey) => withChrome
    ? `<span class="info-tip">${label}<span class="info-tip-icon">?</span><span class="info-tip-box">${t(tipKey)}</span></span>`
    : label;
  const total = data.length;
  if(total === 0){
    return `<div class="stats-grid"><div class="stat-card"><div class="num">–</div><div class="lbl">${t('statsNoResults')}</div></div></div>`;
  }
  const byType = {success:0, attempt:0, conspiracy:0};
  const byLevel = {full:0, high:0, mid:0, low:0};
  const byCountry = {};
  let yMin = Infinity, yMax = -Infinity;
  data.forEach(r => {
    byType[r.event_type] = (byType[r.event_type]||0) + 1;
    byLevel[levelOf(r)]++;
    byCountry[r.country] = (byCountry[r.country]||0) + 1;
    if(r.year < yMin) yMin = r.year;
    if(r.year > yMax) yMax = r.year;
  });
  const nCountries = Object.keys(byCountry).length;
  const avgPct = (data.reduce((s,r)=>s+adjustedPercent(r),0) / total).toFixed(1);

  return `
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-duo">
          <div class="stat-duo-item">
            <div class="num">${total}</div>
            <div class="lbl">${tip(t('kpiEventsCatalogued'), 'kpiEventsCataloguedTip')}</div>
          </div>
          <div class="stat-duo-item">
            <div class="num num-alt">${countDisaggregated(data)}</div>
            <div class="lbl">${tip(t('kpiDisaggregated'), 'kpiDisaggregatedTip')}</div>
          </div>
        </div>
      </div>
      <div class="stat-card">
        <div class="num">${nCountries}</div>
        <div class="lbl">${tip(t('kpiCountriesTerr'), 'kpiCountriesTerrTip')}</div>
      </div>
      <div class="stat-card${withChrome ? ' stat-card--btn' : ''}">
        <div class="num">${yMin}–${yMax}</div>
        <div class="lbl">${tip(t('kpiPeriodCovered'), 'kpiPeriodCoveredTip')}</div>
        ${withChrome ? coverageBtnHTML() : ''}
      </div>
      <div class="stat-card">
        <div class="num">${avgPct}%</div>
        <div class="lbl">${tip(t('kpiAvgConsistency'), 'kpiAvgConsistencyTip')}</div>
      </div>
      <div class="stat-card stat-wide">
        <div class="lbl">${tip(t('consistencyDegreeTitle'), 'kpiConsistencyDegreeTip')}</div>
        <div class="breakdown breakdown-row">
          <span class="bk-item" title="${t('bkLevelFullTitle')}"><svg viewBox="0 0 13 13" width="13" height="13"><rect x="2" y="2" width="9" height="9" rx="0.5" fill="#3F5C3A"/></svg><b>${byLevel.full}</b><span class="bk-sub">${t('bkLevelFull')}</span></span>
          <span class="bk-item" title="${t('bkLevelHighTitle')}"><svg viewBox="0 0 13 13" width="13" height="13" fill="none" stroke="#9C7C2C" stroke-width="1.1"><rect x="2" y="2" width="9" height="9" rx="0.5"/><rect x="3.25" y="3.25" width="6.5" height="6.5" rx="0.4" fill="#9C7C2C" stroke="none"/></svg><b>${byLevel.high}</b><span class="bk-sub">${t('bkLevelHigh')}</span></span>
          <span class="bk-item" title="${t('bkLevelMidTitle')}"><svg viewBox="0 0 13 13" width="13" height="13" fill="none" stroke="#B5604C" stroke-width="1.1"><rect x="2" y="2" width="9" height="9" rx="0.5"/><rect x="4.5" y="4.5" width="4" height="4" rx="0.3" fill="#B5604C" stroke="none"/></svg><b>${byLevel.mid}</b><span class="bk-sub">${t('bkLevelMid')}</span></span>
          <span class="bk-item" title="${t('bkLevelLowTitle')}"><svg viewBox="0 0 13 13" width="13" height="13" fill="none" stroke="#8C2F1E" stroke-width="1.1"><rect x="2" y="2" width="9" height="9" rx="0.5"/><rect x="5.7" y="5.7" width="1.6" height="1.6" rx="0.2" fill="#8C2F1E" stroke="none"/></svg><b>${byLevel.low}</b><span class="bk-sub">${t('bkLevelLow')}</span></span>
        </div>
      </div>
      <div class="stat-card stat-wide${withChrome ? ' stat-card--btn' : ''}">
        <div class="lbl">${tip(t('eventTypeTitle'), 'kpiEventTypeTip')}</div>
        <div class="breakdown breakdown-row">
          <span class="bk-item" title="${t('bkTypeSuccessTitle')}"><svg viewBox="0 0 13 13" width="13" height="13"><circle cx="6.5" cy="6.5" r="5" fill="#3D7691"/></svg><b>${byType.success||0}</b><span class="bk-sub">${t('bkTypeSuccess')}</span></span>
          <span class="bk-item" title="${t('bkTypeAttemptTitle')}"><svg viewBox="0 0 13 13" width="13" height="13"><circle cx="6.5" cy="6.5" r="5" fill="none" stroke="#C1701C" stroke-width="1.1"/><path d="M6.5 1.5A5 5 0 016.5 11.5Z" fill="#C1701C"/></svg><b>${byType.attempt||0}</b><span class="bk-sub">${t('bkTypeAttempt')}</span></span>
          <span class="bk-item" title="${t('bkTypeConspiracyTitle')}"><svg viewBox="0 0 13 13" width="13" height="13" fill="none" stroke="#5B5142" stroke-width="1.1"><circle cx="6.5" cy="6.5" r="5"/></svg><b>${byType.conspiracy||0}</b><span class="bk-sub">${t('bkTypeConspiracy')}</span></span>
        </div>
        ${withChrome ? conspiracyBtnHTML() : ''}
      </div>
    </div>
  `;
}

function renderStats(data, panelId = 'statsPanel'){
  if(!data) data = getDataset();
  const panel = document.getElementById(panelId);
  if(!panel) return;
  panel.innerHTML = statsGridHTML(data);
}

function renderCompareHeader(dataA, dataB, yALo, yAHi, yBLo, yBHi){
  const panel = document.getElementById('statsPanel');
  if(!panel) return;
  // the toggles live in the period-B row, which is static markup outside this panel
  const toggles = document.getElementById('cmpToggles');
  if(toggles) toggles.innerHTML = coverageBtnHTML() + conspiracyBtnHTML();
  panel.innerHTML = `
    <div class="cmp-panes">
      <div class="cmp-pane">
        <div class="cmp-pane-hdr">
          <span class="cmp-badge cmp-badge-a">A</span>
          <span class="cmp-pane-period">${yALo}–${yAHi}</span>
          <span class="cmp-pane-count">${dataA.length} ${t('statEvents')}</span>
          <span class="cmp-markers" id="cmpHdrMarkersA"></span>
        </div>
        ${statsGridHTML(dataA, false)}
      </div>
      <div class="cmp-pane">
        <div class="cmp-pane-hdr">
          <span class="cmp-badge cmp-badge-b">B</span>
          <span class="cmp-pane-period">${yBLo}–${yBHi}</span>
          <span class="cmp-pane-count">${dataB.length} ${t('statEvents')}</span>
          <span class="cmp-markers" id="cmpHdrMarkersB"></span>
        </div>
        ${statsGridHTML(dataB, false)}
      </div>
    </div>
  `;
  renderSideMarkers('A', document.getElementById('cmpHdrMarkersA'));
  renderSideMarkers('B', document.getElementById('cmpHdrMarkersB'));
}

function updateActiveFilters(){
  const d = periodDefaults();
  const yearActive = parseInt(yearMinEl.value) !== d.aLo || parseInt(yearMaxEl.value) !== d.aHi;
  // Period B narrows the result set just as A does, so it has to count towards "any filter active"
  // — otherwise dragging the red handles leaves Limpar greyed out with a restricted view on screen.
  const yearBActive = compareMode &&
    (parseInt(yearBMinRange.value) !== d.bLo || parseInt(yearBMaxRange.value) !== d.bHi);

  search.classList.toggle('filter-active', search.value.trim() !== '');
  document.getElementById('regionWrap').classList.toggle('filter-active', selActive('regionSel'));
  document.getElementById('filterWrap').classList.toggle('filter-active', selActive('filterSel'));
  document.getElementById('typeWrap').classList.toggle('filter-active', selActive('typeSel'));
  document.getElementById('basesWrap').classList.toggle('filter-active', selActive('basesSel'));
  yearMinLabel.classList.toggle('filter-active', yearActive);
  yearMaxLabel.classList.toggle('filter-active', yearActive);

  const anyActive = search.value.trim() !== '' || selActive('regionSel') ||
    selActive('filterSel') || selActive('typeSel') || selActive('basesSel') || yearActive || yearBActive ||
    focusYears.size > 0;
  resetBtn.disabled = !anyActive;
}

const wikiCache = {};
function validateWikiMatch(summary, country, year){
  const text = `${summary.title || ''} ${summary.extract || ''} ${summary.description || ''}`.toLowerCase();
  const yearOk = text.includes(String(year));
  // simple country aliasing for cases where Wikipedia titles use a different historical name
  const COUNTRY_ALIASES = {
    'myanmar': ['burma'], 'democratic republic of the congo': ['zaire', 'congo'],
    'republic of vietnam': ['south vietnam', 'vietnam'], 'czechoslovakia': ['czech'],
    'sao tome and principe': ['são tomé'], 'ivory coast': ["côte d'ivoire", 'cote d ivoire'],
  };
  const names = [country.toLowerCase(), ...(COUNTRY_ALIASES[country.toLowerCase()] || [])];
  const countryOk = names.some(n => text.includes(n));
  return {yearOk, countryOk};
}

async function wikiLookup(query){
  if(wikiCache[query] !== undefined) return wikiCache[query];
  try {
    const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&format=json&origin=*&srlimit=1`;
    const sres = await fetch(searchUrl).then(r => r.json());
    const title = sres?.query?.search?.[0]?.title;
    if(!title){ wikiCache[query] = null; return null; }
    const sumUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`;
    const summary = await fetch(sumUrl).then(r => r.json());
    wikiCache[query] = summary;
    return summary;
  } catch(e){
    wikiCache[query] = null;
    return null;
  }
}

async function linkPreviewCard(url, fallbackLabel, kind, curated){
  const icon = kind === 'wiki' ? 'W' : '🔗';
  const curatedBadge = curated ? `<span class="match-badge ok">✓ ${t('confirmedSourceBadge')}</span>` : '';

  // For Wikipedia links, prefer Wikipedia's own REST summary API over the generic microlink
  // scraper below — it's a first-party, unthrottled source of the article's real thumbnail and
  // reliably succeeds where a third-party screenshot service can fail or get rate-limited.
  if(kind === 'wiki'){
    const m = url.match(/^https?:\/\/([a-z-]+)\.wikipedia\.org\/wiki\/([^?#]+)/i);
    if(m){
      try {
        const [, wikiLang, encodedTitle] = m;
        const summary = await fetch(`https://${wikiLang}.wikipedia.org/api/rest_v1/page/summary/${encodedTitle}`).then(r => r.json());
        if(summary && summary.type !== 'disambiguation' && (summary.title || summary.extract)){
          const img = summary.thumbnail?.source;
          const title = summary.title || fallbackLabel || url;
          const desc = (summary.extract || '').slice(0, 140);
          return `
            <a class="wiki-card" href="${url}" target="_blank" rel="noopener">
              ${img ? `<img src="${img}" alt="">` : `<div class="wiki-noimg">${icon}</div>`}
              <div class="wiki-text">
                <b>${title}</b>
                <p>${desc}${desc.length === 140 ? '…' : ''}</p>
                <span class="meta-pub">Wikipedia</span>
                ${curatedBadge}
              </div>
            </a>
          `;
        }
      } catch(e){ /* fall through to the generic preview path below */ }
    }
  }

  try {
    const res = await fetch(`https://api.microlink.io/?url=${encodeURIComponent(url)}&palette=true`);
    const json = await res.json();
    if(json.status === 'success' && json.data){
      const d = json.data;
      const media = d.image?.url || d.screenshot?.url;
      const isVideo = !!d.video;
      const title = d.title || fallbackLabel || url;
      const desc = (d.description || '').slice(0, 140);
      const publisher = d.publisher ? `<span class="meta-pub">${d.publisher}</span>` : '';
      return `
        <a class="wiki-card" href="${url}" target="_blank" rel="noopener">
          ${media ? `<img src="${media}" alt="">` : `<div class="wiki-noimg">${isVideo ? '▶' : icon}</div>`}
          <div class="wiki-text">
            <b>${title}</b>
            <p>${desc}${desc.length === 140 ? '…' : ''}</p>
            ${publisher}
            ${curatedBadge}
          </div>
        </a>
      `;
    }
  } catch(e){ /* fall through to plain link below */ }
  return `
    <a class="wiki-card" href="${url}" target="_blank" rel="noopener">
      <div class="wiki-noimg">${icon}</div>
      <div class="wiki-text"><b>${fallbackLabel || url}</b><p>${t('openOriginalSource')}</p>${curatedBadge}</div>
    </a>
  `;
}

async function loadExternalSources(r, container){
  const clineCite = r.sources.find(s => s.source === 'Cline' && s.citations);
  const camArticle = r.sources.find(s => s.source === 'CAM' && s.article_url);
  const manual = r.manual_sources;

  if(clineCite || camArticle || manual){
    container.innerHTML = `<span class="ext-loading">${t('extLoadingSources')}</span>`;
    await renderRealCitations(clineCite ? clineCite.citations : null, camArticle ? camArticle.article_url : null, manual, container);
    return;
  }

  container.innerHTML = `<span class="ext-loading">${t('extLoadingWiki')}</span>`;
  const query = `${r.country} coup d'état ${r.year}`;
  const newsQuery = `${r.country} coup ${r.year}`;
  const newsUrl = `https://news.google.com/search?q=${encodeURIComponent(newsQuery)}`;

  const newsHtml = `
    <a class="news-link" href="${newsUrl}" target="_blank" rel="noopener">
      📰 ${t('newsLinkLabel')}
    </a>
  `;

  const summary = await wikiLookup(query);
  let wikiHtml = '';
  const match = summary ? validateWikiMatch(summary, r.country, r.year) : null;

  if(summary && summary.type !== 'disambiguation' && match.yearOk){
    const img = summary.thumbnail?.source;
    const link = summary.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${encodeURIComponent(summary.title || query)}`;
    const extract = (summary.extract || '').slice(0, 160);
    const badge = match.countryOk
      ? `<span class="match-badge ok">✓ ${t('wikiMatchOk')}</span>`
      : `<span class="match-badge partial">⚠ ${t('wikiMatchPartial')}</span>`;
    wikiHtml = `
      <a class="wiki-card" href="${link}" target="_blank" rel="noopener">
        ${img ? `<img src="${img}" alt="">` : `<div class="wiki-noimg">W</div>`}
        <div class="wiki-text">
          <b>${summary.title}</b>
          <p>${extract}${extract.length === 160 ? '…' : ''}</p>
          ${badge}
        </div>
      </a>
    `;
  } else if(summary && summary.type !== 'disambiguation'){
    // a Wikipedia page was found, but neither the year nor the country could be confirmed in its
    // title/summary — don't present it as if it were a verified match for this specific coup
    const link = summary.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${encodeURIComponent(summary.title || query)}`;
    wikiHtml = `
      <a class="wiki-card unverified" href="${link}" target="_blank" rel="noopener">
        <div class="wiki-noimg">?</div>
        <div class="wiki-text">
          <b>${summary.title}</b>
          <p>${t('wikiUnverifiedText').replace('{year}', r.year)}</p>
        </div>
      </a>
    `;
  } else {
    const fallbackLink = `https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(query)}`;
    wikiHtml = `
      <a class="wiki-card" href="${fallbackLink}" target="_blank" rel="noopener">
        <div class="wiki-noimg">W</div>
        <div class="wiki-text">
          <b>${t('wikiSearchTitle')}</b>
          <p>${t('wikiSearchDesc')}</p>
        </div>
      </a>
    `;
  }
  container.innerHTML = wikiHtml + newsHtml;
}

async function renderRealCitations(cites, camUrl, manual, container){
  const previewPromises = [];
  if(manual && manual.length){
    // Manual wiki links may be tagged with `lang` when the same article exists in multiple
    // language editions (e.g. pt/en/es Wikipedia) — show only the edition matching the current
    // UI language instead of all of them at once. Untagged entries (news links, or a lone wiki
    // link with no translation) always show as-is.
    const langTaggedWiki = manual.filter(l => l.lang && l.type === 'wiki');
    const others = manual.filter(l => !(l.lang && l.type === 'wiki'));
    const pickedWiki = langTaggedWiki.length
      ? [langTaggedWiki.find(l => l.lang === currentLang) || langTaggedWiki.find(l => l.lang === 'en') || langTaggedWiki[0]]
      : [];
    [...others, ...pickedWiki].forEach(link => {
      const fallback = link.type === 'wiki'
        ? decodeURIComponent(link.url.split('/').pop()).replace(/_/g, ' ')
        : t('journalisticSource');
      previewPromises.push(linkPreviewCard(link.url, fallback, link.type, true));
    });
  }
  if(camUrl){
    previewPromises.push(linkPreviewCard(camUrl, t('journalisticSourceCAM'), 'news'));
  }
  if(cites && cites.wikipedia && cites.wikipedia.length){
    cites.wikipedia.forEach(url => {
      const title = decodeURIComponent(url.split('/').pop()).replace(/_/g, ' ');
      previewPromises.push(linkPreviewCard(url, title, 'wiki'));
    });
  }
  const previewCards = await Promise.all(previewPromises);
  let html = previewCards.join('');

  if(cites && cites.news && cites.news.length){
    const byOutlet = {};
    cites.news.forEach(n => { (byOutlet[n.outlet] = byOutlet[n.outlet] || []).push(n); });
    Object.entries(byOutlet).forEach(([outlet, items]) => {
      html += `
        <div class="news-cite">
          <div class="outlet">📰 ${outlet}</div>
          <ul>
            ${items.map(it => `<li>“${it.headline}”${it.meta ? ` <span class="meta">— ${it.meta}</span>` : ''}</li>`).join('')}
          </ul>
        </div>
      `;
    });
  }
  if(cites && cites.other_sources && cites.other_sources.length){
    html += `<div class="other-src-note">${t('otherSourcesNote').replace('{sources}', cites.other_sources.join(', '))}</div>`;
  }
  if(!html){
    html = `<span class="ext-loading">${t('noCitationsDocumented')}</span>`;
  }
  container.innerHTML = html;
}


(function randomizeIntroStart(){
  const CYCLE = 32; // seconds, must match .intro-slide animation duration
  const offset = Math.random() * CYCLE;
  document.querySelectorAll('.intro-slide').forEach(el => {
    const base = parseFloat(el.dataset.baseDelay || '0');
    el.style.animationDelay = (base - offset) + 's';
  });
})();
function hideScr(id){ const e=document.getElementById(id); if(e) e.classList.add('hide'); }
function showScr(id){ const e=document.getElementById(id); if(e) e.classList.remove('hide'); }
function dismissIntro(){}
function showWelcome(){ showScr('tutorialScreen'); }
function showTutorial(){ hideScr('welcomeScreen'); showScr('tutorialScreen'); }
function showReading(){ hideScr('tutorialScreen'); showScr('readingScreen'); }
function enterApp(){ ['welcomeScreen','tutorialScreen','readingScreen'].forEach(hideScr); document.body.style.overflow=''; }
window.addEventListener('keydown', e => {
  if(e.key !== 'Escape') return;
  const t = document.getElementById('tutorialScreen'), r = document.getElementById('readingScreen');
  if((t && !t.classList.contains('hide')) || (r && !r.classList.contains('hide'))) enterApp();
});
(function introStats(){
  const years = COUPS_DATA.map(r => r.year);
  const nCountries = new Set(COUPS_DATA.map(r => r.country)).size;
  const yEl = document.getElementById('isYears');
  if(yEl) yEl.textContent = Math.min(...years) + '–' + Math.max(...years);
  function countUp(id, target){
    const el = document.getElementById(id);
    if(!el) return;
    const t0 = performance.now(), dur = 1500;
    function tick(t){
      const p = Math.min(1, (t - t0) / dur);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = localeNum(Math.round(target * ease));
      if(p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  countUp('isEvents', COUPS_DATA.length);
  countUp('isCountries', nCountries);
})();

search.addEventListener('input', () => {
  if(mapCountrySelected.size){
    // user is typing their own query — leave exact-country mode and clear the stale map selection
    mapCountrySelected = new Set();
    renderMap._sel = new Set();
    if(_d3Update) _d3Update(renderMap._sel);
    const card = document.getElementById('mapCountryCard');
    if(card) card.style.display = 'none';
  }
  render();
});
document.getElementById('searchClear').addEventListener('click', () => {
  search.value = '';
  search.dispatchEvent(new Event('input'));
  search.focus();
});
sortSel.addEventListener('change', render);
filterSel.addEventListener('change', render);
typeSel.addEventListener('change', render);
regionSel.addEventListener('change', render);
basesSel.addEventListener('change', render);
// Setting a period by hand replaces any years picked off the timeline — otherwise the picks would
// keep overriding the range and the handles would look inert.
yearMinEl.addEventListener('input', () => {
  if(parseInt(yearMinEl.value) > parseInt(yearMaxEl.value)) yearMinEl.value = yearMaxEl.value;
  focusYears.clear();
  updateYearSlider(); applyFilters();
});
yearMaxEl.addEventListener('input', () => {
  if(parseInt(yearMaxEl.value) < parseInt(yearMinEl.value)) yearMaxEl.value = yearMinEl.value;
  focusYears.clear();
  updateYearSlider(); applyFilters();
});
yearMinLabel.addEventListener('change', () => {
  let v = parseInt(yearMinLabel.value);
  const min = parseInt(yearMinEl.min), max = parseInt(yearMaxEl.value);
  v = isNaN(v) ? min : Math.max(min, Math.min(v, max));
  yearMinLabel.value = v;
  yearMinEl.value = v;
  focusYears.clear();
  updateYearSlider(); applyFilters();
});
yearMaxLabel.addEventListener('change', () => {
  let v = parseInt(yearMaxLabel.value);
  const min = parseInt(yearMinEl.value), max = parseInt(yearMinEl.max);
  v = isNaN(v) ? max : Math.max(min, Math.min(v, max));
  yearMaxLabel.value = v;
  yearMaxEl.value = v;
  focusYears.clear();
  updateYearSlider(); applyFilters();
});
resetBtn.addEventListener('click', () => {
  search.value = '';
  multiSel.regionSel.clear();
  multiSel.filterSel.clear();
  multiSel.typeSel.clear();
  multiSel.basesSel.clear();
  sortSel.value = 'pct_desc';
  focusYears.clear();
  // stays in compare mode, restoring the A/B halves it opens with rather than dropping out of it
  applyPeriodDefaults();
  if(compareMode){ cmpLimitA = 100; cmpLimitB = 100; }
  if(typeof clearMapSelection === 'function') clearMapSelection();
  if(typeof syncCustomSelects === 'function') syncCustomSelects();
  render();
});

showMoreBtn.addEventListener('click', () => {
  currentLimit += 100;
  renderPage();
  
});
showAllBtn.addEventListener('click', () => {
  currentLimit = Infinity;
  renderPage();
  
});

document.getElementById('showMoreBtnA').addEventListener('click', () => {
  cmpLimitA += 100;
  renderCompare();
});
document.getElementById('showAllBtnA').addEventListener('click', () => {
  cmpLimitA = Infinity;
  renderCompare();
});
document.getElementById('showMoreBtnB').addEventListener('click', () => {
  cmpLimitB += 100;
  renderCompare();
});
document.getElementById('showAllBtnB').addEventListener('click', () => {
  cmpLimitB = Infinity;
  renderCompare();
});

// --- view toggle ---
const VIEWS = {
  list: [list, showMoreWrap, document.querySelector('.toolbar'), document.querySelector('.year-range-wrap'),
         document.querySelector('.legend'), document.getElementById('typeLegend')],
};
function setView(name){
  currentView = name;
  document.querySelectorAll('.view-tab').forEach(b => b.classList.toggle('active', b.dataset.view === name));
  const mapView = document.getElementById('mapView');
  const statsViewFull = document.getElementById('statsViewFull');
  const basesViewFull = document.getElementById('basesViewFull');
  const toolbar = document.querySelector('.toolbar');
  const yearWrap = document.querySelector('.year-range-wrap');
  const legends = document.querySelectorAll('.legend, #typeLegend');
  const splitContainer = document.getElementById('split-container');
  const sortStrip = document.getElementById('sortStrip');

  const isList = name === 'list';
  const isMap  = name === 'map';
  const isStat = name === 'stats';
  const isBases = name === 'bases';

  list.style.display        = (isList || isMap) ? '' : 'none';
  showMoreWrap.style.display= isList ? '' : 'none';
  toolbar.style.display     = isStat ? 'none' : '';
  const fc = document.getElementById('filterConsole');
  if(fc) fc.style.display = '';
  if(toolbar) toolbar.style.display = '';
  if(sortStrip) sortStrip.style.display = isStat ? 'none' : '';
  yearWrap.style.display    = '';
  legends.forEach(el => el.style.display = isStat ? 'none' : '');

  // Bases tab is static reference content (definitions/citations) — it doesn't react to
  // filters, so hide all the filter/search chrome that the other tabs share.
  if(isBases){
    if(fc) fc.style.display = 'none';
    if(toolbar) toolbar.style.display = 'none';
    if(sortStrip) sortStrip.style.display = 'none';
    yearWrap.style.display = 'none';
    legends.forEach(el => el.style.display = 'none');
  }
  const statsPanelEl = document.getElementById('statsPanel');
  if(statsPanelEl) statsPanelEl.style.display = isBases ? 'none' : '';
  const cmpLayoutEl = document.getElementById('compareLayout');
  if(isBases && cmpLayoutEl) cmpLayoutEl.style.display = 'none';

  splitContainer.classList.toggle('split-mode', isMap);
  mapView.classList.toggle('show', isMap);
  statsViewFull.classList.toggle('show', isStat);
  if(basesViewFull) basesViewFull.classList.toggle('show', isBases);

  if(!isMap && renderMap._sel && renderMap._sel.size){
    renderMap._sel = new Set();
    if(_d3Update) _d3Update(renderMap._sel);
    const panel = document.getElementById('mapCountryPanel');
    if(panel) panel.style.display = 'none';
    const card = document.getElementById('mapCountryCard');
    if(card) card.style.display = 'none';
    mapCountrySelected = new Set();
    search.value = '';
    render();
  }

  if(isBases) renderBasesView(); // static reference content, unaffected by compareMode/filters

  if(!compareMode){
    if(isMap) renderMap();
    if(isStat) renderStatsView();
  } else if(!isBases){
    renderCompare();
  }
}
document.querySelectorAll('.view-tab').forEach(btn =>
  btn.addEventListener('click', () => setView(btn.dataset.view))
);

// --- map ---
const COUNTRY_COORDS = {
  'Afghanistan':[33.9,67.7],'Albania':[41.2,20.2],'Algeria':[28.0,3.0],'Angola':[-11.2,17.9],
  'Argentina':[-38.4,-63.6],'Armenia':[40.1,45.0],'Azerbaijan':[40.1,47.6],
  'Bangladesh':[23.7,90.4],'Benin':[9.3,2.3],'Bolivia':[-16.3,-63.6],
  'Brazil':[-14.2,-51.9],'Burkina Faso':[12.4,-1.6],'Burundi':[-3.4,29.9],
  'Cambodia':[12.6,105.0],'Cameroon':[5.7,12.4],'Central African Republic':[6.6,20.9],
  'Chad':[15.5,18.7],'Chile':[-35.7,-71.5],'China':[35.9,104.2],
  'Colombia':[4.6,-74.1],'Congo':[-0.2,15.8],'Cuba':[21.5,-79.9],
  'Democratic Republic of the Congo':[-4.0,21.8],'Dominican Republic':[18.7,-70.2],
  'Ecuador':[-1.8,-78.2],'Egypt':[26.8,30.8],'El Salvador':[13.8,-88.9],
  'Equatorial Guinea':[1.7,10.3],'Ethiopia':[9.1,40.5],'Fiji':[-17.7,178.1],
  'Gambia':[13.4,-15.3],'Ghana':[7.9,-1.0],'Greece':[39.1,21.8],
  'Guatemala':[15.8,-90.2],'Guinea':[10.9,-11.7],'Guinea-Bissau':[11.8,-15.2],
  'Haiti':[18.9,-72.3],'Honduras':[15.2,-86.2],'Hungary':[47.2,19.5],
  'Indonesia':[-0.8,113.9],'Iran':[32.4,53.7],'Iraq':[33.2,43.7],
  'Ivory Coast':[7.5,-5.5],'Jordan':[30.6,36.2],'Kenya':[0.0,37.9],
  'Kyrgyzstan':[41.2,74.8],'Laos':[17.9,103.0],'Lebanon':[33.9,35.9],
  'Lesotho':[-29.6,28.2],'Liberia':[6.4,-9.4],'Libya':[26.3,17.2],
  'Madagascar':[-18.8,46.9],'Mali':[17.6,-2.0],'Mauritania':[21.0,-10.9],
  'Mexico':[23.6,-102.6],'Morocco':[31.8,-7.1],'Mozambique':[-18.7,35.5],
  'Myanmar':[16.9,96.1],'Nepal':[28.4,84.1],'Nicaragua':[12.9,-85.2],
  'Niger':[17.6,8.1],'Nigeria':[9.1,8.7],'Pakistan':[30.4,69.3],
  'Panama':[8.5,-80.8],'Paraguay':[-23.4,-58.4],'Peru':[-9.2,-75.0],
  'Philippines':[12.9,121.8],'Portugal':[39.4,-8.2],'Romania':[45.9,24.9],
  'Russia':[61.5,105.3],'Rwanda':[-1.9,29.9],'Saudi Arabia':[23.9,45.1],
  'Senegal':[14.5,-14.5],'Sierra Leone':[8.5,-11.8],'Somalia':[6.0,46.2],
  'South Korea':[35.9,127.8],'South Sudan':[6.9,31.3],'Spain':[40.5,-3.7],
  'Sri Lanka':[7.9,80.8],'Sudan':[15.6,32.5],'Suriname':[3.9,-56.0],
  'Syria':[34.8,38.9],'Thailand':[15.9,100.9],'Togo':[8.6,0.8],
  'Tunisia':[33.9,9.5],'Turkey':[38.9,35.2],'Uganda':[1.4,32.3],
  'Ukraine':[49.0,31.2],'Uruguay':[-32.5,-55.8],'Venezuela':[6.4,-66.6],
  'Vietnam':[16.6,106.3],'Yemen':[15.6,48.5],'Zambia':[-13.1,27.8],
  'Zimbabwe':[-20.0,30.0],'South Vietnam':[16.0,107.0],
  'Czechoslovakia':[49.8,15.5],'Zaire':[-4.0,21.8],'Yugoslavia':[44.0,21.0],
  'Republic of Vietnam':[16.0,107.0],'Malawi':[-13.3,34.3],'Tanzania':[-6.4,34.9],
  'Mauritius':[-20.3,57.5],'Comoros':[-11.7,43.3],'Djibouti':[11.8,42.6],
  'Seychelles':[-4.7,55.5],'Cape Verde':[16.0,-24.0],'São Tomé and Príncipe':[0.2,6.6],
  'Sao Tome and Principe':[0.2,6.6],'Gabon':[-0.8,11.6],'Congo, Republic of':[-0.2,15.8],
  'Myanmar (Burma)':[16.9,96.1],'Maldives':[3.2,73.2],'Papua New Guinea':[-6.3,143.9],
  'Solomon Islands':[-9.6,160.2],'Vanuatu':[-15.4,166.9],'Tonga':[-21.2,-175.2],
  'Guatemala':[15.8,-90.2],'Belize':[17.2,-88.5],'Costa Rica':[9.7,-83.8],
  'Trinidad and Tobago':[10.7,-61.2],'Guyana':[4.9,-59.0],'Bolivia':[-16.3,-63.6],
  'Libya':[26.3,17.2],'Tunisia':[33.9,9.5],'Jordan':[30.6,36.2],
  'Tajikistan':[38.9,71.3],'Turkmenistan':[38.1,59.6],'Uzbekistan':[41.4,64.6],
  'Georgia':[42.3,43.4],'Moldova':[47.4,28.4],'Belarus':[53.7,27.9],
  'Thailand':[15.9,100.9],'Cambodia':[12.6,105.0],'Malaysia':[4.2,109.5],
};

// ISO 3166-1 numeric codes for all countries in the dataset
const ISO_NUMERIC = {
  'Afghanistan':4,'Albania':8,'Algeria':12,'Angola':24,
  'Argentina':32,'Armenia':51,'Azerbaijan':31,
  'Bahrain':48,'Bangladesh':50,'Belarus':112,'Belize':84,'Benin':204,'Bolivia':68,'Brazil':76,
  'Bulgaria':100,'Burkina Faso':854,'Burundi':108,
  'Cambodia':116,'Cameroon':120,'Cape Verde':132,'Central African Republic':140,
  'Chad':148,'Chile':152,'China':156,'Colombia':170,'Comoros':174,
  'Congo':178,'Congo, Republic of':178,'Costa Rica':188,'Cuba':192,
  'Cyprus':196,'Czechoslovakia':203,
  'Democratic Republic of the Congo':180,
  'Djibouti':262,'Dominica':212,'Dominican Republic':214,
  'East Timor':626,
  'Ecuador':218,'Egypt':818,'El Salvador':222,'Equatorial Guinea':226,'Eritrea':232,'Ethiopia':231,
  'Fiji':242,'France':250,
  'Gabon':266,'Gambia':270,'Georgia':268,'German Democratic Republic':276,'Germany':276,
  'Ghana':288,'Greece':300,'Grenada':308,
  'Guatemala':320,'Guinea':324,'Guinea-Bissau':624,'Guyana':328,
  'Haiti':332,'Honduras':340,'Hungary':348,
  'India':356,'Indonesia':360,'Iran':364,'Iraq':368,'Italy':380,'Ivory Coast':384,
  'Jamaica':388,'Japan':392,'Jordan':400,
  'Kazakhstan':398,'Kenya':404,'Kuwait':414,'Kyrgyzstan':417,
  'Laos':418,'Lebanon':422,'Lesotho':426,'Liberia':430,'Libya':434,'Luxembourg':442,
  'Madagascar':450,'Malawi':454,'Malaysia':458,'Maldives':462,'Mali':466,
  'Mauritania':478,'Mauritius':480,'Mexico':484,'Moldova':498,'Mongolia':496,
  'Montenegro':499,'Morocco':504,'Mozambique':508,'Myanmar':104,'Myanmar (Burma)':104,
  'Nepal':524,'Nicaragua':558,'Niger':562,'Nigeria':566,'North Korea':408,
  'Oman':512,
  'Pakistan':586,'Panama':591,'Papua New Guinea':598,'Paraguay':600,'Peru':604,
  'Philippines':608,'Poland':616,'Portugal':620,
  'Qatar':634,
  'Republic of Vietnam':704,'Romania':642,'Russia':643,'Rwanda':646,
  'Sao Tome and Principe':678,'São Tomé and Príncipe':678,
  'Saudi Arabia':682,'Senegal':686,'Serbia':688,'Seychelles':690,'Sierra Leone':694,
  'Solomon Islands':90,'Somalia':706,'South Africa':710,'South Korea':410,'South Sudan':728,
  'South Vietnam':704,'Spain':724,'Sri Lanka':144,'St. Kitts & Nevis':659,
  'Sudan':729,'Suriname':740,'Swaziland':748,'Syria':760,
  'Tajikistan':762,'Tanzania':834,'Thailand':764,'Togo':768,'Tonga':776,
  'Trinidad and Tobago':780,'Tunisia':788,'Turkey':792,'Turkmenistan':795,
  'Uganda':800,'Ukraine':804,'United Arab Emirates':784,'United States':840,'Uruguay':858,
  'Uzbekistan':860,
  'Vanuatu':548,'Venezuela':862,'Vietnam':704,
  'Yemen':887,'Yemen Arab Republic; N. Yemen':887,'Yemen People\'s Republic; S. Yemen':887,
  'Yugoslavia':891,
  'Zambia':894,'Zaire':180,'Zimbabwe':716,
};

let _worldData = null;
let _d3Update  = null;
let _d3Ready   = false;

// --- legacy stubs so old references don't crash ---
function _separateDots(dots, maxShift, iters){
  maxShift = maxShift || 14;
  iters = iters || 120;
  dots.forEach(d => { d.ox = d.lx; d.oy = d.ly; });
  for(let it = 0; it < iters; it++){
    let moved = false;
    for(let i = 0; i < dots.length; i++){
      for(let j = i+1; j < dots.length; j++){
        const ri = Math.min(3 + dots[i].d.total * 0.7, 9);
        const rj = Math.min(3 + dots[j].d.total * 0.7, 9);
        const minD = ri + rj + 2;
        const dx = dots[j].lx - dots[i].lx;
        const dy = dots[j].ly - dots[i].ly;
        const dist = Math.sqrt(dx*dx + dy*dy) || 0.01;
        if(dist < minD){
          const overlap = (minD - dist) * 0.5;
          const nx = dx/dist, ny = dy/dist;
          const di = Math.hypot(dots[i].lx - dots[i].ox, dots[i].ly - dots[i].oy);
          const dj = Math.hypot(dots[j].lx - dots[j].ox, dots[j].ly - dots[j].oy);
          const pi = Math.min(overlap, Math.max(0, maxShift - di));
          const pj = Math.min(overlap, Math.max(0, maxShift - dj));
          if(pi > 0.01){ dots[i].lx -= nx*pi; dots[i].ly -= ny*pi; moved = true; }
          if(pj > 0.01){ dots[j].lx += nx*pj; dots[j].ly += ny*pj; moved = true; }
        }
      }
    }
    if(!moved) break;
  }
}

function _buildMapDots(W, H){
  if(_mapDots) return;
  const byC = {};
  COUPS_DATA.forEach(r => {
    if(!byC[r.country]) byC[r.country] = {total:0, pctSum:0, events:[]};
    byC[r.country].total++;
    byC[r.country].pctSum += adjustedPercent(r);
    byC[r.country].events.push(r);
  });
  _mapDots = [];
  Object.entries(byC).forEach(([country, d]) => {
    const c = COUNTRY_COORDS[country];
    if(!c) return;
    _mapDots.push({
      lx: (c[1] + 180) / 360 * W,
      ly: (78.4 - c[0]) / 135.3 * H,
      country, d
    });
  });
  _separateDots(_mapDots);
}

function mapTooltipDonut(segments, diameter){
  const strokeW = Math.round(diameter * 0.30);
  const r = (diameter - strokeW) / 2;
  const cx = diameter / 2, cy = diameter / 2;
  const total = segments.reduce((s, g) => s + g.n, 0);
  if(!total) return `<svg width="${diameter}" height="${diameter}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="${strokeW}"/></svg>`;
  const active = segments.filter(s => s.n > 0);
  if(active.length === 1){
    return `<svg width="${diameter}" height="${diameter}" style="display:block"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${active[0].col}" stroke-width="${strokeW}"/></svg>`;
  }
  let paths = '';
  let cumAng = -Math.PI / 2;
  for(const seg of segments){
    if(!seg.n) continue;
    const angle = (seg.n / total) * 2 * Math.PI;
    const endAng = cumAng + angle;
    const x1 = cx + r * Math.cos(cumAng);
    const y1 = cy + r * Math.sin(cumAng);
    const x2 = cx + r * Math.cos(endAng);
    const y2 = cy + r * Math.sin(endAng);
    const largeArc = angle > Math.PI ? 1 : 0;
    paths += `<path d="M${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${largeArc},1 ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="${seg.col}" stroke-width="${strokeW}" stroke-linecap="butt"/>`;
    cumAng = endAng;
  }
  return `<svg width="${diameter}" height="${diameter}" style="display:block">${paths}</svg>`;
}

function renderMap(){
  if(!renderMap._sel) renderMap._sel = new Set(); // set of selected country names — supports multi-select
  const tooltip = document.getElementById('mapTooltip');
  const wrap    = document.getElementById('mapSvgWrap');

  // #mapLegend starts as static markup and is otherwise only rebuilt when the user clicks a
  // map-mode button — refresh it on every renderMap() call so entering the tab (or switching
  // language) never leaves it showing stale/wrong-language text.
  const mapLeg = document.getElementById('mapLegend');
  if(mapLeg) mapLeg.innerHTML = mapLegendHTML(mainMapMode);

  // Aggregate data per country
  const byC = {};
  COUPS_DATA.forEach(r => {
    if(!byC[r.country]) byC[r.country] = {total:0, pctSum:0, events:[]};
    byC[r.country].total++;
    byC[r.country].pctSum += adjustedPercent(r);
    byC[r.country].events.push(r);
  });

  // ISO numeric → {country, d}
  const isoMap = {};
  Object.entries(byC).forEach(([name, d]) => {
    const iso = ISO_NUMERIC[name];
    if(iso) isoMap[iso] = {country: name, d};
  });

  function getCol(d, sel, isSel){
    if(!d) return '#B8B4A8';
    const avg = d.pctSum / d.total;
    const base = avg >= 80 ? '#3F5C3A' : avg >= 55 ? '#9C7C2C' : avg >= 30 ? '#B5604C' : '#8C2F1E';
    return (sel.size && !isSel) ? base + '44' : base;
  }
  // Dominant event type (sucesso/tentativa/conspiração) for a country's filtered events —
  // exact proportions are already shown in the hover tooltip's type donut.
  function dominantType(fd){
    const byType = {success:0, attempt:0, conspiracy:0};
    fd.events.forEach(r => { byType[r.event_type] = (byType[r.event_type]||0) + 1; });
    return Object.keys(byType).reduce((a,b) => byType[b] > byType[a] ? b : a);
  }

  // If SVG already rendered, just refresh fills
  if(_d3Ready){
    if(_d3Update) _d3Update(renderMap._sel);
    return;
  }
  _d3Ready = true;

  const W = 960, H = 500;
  const svg = d3.select(wrap).append('svg')
    .attr('viewBox', `0 0 ${W} ${H}`)
    .attr('width', '100%')
    .style('display', 'block')
    .style('background', '#DCD5C2');

  const proj = d3.geoNaturalEarth1()
    .scale(W / 6.28)
    .translate([W / 2, H / 2]);

  const pathFn = d3.geoPath().projection(proj);
  const g = svg.append('g');

  // Graticule (subtle grid lines)
  g.append('path')
    .datum(d3.geoGraticule()())
    .attr('fill', 'none')
    .attr('stroke', 'rgba(100,95,85,0.10)')
    .attr('stroke-width', 0.5)
    .attr('d', pathFn);

  // D3 zoom/pan
  const zoom = d3.zoom()
    .scaleExtent([1, 8])
    .on('zoom', ev => {
      g.attr('transform', ev.transform);
      tooltip.style.display = 'none';
    });
  svg.call(zoom);
  window.mapZoomBy = k => svg.transition().duration(250).call(zoom.scaleBy, +k || 1);
  window.mapZoomReset = () => svg.transition().duration(250).call(zoom.transform, d3.zoomIdentity);

  function initMap(world){
    const features = topojson.feature(world, world.objects.countries).features;

    g.selectAll('path.cp')
      .data(features)
      .join('path')
        .attr('class', 'cp')
        .attr('d', pathFn)
        .attr('fill', d => {
          const info = isoMap[+d.id];
          return getCol(info ? info.d : null, renderMap._sel, !!info && renderMap._sel.has(info.country));
        })
        .attr('stroke', '#ECE7DA')
        .attr('stroke-width', 0.4)
        .style('cursor', d => isoMap[+d.id] ? 'pointer' : 'default')
        .on('mousemove', function(ev, d){
          const info = isoMap[+d.id];
          if(!info){ tooltip.style.display = 'none'; return; }
          const fd = _filteredByC[info.country];
          if(!fd){ tooltip.style.display = 'none'; return; }
          const avg = (fd.pctSum / fd.total).toFixed(0);
          const byLevel = {h:0,m:0,l:0,v:0};
          const byType  = {success:0,attempt:0,conspiracy:0};
          fd.events.forEach(r => {
            // breakdown by literal ratio; the average above comes from the adjusted sum
            const pct = r.percent;
            byLevel[pct >= 97 ? 'h' : pct >= 64 ? 'm' : pct >= 30 ? 'l' : 'v']++;
            byType[r.event_type] = (byType[r.event_type]||0) + 1;
          });
          const lvlSegs = [
            {n:byLevel.h, col:'#3F5C3A'},{n:byLevel.m, col:'#9C7C2C'},
            {n:byLevel.l, col:'#B5604C'},{n:byLevel.v, col:'#8C2F1E'}
          ];
          const typSegs = [
            {n:byType.success||0,    col:'#3D7691'},
            {n:byType.attempt||0,    col:'#C1701C'},
            {n:byType.conspiracy||0, col:'#5B5142'}
          ];
          const D = 50;
          tooltip.innerHTML = `
            <b style="font-size:12px">${flagEmoji(info.country)} ${countryName(info.country)}</b><br>
            <span style="opacity:.75">${fd.total} ${fd.total!==1 ? t('statEvents') : t('eventSingular')} · ${avg}% ${t('consistencyWord')}</span>
            <div style="display:flex;gap:14px;margin-top:8px;align-items:center">
              <div style="text-align:center">${mapTooltipDonut(lvlSegs,D)}<div style="font-size:9px;opacity:.5;margin-top:3px">${t('consistencyWord')}</div></div>
              <div style="text-align:center">${mapTooltipDonut(typSegs,D)}<div style="font-size:9px;opacity:.5;margin-top:3px">${t('typeWord')}</div></div>
            </div>
            <div style="font-size:9px;opacity:.45;margin-top:6px">${t('mapTipClickDetails')}</div>`;
          tooltip.style.display = 'block';
          tooltip.style.left = (ev.clientX + 16) + 'px';
          tooltip.style.top  = (ev.clientY - 10) + 'px';
        })
        .on('mouseleave', () => { tooltip.style.display = 'none'; })
        .on('click', function(ev, d){
          tooltip.style.display = 'none';
          const info = isoMap[+d.id];
          if(info){
            const fd = _filteredByC[info.country];
            if(!fd) return; // country not in current filter — ignore click
            toggleMapCountry(info.country);
          } else {
            clearMapSelection();
          }
        });

    // Circles centered on each country (sized by event count, above country fills)
    const dotFeatures = features.filter(d => {
      if(!isoMap[+d.id]) return false;
      const [cx, cy] = dotCenter(d, pathFn, proj);
      return !isNaN(cx) && !isNaN(cy);
    });

    g.append('g').attr('class', 'dots')
      .selectAll('circle')
      .data(dotFeatures)
      .join('circle')
        .attr('class', 'cp-dot')
        .attr('cx', d => dotCenter(d, pathFn, proj)[0])
        .attr('cy', d => dotCenter(d, pathFn, proj)[1])
        .attr('r', d => {
          const info = isoMap[+d.id];
          return Math.min(2.5 + info.d.total * 0.22, 7);
        })
        .attr('fill', d => {
          const info = isoMap[+d.id];
          const avg = info.d.pctSum / info.d.total;
          return avg >= 80 ? '#3F5C3A' : avg >= 55 ? '#9C7C2C' : avg >= 30 ? '#B5604C' : '#8C2F1E';
        })
        .attr('stroke', '#ECE7DA')
        .attr('stroke-width', 0.8)
        .attr('opacity', 0.92)
        .style('pointer-events', 'none');

    _d3Update = function(sel){
      const maxTotal = Math.max(1, ...Object.values(_filteredByC).map(v => v.total));
      const countCol = fd => {
        const t = fd.total / maxTotal;
        return t >= 0.75 ? '#3B3027' : t >= 0.5 ? '#5B5142' : t >= 0.25 ? '#9C7C2C' : '#C4A96B';
      };
      g.selectAll('path.cp')
        .attr('fill', d => {
          const info = isoMap[+d.id];
          if(!info) return '#B8B4A8';
          const fd = _filteredByC[info.country];
          if(!fd) return '#B8B4A8';
          if(mainMapMode === 'count'){
            const base = countCol(fd);
            return (sel.size && !sel.has(info.country)) ? base + '44' : base;
          }
          if(mainMapMode === 'type'){
            const base = TYPE_COLORS[dominantType(fd)];
            return (sel.size && !sel.has(info.country)) ? base + '44' : base;
          }
          return getCol(fd, sel, sel.has(info.country));
        })
        .attr('stroke-width', d => {
          const info = isoMap[+d.id];
          return (info && sel.has(info.country)) ? 1.8 : 0.4;
        });
      g.selectAll('circle.cp-dot')
        .attr('r', d => {
          if(mainMapMode !== 'full') return 0;
          const info = isoMap[+d.id];
          if(!info) return 0;
          const fd = _filteredByC[info.country];
          return fd ? Math.min(2.5 + fd.total * 0.22, 7) : 0;
        })
        .attr('fill', d => {
          const info = isoMap[+d.id];
          if(!info) return '#B8B4A8';
          const fd = _filteredByC[info.country];
          if(!fd) return '#B8B4A8';
          const avg = fd.pctSum / fd.total;
          return avg >= 80 ? '#3F5C3A' : avg >= 55 ? '#9C7C2C' : avg >= 30 ? '#B5604C' : '#8C2F1E';
        })
        .attr('opacity', d => {
          if(mainMapMode !== 'full') return 0;
          const info = isoMap[+d.id];
          if(!info) return 0;
          const fd = _filteredByC[info.country];
          if(!fd) return 0;
          return (sel.size && !sel.has(info.country)) ? 0.25 : 0.92;
        })
        .attr('stroke-width', d => {
          const info = isoMap[+d.id];
          return (info && sel.has(info.country)) ? 1.5 : 0.8;
        });
      syncMapRegionBtns();
    };

    _d3Update(renderMap._sel);
  }

  if(_worldData){ initMap(_worldData); }
  else {
    d3.json('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json')
      .then(w => { _worldData = w; initMap(w); });
  }
}

function toggleMapCountry(country){
  if(!renderMap._sel) renderMap._sel = new Set();
  if(renderMap._sel.has(country)) renderMap._sel.delete(country);
  else renderMap._sel.add(country);
  if(_d3Update) _d3Update(renderMap._sel);
  showMapSelection();
}

// Selects (or, if already fully selected, deselects) every country in a région at once — so a
// whole région can be inspected in bloc, exactly like a single country, reusing the same
// multi-select card/list aggregation.
const MAP_REGIONS = ['África', 'Américas', 'Ásia e Pacífico', 'Europa', 'Oriente Médio'];

function toggleMapRegion(region){
  if(!renderMap._sel) renderMap._sel = new Set();
  const countriesInRegion = Object.keys(COUNTRY_REGIONS).filter(c => COUNTRY_REGIONS[c] === region && _filteredByC[c]);
  if(!countriesInRegion.length) return;
  const allSelected = countriesInRegion.every(c => renderMap._sel.has(c));
  countriesInRegion.forEach(c => {
    if(allSelected) renderMap._sel.delete(c);
    else renderMap._sel.add(c);
  });
  if(_d3Update) _d3Update(renderMap._sel);
  showMapSelection();
}

function syncMapRegionBtns(){
  document.querySelectorAll('#mapRegionBtns .cmp-map-mode-btn').forEach(btn => {
    const region = btn.dataset.region;
    const countriesInRegion = Object.keys(COUNTRY_REGIONS).filter(c => COUNTRY_REGIONS[c] === region && _filteredByC[c]);
    const allSelected = countriesInRegion.length > 0 && renderMap._sel && countriesInRegion.every(c => renderMap._sel.has(c));
    btn.classList.toggle('active', !!allSelected);
  });
}

function showMapSelection(){
  const countries = [...renderMap._sel];
  const card = document.getElementById('mapCountryCard');
  const panel = document.getElementById('mapCountryPanel');
  const _mapAnchor = document.getElementById('mapSvgWrap');
  const _mapTop = _mapAnchor ? _mapAnchor.getBoundingClientRect().top : 0;

  if(countries.length === 0){
    card.style.display = 'none';
    mapCountrySelected = new Set();
    search.value = '';
    render();
    if(_mapAnchor) window.scrollBy(0, Math.round(_mapAnchor.getBoundingClientRect().top - _mapTop));
    return;
  }

  // Aggregate across every selected country using the map's own (year/região/nível/tipo/bases
  // filtered, selection-independent) data, so a freshly clicked country shows up immediately.
  const events = [];
  countries.forEach(c => { const fd = _filteredByC[c]; if(fd) events.push(...fd.events); });
  const byType  = {success:0, attempt:0, conspiracy:0};
  const byLevel = {h:0, m:0, l:0, v:0};
  let yMin = Infinity, yMax = -Infinity, pctSum = 0;
  events.forEach(r => {
    byType[r.event_type] = (byType[r.event_type]||0)+1;
    // the breakdown counts each event by its own literal ratio; only the mean below is adjusted
    const pct = r.percent;
    byLevel[pct >= 97 ? 'h' : pct >= 64 ? 'm' : pct >= 30 ? 'l' : 'v']++;
    if(r.year < yMin) yMin = r.year;
    if(r.year > yMax) yMax = r.year;
    pctSum += adjustedPercent(r);
  });
  const avgPct = events.length ? (pctSum / events.length).toFixed(1) : '0.0';
  const lvlSegs = [
    {n:byLevel.h, col:'#3F5C3A'},{n:byLevel.m, col:'#9C7C2C'},
    {n:byLevel.l, col:'#B5604C'},{n:byLevel.v, col:'#8C2F1E'}
  ];
  const typSegs = [
    {n:byType.success||0,    col:'#3D7691'},
    {n:byType.attempt||0,    col:'#C1701C'},
    {n:byType.conspiracy||0, col:'#5B5142'}
  ];
  const D = 62;
  const periodo = events.length ? (yMin === yMax ? yMin : yMin + '–' + yMax) : '–';

  // Collapse any région that's selected in full into a single summary chip instead of
  // listing every one of its countries — keeps "select a whole região" readable in the header.
  const selSet = new Set(countries);
  const fullRegions = MAP_REGIONS.filter(region => {
    const regionCountries = Object.keys(COUNTRY_REGIONS).filter(c => COUNTRY_REGIONS[c] === region && _filteredByC[c]);
    return regionCountries.length > 0 && regionCountries.every(c => selSet.has(c));
  });
  const regionCoveredCountries = new Set();
  fullRegions.forEach(region => {
    Object.keys(COUNTRY_REGIONS).filter(c => COUNTRY_REGIONS[c] === region).forEach(c => regionCoveredCountries.add(c));
  });
  const looseCountries = countries.filter(c => !regionCoveredCountries.has(c));

  const chipsHTML = [
    ...fullRegions.map(region => `<span class="mcc-chip mcc-chip-region">${regionName(region)}<button class="mcc-chip-x" data-region="${escAttr(region)}" title="${t('mccRemoveRegion')}">✕</button></span>`),
    ...looseCountries.map(c => `<span class="mcc-chip">${flagEmoji(c)} ${countryName(c)}<button class="mcc-chip-x" data-country="${escAttr(c)}" title="${t('mccRemove')}">✕</button></span>`)
  ].join('');

  const headHTML = (countries.length === 1 && fullRegions.length === 0)
    ? `<span>${flagEmoji(countries[0])}</span><span>${countryName(countries[0])}</span>`
    : `<div class="mcc-chips">${chipsHTML}</div>`;

  card.innerHTML = `
    <div class="mcc-head">
      ${headHTML}
      <button class="mcc-close" onclick="clearMapSelection()">✕ ${t('resetBtnLbl')}</button>
    </div>
    <div class="mcc-kpis">
      <div class="mcc-kpi"><div class="mcc-kpi-n">${events.length}</div><div>${events.length!==1 ? t('statEvents') : t('eventSingular')}${countries.length>1?` · ${countries.length} ${t('statCountries')}`:''}</div></div>
      <div class="mcc-kpi"><div class="mcc-kpi-n">${avgPct}%</div><div>${t('consistencyWord')}</div></div>
      <div class="mcc-kpi"><div class="mcc-kpi-n">${periodo}</div><div>${t('statPeriod')}</div></div>
    </div>
    <div class="mcc-body">
      <div class="mcc-charts">
        <div class="mcc-chart">
          ${mapTooltipDonut(lvlSegs, D)}
          <div class="mcc-chart-info">
            <div class="mcc-chart-ttl">${t('mccConsistencyTitle')}</div>
            <div class="mcc-dld"><span style="background:#3F5C3A"></span>${t('mccSources6')} <b>${byLevel.h}</b></div>
            <div class="mcc-dld"><span style="background:#9C7C2C"></span>${t('mccSources45')} <b>${byLevel.m}</b></div>
            <div class="mcc-dld"><span style="background:#B5604C"></span>${t('mccSources23')} <b>${byLevel.l}</b></div>
            <div class="mcc-dld"><span style="background:#8C2F1E"></span>${t('mccSources1')} <b>${byLevel.v}</b></div>
          </div>
        </div>
        <div class="mcc-chart">
          ${mapTooltipDonut(typSegs, D)}
          <div class="mcc-chart-info">
            <div class="mcc-chart-ttl">${t('mccTypeTitle')}</div>
            <div class="mcc-dld"><span style="background:#3D7691"></span>${t('typeSuccess')}: <b>${byType.success||0}</b></div>
            <div class="mcc-dld"><span style="background:#C1701C"></span>${t('typeAttempt')}: <b>${byType.attempt||0}</b></div>
            <div class="mcc-dld"><span style="background:#5B5142"></span>${t('mccConspirAbbrev')} <b>${byType.conspiracy||0}</b></div>
          </div>
        </div>
      </div>
    </div>
  `;
  card.style.display = 'block';
  panel.style.display = 'none';
  card.querySelectorAll('.mcc-chip-x').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      if(btn.dataset.region) toggleMapRegion(btn.dataset.region);
      else toggleMapCountry(btn.dataset.country);
    });
  });

  // Filter main list to show these countries — keeping the map anchored in place
  mapCountrySelected = new Set(countries);
  search.value = countries.length === 1 ? countryName(countries[0]) : '';
  render();
  if(_mapAnchor) window.scrollBy(0, Math.round(_mapAnchor.getBoundingClientRect().top - _mapTop));
}

function clearMapSelection(){
  const _mapAnchor = document.getElementById('mapSvgWrap');
  const _mapTop = _mapAnchor ? _mapAnchor.getBoundingClientRect().top : 0;
  renderMap._sel = new Set();
  if(_d3Update) _d3Update(renderMap._sel);
  document.getElementById('mapCountryCard').style.display = 'none';
  const panel = document.getElementById('mapCountryPanel');
  panel.style.display = 'none';
  mapCountrySelected = new Set();
  search.value = '';
  render();
  if(_mapAnchor) window.scrollBy(0, Math.round(_mapAnchor.getBoundingClientRect().top - _mapTop));
}

function toggleCompare(){
  const _btnRef = document.getElementById('compareBtn');
  const _topBefore = _btnRef.getBoundingClientRect().top;
  compareMode = !compareMode;
  const btn = document.getElementById('compareBtn');
  const wrap = document.getElementById('compareWrap');
  const cmpLayout = document.getElementById('compareLayout');
  const statsPanel = document.getElementById('statsPanel');
  const splitContainer = document.getElementById('split-container');
  const aLabel = document.getElementById('periodALabel');

  btn.classList.toggle('active', compareMode);
  document.body.classList.toggle('cmp-mode', compareMode);
  aLabel.style.display = compareMode ? 'inline' : 'none';
  wrap.style.display = compareMode ? 'block' : 'none';

  // B slider handles
  yearBMinRange.style.display = compareMode ? '' : 'none';
  yearBMaxRange.style.display = compareMode ? '' : 'none';
  dualRangeFillB.style.display = compareMode ? 'block' : 'none';
  rangeGripB.style.display = compareMode ? 'block' : 'none';

  if(compareMode){
    applyPeriodDefaults();

    // Hide list/map content, show compare layout
    splitContainer.style.display = 'none';
    cmpLayout.classList.add('show');
    cmpLimitA = 100;
    cmpLimitB = 100;
    if(typeof syncCustomSelects === 'function') syncCustomSelects();
    renderCompare();
  } else {
    // Restore normal layout
    splitContainer.style.display = '';
    cmpLayout.classList.remove('show');
    document.getElementById('comparePanel').style.display = 'none';
    _d3ReadyMap = {};
    _d3UpdateMap = {};
    cmpLayout.style.display = '';
    // Compare mode split the period into A/B halves — restore the full range on exit
    yearMinEl.value = yearMinEl.min;
    yearMaxEl.value = yearMaxEl.max;
    updateYearSlider();
    render();
    if(currentView === 'stats') renderStatsView();
  }
  // keep the Comparar button under the cursor despite layout changes above it
  window.scrollBy(0, Math.round(_btnRef.getBoundingClientRect().top - _topBefore));
}

function renderCompare(){
  if(!compareMode) return;
  const yALo = parseInt(yearMinEl.value);
  const yAHi = parseInt(yearMaxEl.value);
  const yBLo = parseInt(yearBMinRange.value) || yALo;
  const yBHi = parseInt(yearBMaxRange.value) || yAHi;

  // the B controls reach here without going through applyFilters(), so refresh the reset button
  // and the active-filter highlights from here too
  updateActiveFilters();

  const q = search.value.trim().toLowerCase();
  const base = mapCountrySelected.size
    ? getDataset().filter(r => mapCountrySelected.has(r.country))
    : (q ? getDataset().filter(r => countryMatchesQuery(r.country, q) || String(r.year).includes(q)) : getDataset());

  // picks come from clicking the timeline, which drives period A — B keeps its own plain range
  const dataA = sortData(base.filter(r => passesFiltersForSide(r, 'A') && inFocusPeriod(r.year, yALo, yAHi)));
  const dataB = sortData(base.filter(r => passesFiltersForSide(r, 'B') && r.year >= yBLo && r.year <= yBHi));
  renderTimeline(dataA.concat(dataB), yALo, yAHi);

  // Update pane headers
  const cmpPeriodA = document.getElementById('cmpPeriodA');
  const cmpPeriodB = document.getElementById('cmpPeriodB');
  const cmpCountA  = document.getElementById('cmpCountA');
  const cmpCountB  = document.getElementById('cmpCountB');
  if(cmpPeriodA) cmpPeriodA.textContent = yALo + '–' + yAHi;
  if(cmpPeriodB) cmpPeriodB.textContent = yBLo + '–' + yBHi;
  if(cmpCountA)  cmpCountA.textContent  = dataA.length + ' eventos';
  if(cmpCountB)  cmpCountB.textContent  = dataB.length + ' eventos';
  renderSideMarkers('A', document.getElementById('cmpMarkersA'));
  renderSideMarkers('B', document.getElementById('cmpMarkersB'));

  // Render combined comparison header (replaces the single main header) — except
  // in stats view, where the comparative tables below cover the same information
  const isMapView  = currentView === 'map';
  const isStatView = currentView === 'stats';
  renderCompareHeader(dataA, dataB, yALo, yAHi, yBLo, yBHi);

  const wrapA    = document.getElementById('mapSvgWrapA');
  const wrapB    = document.getElementById('mapSvgWrapB');
  const listA    = document.getElementById('listA');
  const listB    = document.getElementById('listB');
  const statsA   = document.getElementById('statsViewA');
  const statsB   = document.getElementById('statsViewB');
  const modeBtns = document.getElementById('cmpMapModeBtns');
  const showMoreWrapA = document.getElementById('showMoreWrapA');
  const showMoreWrapB = document.getElementById('showMoreWrapB');

  // Hide all pane content first
  [wrapA, wrapB].forEach(el => { if(el) el.style.display = 'none'; });
  [listA, listB].forEach(el => { if(el) el.style.display = 'none'; });
  [statsA, statsB].forEach(el => { if(el) el.classList.remove('show'); });
  [showMoreWrapA, showMoreWrapB].forEach(el => { if(el) el.classList.remove('show'); });
  if(modeBtns) modeBtns.classList.remove('show');
  const cmpLayoutEl = document.getElementById('compareLayout');
  if(cmpLayoutEl) cmpLayoutEl.style.display = isStatView ? 'none' : '';

  if(isMapView){
    if(modeBtns) modeBtns.classList.add('show');
    if(wrapA) wrapA.style.display = 'block';
    if(wrapB) wrapB.style.display = 'block';
    renderMapFor(dataA, wrapA, 'A');
    renderMapFor(dataB, wrapB, 'B');
  } else if(isStatView){
    const svf = document.getElementById('statsViewFull');
    if(svf){ svf.classList.add('show'); renderCompareStatsTables(dataA, dataB, yALo, yAHi, yBLo, yBHi, svf); }
  } else {
    if(listA){ listA.style.display = ''; renderListToEl(dataA, listA, cmpLimitA); }
    if(listB){ listB.style.display = ''; renderListToEl(dataB, listB, cmpLimitB); }
    updateCmpShowMore('A', showMoreWrapA, dataA, cmpLimitA);
    updateCmpShowMore('B', showMoreWrapB, dataB, cmpLimitB);
  }
}

function updateCmpShowMore(key, wrapEl, data, limit){
  if(!wrapEl) return;
  if(!data || data.length === 0){ wrapEl.classList.remove('show'); return; }
  const shown = Math.min(limit, data.length);
  const remaining = data.length - shown;
  const countEl = document.getElementById('showMoreCount' + key);
  const moreBtn = document.getElementById('showMoreBtn' + key);
  if(countEl) countEl.textContent = t('showingCount').replace('{shown}', shown).replace('{total}', data.length);
  if(remaining > 0){
    if(moreBtn) moreBtn.textContent = t('showMoreN').replace('{n}', Math.min(100, remaining));
    wrapEl.classList.add('show');
  } else {
    wrapEl.classList.remove('show');
  }
}

function mapLegendHTML(mode){
  if(mode === 'count'){
    return `
      <div class="ml-title">${t('mapLegendEventsRelative')}</div>
      <div class="ml-row"><span class="ml-swatch" style="background:#3B3027"></span>≥ 75%</div>
      <div class="ml-row"><span class="ml-swatch" style="background:#5B5142"></span>50 – 74%</div>
      <div class="ml-row"><span class="ml-swatch" style="background:#9C7C2C"></span>25 – 49%</div>
      <div class="ml-row"><span class="ml-swatch" style="background:#C4A96B"></span>&lt; 25%</div>
      <div class="ml-row" style="margin-top:4px"><span class="ml-swatch" style="background:#B8B4A8"></span>${t('mapLegendNoData')}</div>
    `;
  }
  if(mode === 'type'){
    return `
      <div class="ml-title">${t('mapLegendDominantType')}</div>
      <div class="ml-row"><span class="ml-swatch" style="background:${TYPE_COLORS.success}"></span>${t('typeSuccess')}</div>
      <div class="ml-row"><span class="ml-swatch" style="background:${TYPE_COLORS.attempt}"></span>${t('typeAttempt')}</div>
      <div class="ml-row"><span class="ml-swatch" style="background:${TYPE_COLORS.conspiracy}"></span>${t('typeConspiracy')}</div>
      <div class="ml-row" style="margin-top:4px"><span class="ml-swatch" style="background:#B8B4A8"></span>${t('mapLegendNoData')}</div>
    `;
  }
  let html = `
    <div class="ml-title">${t('mapLegendAvgConsistency')}</div>
    <div class="ml-row"><span class="ml-swatch" style="background:#3F5C3A"></span>≥ 80%</div>
    <div class="ml-row"><span class="ml-swatch" style="background:#9C7C2C"></span>55 – 79%</div>
    <div class="ml-row"><span class="ml-swatch" style="background:#B5604C"></span>30 – 54%</div>
    <div class="ml-row"><span class="ml-swatch" style="background:#8C2F1E"></span>&lt; 30%</div>
    <div class="ml-row" style="margin-top:4px"><span class="ml-swatch" style="background:#B8B4A8"></span>${t('mapLegendNoData')}</div>
  `;
  if(mode === 'full'){
    html += `
      <div style="border-top:1px solid var(--line);margin-top:6px;padding-top:6px">
        <div class="ml-title">${t('mapLegendEventsCircle')}</div>
        <div style="display:flex;gap:6px;align-items:flex-end">
          <div style="display:flex;flex-direction:column;align-items:center;gap:2px">
            <svg width="12" height="12" viewBox="0 0 16 16"><circle cx="8" cy="8" r="3" fill="rgba(91,81,66,0.65)" stroke="#ECE7DA" stroke-width="0.8"/></svg>
            <span class="ml-sz-lbl">1</span>
          </div>
          <div style="display:flex;flex-direction:column;align-items:center;gap:2px">
            <svg width="12" height="12" viewBox="0 0 16 16"><circle cx="8" cy="8" r="5" fill="rgba(91,81,66,0.65)" stroke="#ECE7DA" stroke-width="0.8"/></svg>
            <span class="ml-sz-lbl">~10</span>
          </div>
          <div style="display:flex;flex-direction:column;align-items:center;gap:2px">
            <svg width="12" height="12" viewBox="0 0 16 16"><circle cx="8" cy="8" r="7.5" fill="rgba(91,81,66,0.65)" stroke="#ECE7DA" stroke-width="0.8"/></svg>
            <span class="ml-sz-lbl">20+</span>
          </div>
        </div>
      </div>
    `;
  }
  return html;
}

function renderMapFor(data, wrapEl, key){
  if(!wrapEl) return;
  wrapEl.style.display = 'block';

  const buildIsoMap = (rows) => {
    const m = {};
    rows.forEach(r => {
      const code = ISO_NUMERIC[r.country];
      if(!code) return;
      if(!m[code]) m[code] = {country:r.country, total:0, pctSum:0, byType:{success:0, attempt:0, conspiracy:0}};
      m[code].total++;
      m[code].pctSum += adjustedPercent(r);
      m[code].byType[r.event_type] = (m[code].byType[r.event_type]||0) + 1;
    });
    return m;
  };

  let isoMapLocal = buildIsoMap(data);

  if(_d3ReadyMap[key]){
    isoMapLocal = buildIsoMap(data);
    if(_d3UpdateMap[key]) _d3UpdateMap[key](isoMapLocal, cmpMapMode);
    const legendEl = wrapEl.querySelector('.map-legend-cmp');
    if(legendEl) legendEl.innerHTML = mapLegendHTML(cmpMapMode);
    return;
  }

  wrapEl.innerHTML = '';

  const W = 500, H = 270;
  const svg = d3.select(wrapEl).append('svg')
    .attr('viewBox', `0 0 ${W} ${H}`)
    .attr('preserveAspectRatio', 'xMidYMid meet')
    .style('display','block').style('width','100%').style('height','auto')
    .style('background','#DCD5C2');

  const legendEl = document.createElement('div');
  legendEl.className = 'map-legend-cmp';
  legendEl.innerHTML = mapLegendHTML(cmpMapMode);
  wrapEl.appendChild(legendEl);

  const projection = d3.geoNaturalEarth1().scale(85).translate([W/2, H/2]);
  const pathFn = d3.geoPath().projection(projection);
  const g = svg.append('g');

  // Graticule (subtle grid lines) — same as the main map. non-scaling-stroke keeps the line
  // weight constant when "Ampliar mapas" scales this SVG up, instead of getting visibly thicker.
  g.append('path')
    .datum(d3.geoGraticule()())
    .attr('fill', 'none')
    .attr('stroke', 'rgba(100,95,85,0.10)')
    .attr('stroke-width', 0.5)
    .attr('vector-effect', 'non-scaling-stroke')
    .attr('d', pathFn);

  const getConsensusCol = (info) => {
    if(!info) return '#B8B4A8';
    const avg = info.pctSum / info.total;
    return avg >= 80 ? '#3F5C3A' : avg >= 55 ? '#9C7C2C' : avg >= 30 ? '#B5604C' : '#8C2F1E';
  };

  const getCountCol = (info, maxTotal) => {
    if(!info) return '#B8B4A8';
    const t = info.total / maxTotal;
    return t >= 0.75 ? '#3B3027' : t >= 0.5 ? '#5B5142' : t >= 0.25 ? '#9C7C2C' : '#C4A96B';
  };

  const getTypeCol = (info) => {
    if(!info) return '#B8B4A8';
    const bt = info.byType;
    let top = 'success';
    if(bt.attempt > bt[top]) top = 'attempt';
    if(bt.conspiracy > bt[top]) top = 'conspiracy';
    return TYPE_COLORS[top];
  };

  const drawMap = (world) => {
    const countries = topojson.feature(world, world.objects.countries);
    const features = countries.features;

    g.selectAll('path.cp-cmp-' + key)
      .data(features)
      .join('path')
      .attr('class', 'cp-cmp-' + key)
      .attr('d', pathFn)
      .attr('fill', d => getConsensusCol(isoMapLocal[+d.id]))
      .attr('stroke','#A09880').attr('stroke-width',0.3);

    // Add circles (sized by event count)
    const dotsG = g.append('g').attr('class', 'cmp-dots-' + key);
    const dotFeatures = features.filter(d => {
      if(!isoMapLocal[+d.id]) return false;
      const [cx, cy] = dotCenter(d, pathFn, projection);
      return !isNaN(cx) && !isNaN(cy);
    });
    dotsG.selectAll('circle')
      .data(dotFeatures)
      .join('circle')
      .attr('cx', d => dotCenter(d, pathFn, projection)[0])
      .attr('cy', d => dotCenter(d, pathFn, projection)[1])
      .attr('r', d => {
        const info = isoMapLocal[+d.id];
        return info ? Math.min(2.5 + info.total * 0.28, 8) : 0;
      })
      .attr('fill', d => getConsensusCol(isoMapLocal[+d.id]))
      .attr('stroke','#ECE7DA').attr('stroke-width',0.6)
      .attr('opacity', 0.88)
      .style('pointer-events','none');

    _d3UpdateMap[key] = (newIsoMap, mode) => {
      const m = mode || cmpMapMode;
      const maxTotal = Math.max(1, ...Object.values(newIsoMap).map(v => v.total));
      g.selectAll('path.cp-cmp-' + key)
        .attr('fill', d => {
          const info = newIsoMap[+d.id];
          return m === 'count' ? getCountCol(info, maxTotal) : m === 'type' ? getTypeCol(info) : getConsensusCol(info);
        });
      g.selectAll('.cmp-dots-' + key + ' circle')
        .attr('r', d => {
          const info = newIsoMap[+d.id];
          if(m !== 'full') return 0; // hide circles in non-full modes
          return info ? Math.min(2.5 + info.total * 0.28, 8) : 0;
        })
        .attr('fill', d => getConsensusCol(newIsoMap[+d.id]))
        .attr('opacity', m === 'full' ? 0.88 : 0);
    };
    _d3ReadyMap[key] = true;
  };

  if(_worldData){
    drawMap(_worldData);
  } else {
    d3.json('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json').then(world => {
      _worldData = world;
      drawMap(world);
    });
  }
}

function setMainMapMode(mode){
  mainMapMode = mode;
  document.querySelectorAll('#mainMapModeBtns > .cmp-map-mode-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.arg === mode);
  });
  const leg = document.getElementById('mapLegend');
  if(leg) leg.innerHTML = mapLegendHTML(mode);
  if(_d3Ready && _d3Update) _d3Update(renderMap._sel);
}

function setCmpMapMode(mode){
  cmpMapMode = mode;
  document.querySelectorAll('.cmp-map-mode-btn').forEach(b => {
    if(b.dataset.act !== 'setCmpMapMode') return;
    b.classList.toggle('active', b.dataset.arg === mode);
  });
  renderCompare();
}

let cmpEnlarged = false;
function toggleCmpEnlarge(){
  cmpEnlarged = !cmpEnlarged;
  const panes = document.querySelector('#compareLayout .cmp-panes');
  if(panes) panes.classList.toggle('enlarged', cmpEnlarged);
  const b = document.getElementById('cmpEnlargeBtn');
  if(b){
    b.classList.toggle('active', cmpEnlarged);
    b.textContent = cmpEnlarged ? '⛶ ' + t('reduceMapsBtn') : '⛶ ' + t('enlargeMapsBtn');
  }
}

function goToListForCountry(country){
  search.value = countryName(country);
  setView('list');
  render();
  list.scrollIntoView({behavior:'smooth', block:'start'});
}

// --- stats view ---
function renderStatsViewFor(data, el){
  if(!el || !data) return;
  const byType = {success:0, attempt:0, conspiracy:0};
  const byLevel = {full:0, high:0, mid:0, low:0};
  const byDecade = {};
  const byCountry = {};
  data.forEach(r => {
    byType[r.event_type] = (byType[r.event_type]||0)+1;
    byLevel[levelOf(r)]++;
    const dec = Math.floor(r.year/10)*10;
    byDecade[dec] = (byDecade[dec]||0)+1;
    byCountry[r.country] = (byCountry[r.country]||0)+1;
  });
  const total = data.length;
  if(total === 0){ el.innerHTML = '<div style="font-family:var(--mono);font-size:12px;color:var(--ink-soft);padding:12px 0">Nenhum evento no período.</div>'; return; }
  const topCountries = Object.entries(byCountry).sort((a,b)=>b[1]-a[1]).slice(0,8);
  const maxDec = Math.max(...Object.values(byDecade));
  const decades = Object.entries(byDecade).sort((a,b)=>a[0]-b[0]);
  const donutGroups = [
    {label:'100%', n: byLevel.full, col:'#3F5C3A'},
    {label:'≥67%', n: byLevel.high, col:'#9C7C2C'},
    {label:'≥33%', n: byLevel.mid,  col:'#B5604C'},
    {label:'<33%', n: byLevel.low,  col:'#8C2F1E'},
  ];
  const R = 44, C = 2 * Math.PI * R;
  let cumArc = 0;
  const donutSegs = donutGroups.map(g => {
    if(!g.n) return '';
    const arc = (g.n / total) * C;
    const off = C / 4 - cumArc;
    cumArc += arc;
    return `<circle r="${R}" cx="60" cy="60" fill="none" stroke="${g.col}" stroke-width="20" stroke-dasharray="${arc.toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${off.toFixed(2)}"/>`;
  }).join('');
  el.innerHTML = `
    <div style="font-family:var(--mono);font-size:10px;letter-spacing:.5px;color:var(--ink-soft);margin-bottom:8px;margin-top:6px">DISTRIBUIÇÃO POR TIPO</div>
    <div style="display:flex;gap:8px;margin-bottom:12px;">
      <div style="flex:1;background:rgba(61,118,145,0.12);border:1px solid rgba(61,118,145,0.3);padding:6px;font-family:var(--mono);">
        <div style="font-size:18px;font-weight:700;color:#3D7691">${byType.success||0}</div>
        <div style="font-size:9px;color:var(--ink-soft)">Sucesso</div>
      </div>
      <div style="flex:1;background:rgba(193,112,28,0.12);border:1px solid rgba(193,112,28,0.3);padding:6px;font-family:var(--mono);">
        <div style="font-size:18px;font-weight:700;color:#C1701C">${byType.attempt||0}</div>
        <div style="font-size:9px;color:var(--ink-soft)">Tentativa</div>
      </div>
      <div style="flex:1;background:rgba(91,81,66,0.12);border:1px solid rgba(91,81,66,0.3);padding:6px;font-family:var(--mono);">
        <div style="font-size:18px;font-weight:700;color:#5B5142">${byType.conspiracy||0}</div>
        <div style="font-size:9px;color:var(--ink-soft)">Conspir.</div>
      </div>
    </div>
    <div style="font-family:var(--mono);font-size:10px;letter-spacing:.5px;color:var(--ink-soft);margin-bottom:6px">NÍVEL DE CONSISTÊNCIA</div>
    <div style="display:flex;gap:12px;align-items:center;margin-bottom:12px;">
      <svg viewBox="0 0 120 120" width="90" height="90" style="flex-shrink:0">
        <circle r="${R}" cx="60" cy="60" fill="none" stroke="var(--line)" stroke-width="20"/>
        ${donutSegs}
        <text x="60" y="57" text-anchor="middle" font-family="var(--mono)" font-size="14" font-weight="700" fill="var(--ink)">${total}</text>
        <text x="60" y="70" text-anchor="middle" font-family="var(--mono)" font-size="8" fill="var(--ink-soft)">eventos</text>
      </svg>
      <div style="font-family:var(--mono);font-size:9px;">
        ${donutGroups.filter(g=>g.n).map(g=>`<div style="display:flex;align-items:center;gap:5px;margin-bottom:3px;"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${g.col};flex-shrink:0"></span>${g.label}: <b>${g.n}</b></div>`).join('')}
      </div>
    </div>
    <div style="font-family:var(--mono);font-size:10px;letter-spacing:.5px;color:var(--ink-soft);margin-bottom:6px">EVENTOS POR DÉCADA</div>
    <div style="font-family:var(--mono);font-size:10px;margin-bottom:12px;">
      ${decades.map(([d,n])=>`<div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;"><span style="width:36px;color:var(--ink-soft);flex-shrink:0">${d}s</span><div style="flex:1;height:10px;background:rgba(0,0,0,0.05);border:1px solid var(--line)"><div style="height:100%;width:${(n/maxDec*100).toFixed(1)}%;background:var(--ink)"></div></div><span style="min-width:20px;text-align:right">${n}</span></div>`).join('')}
    </div>
    <div style="font-family:var(--mono);font-size:10px;letter-spacing:.5px;color:var(--ink-soft);margin-bottom:6px">TOP PAÍSES</div>
    <div style="font-family:var(--mono);font-size:10px;">
      ${topCountries.map(([c,n])=>`<div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;"><span style="width:130px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--ink);flex-shrink:0">${flagEmoji(c)} ${countryName(c)}</span><div style="flex:1;height:10px;background:rgba(0,0,0,0.05);border:1px solid var(--line)"><div style="height:100%;width:${(n/topCountries[0][1]*100).toFixed(1)}%;background:var(--stamp-red)"></div></div><span style="min-width:20px;text-align:right">${n}</span></div>`).join('')}
    </div>
  `;
}

function renderCompareStatsTables(dataA, dataB, yALo, yAHi, yBLo, yBHi, el){
  if(!el) return;
  const spanA = yAHi - yALo + 1, spanB = yBHi - yBLo + 1;
  const agg = data => {
    const o = {n:data.length, byType:{success:0,attempt:0,conspiracy:0}, byLevel:{full:0,high:0,mid:0,low:0}, byRegion:{}, byDecade:{}, byCountry:{}, avg:0};
    data.forEach(r => {
      o.byType[r.event_type] = (o.byType[r.event_type]||0)+1;
      o.byLevel[levelOf(r)]++;
      const reg = COUNTRY_REGIONS[r.country] || 'Outros';
      o.byRegion[reg] = (o.byRegion[reg]||0)+1;
      const d = Math.floor(r.year/10)*10;
      o.byDecade[d] = (o.byDecade[d]||0)+1;
      o.byCountry[r.country] = (o.byCountry[r.country]||0)+1;
      o.avg += adjustedPercent(r);
    });
    o.avg = o.n ? o.avg/o.n : 0;
    return o;
  };
  const A = agg(dataA), B = agg(dataB);
  const fmtv = (v, unit) => unit === '%' ? v.toFixed(1) + '%' : unit === 'f1' ? v.toFixed(1) : localeNum(v);
  const deltaHTML = (va, vb, unit) => {
    const d = vb - va;
    if(Math.abs(d) < 0.05) return `<span class="d-eq">&#61; ${t('cmpStable')}</span>`;
    const mag = unit ? Math.abs(d).toFixed(1) + (unit === '%' ? ' pp' : '') : localeNum(Math.abs(d));
    return `<span class="${d>0?'d-up':'d-dn'}">${d>0?'▲':'▼'} ${d>0?'+':'−'}${mag}</span>`;
  };
  const varHTML = (va, vb) => {
    if(!va) return '—';
    const p = (vb - va) / va * 100;
    return (p>0?'+':'') + p.toFixed(0) + '%';
  };
  const rowX = (ico, lbl, va, vb, unit, barMax) => {
    const bm = barMax || Math.max(va, vb, 1);
    const bar = (v, cls) => `<div class="cmpx-bar"><div class="${cls}" style="width:${Math.min(100, v/bm*100).toFixed(1)}%"></div></div>`;
    return `<tr><td><span class="cmpx-lbl-in"><span class="cmpx-ico">${ico}</span>${lbl}</span></td><td>${fmtv(va,unit)}${bar(va,'ba')}</td><td>${fmtv(vb,unit)}${bar(vb,'bb')}</td><td>${deltaHTML(va,vb,unit)}</td><td class="cmpx-var">${varHTML(va,vb)}</td></tr>`;
  };
  const sec = t => `<tr class="cmpx-sec"><td colspan="5">◆ ${t}</td></tr>`;
  const icoGlobe = `<svg viewBox="0 0 13 13" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.1"><circle cx="6.5" cy="6.5" r="5.5"/><path d="M6.5 1v11M1 6.5h11M2.2 3.5h9M2.2 9.5h9" stroke-width="0.9"/></svg>`;
  const icoClock = `<svg viewBox="0 0 13 13" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.1"><circle cx="6.5" cy="6.5" r="5.3"/><path d="M6.5 3.2V6.5L9 8" stroke-linecap="round"/></svg>`;
  const icoSquare = (stroke, ix, iw, fill) => `<svg viewBox="0 0 13 13" width="13" height="13" fill="none" stroke="${stroke}" stroke-width="1.1"><rect x="2" y="2" width="9" height="9" rx="0.5"/>${iw?`<rect x="${ix}" y="${ix}" width="${iw}" height="${iw}" rx="${(iw*0.06).toFixed(2)}" fill="${fill}" stroke="none"/>`:''}</svg>`;
  const icoLevel = {
    full: `<svg viewBox="0 0 13 13" width="13" height="13"><rect x="2" y="2" width="9" height="9" rx="0.5" fill="#3F5C3A"/></svg>`,
    high: icoSquare('#9C7C2C', 3.25, 6.5, '#9C7C2C'),
    mid: icoSquare('#B5604C', 4.5, 4, '#B5604C'),
    low: icoSquare('#8C2F1E', 5.7, 1.6, '#8C2F1E')
  };
  const icoLevelAvg = icoSquare('var(--ink-soft)', 4.5, 4, 'var(--ink-soft)');
  const icoTypeFull = `<svg viewBox="0 0 13 13" width="13" height="13"><circle cx="6.5" cy="6.5" r="5" fill="#3D7691"/></svg>`;
  const icoTypeHalf = `<svg viewBox="0 0 13 13" width="13" height="13"><circle cx="6.5" cy="6.5" r="5" fill="none" stroke="#C1701C" stroke-width="1.1"/><path d="M6.5 1.5A5 5 0 016.5 11.5Z" fill="#C1701C"/></svg>`;
  const icoTypeEmpty = `<svg viewBox="0 0 13 13" width="13" height="13" fill="none" stroke="#5B5142" stroke-width="1.1"><circle cx="6.5" cy="6.5" r="5"/></svg>`;
  const succA = A.n ? A.byType.success/A.n*100 : 0;
  const succB = B.n ? B.byType.success/B.n*100 : 0;
  const kpi = (lbl, va, vb, unit) => {
    const d = vb - va;
    const cls = Math.abs(d) < 0.05 ? 'd-eq' : d > 0 ? 'd-up' : 'd-dn';
    const sym = Math.abs(d) < 0.05 ? '＝' : d > 0 ? '▲' : '▼';
    const mag = unit ? Math.abs(d).toFixed(1) + (unit === '%' ? ' pp' : '') : localeNum(Math.abs(d));
    return `<div class="cmpx-kpi"><span>${lbl}</span><div class="delta ${cls}">${sym} ${Math.abs(d) < 0.05 ? t('cmpStable') : (d>0?'+':'−') + mag}</div><div class="ab">A ${fmtv(va,unit)} → B ${fmtv(vb,unit)}</div></div>`;
  };
  const rows = [];
  rows.push(sec(t('cmpSecOverview')));
  rows.push(rowX('∑',t('cmpRowTotalEvents'), A.n, B.n));
  rows.push(rowX(icoClock,t('cmpRowEventsPerYear'), A.n/spanA, B.n/spanB, 'f1'));
  rows.push(rowX(icoGlobe,t('cmpRowCountriesAffected'), Object.keys(A.byCountry).length, Object.keys(B.byCountry).length));
  rows.push(rowX(icoLevelAvg,t('kpiAvgConsistency'), A.avg, B.avg, '%', 100));
  rows.push(sec(t('eventTypeTitle')));
  rows.push(rowX(icoTypeFull,t('typeSuccess'), A.byType.success||0, B.byType.success||0));
  rows.push(rowX(icoTypeHalf,t('typeAttempt'), A.byType.attempt||0, B.byType.attempt||0));
  rows.push(rowX(icoTypeEmpty,t('typeConspiracy'), A.byType.conspiracy||0, B.byType.conspiracy||0));
  rows.push(rowX('%',t('chipSuccessRate'), succA, succB, '%', 100));
  rows.push(sec(t('consistencyDegreeTitle')));
  [[t('cmpLvlLabelConsensus6'),'full'],[t('cmpLvlLabelHigh45'),'high'],[t('cmpLvlLabelMid23'),'mid'],[t('cmpLvlLabelLow1'),'low']].forEach(([l,k]) => rows.push(rowX(icoLevel[k], l, A.byLevel[k], B.byLevel[k])));
  rows.push(sec(t('cmpSecByRegion')));
  [...new Set([...Object.keys(A.byRegion), ...Object.keys(B.byRegion)])]
    .sort((x,y) => ((B.byRegion[y]||0)+(A.byRegion[y]||0)) - ((B.byRegion[x]||0)+(A.byRegion[x]||0)))
    .forEach(reg => rows.push(rowX(icoGlobe, regionName(reg), A.byRegion[reg]||0, B.byRegion[reg]||0)));
  rows.push(sec(t('statsByDecade')));
  [...new Set([...Object.keys(A.byDecade), ...Object.keys(B.byDecade)].map(Number))]
    .sort((x,y)=>x-y).forEach(d => rows.push(rowX(icoClock, d+'s', A.byDecade[d]||0, B.byDecade[d]||0)));
  rows.push(sec(t('cmpSecTopCountries')));
  const cAll = {};
  [...new Set([...Object.keys(A.byCountry), ...Object.keys(B.byCountry)])].forEach(c => { cAll[c] = (A.byCountry[c]||0)+(B.byCountry[c]||0); });
  Object.entries(cAll).sort((x,y)=>y[1]-x[1]).slice(0,12)
    .forEach(([c]) => rows.push(rowX(flagEmoji(c), countryName(c), A.byCountry[c]||0, B.byCountry[c]||0)));
  el.innerHTML = `
    <div class="cmp-stat-hd"><span class="cmp-badge cmp-badge-a">A</span> ${yALo}–${yAHi} · ${A.n} ${t('statEvents')} <span style="color:var(--ink-soft)">×</span> <span class="cmp-badge cmp-badge-b">B</span> ${yBLo}–${yBHi} · ${B.n} ${t('statEvents')}</div>
    <div class="cmpx-kpis">
      ${kpi(t('cmpRowTotalEvents'), A.n, B.n)}
      ${kpi(t('cmpRowEventsPerYear'), A.n/spanA, B.n/spanB, 'f1')}
      ${kpi(t('chipSuccessRate'), succA, succB, '%')}
      ${kpi(t('kpiAvgConsistency'), A.avg, B.avg, '%')}
    </div>
    <table class="cmpx-tbl">
      <thead><tr><th>${t('cmpTblIndicator')}</th><th>A · ${yALo}–${yAHi}</th><th>B · ${yBLo}–${yBHi}</th><th>Δ B−A</th><th>Var.</th></tr></thead>
      <tbody>${rows.join('')}</tbody>
    </table>`;
}

function renderStatsView(){
  const el = document.getElementById('statsViewFull');
  const statsData = lastFilteredData || getDataset();
  if(!statsData.length){
    el.innerHTML = `<div class="empty-note">${t('noResultsFilter')}</div>`;
    return;
  }
  const byType = {success:0, attempt:0, conspiracy:0};
  const byLevel = {full:0, high:0, mid:0, low:0};
  const byDecade = {};
  const byDecadeLvl = {};
  const byDecAgg = {};
  const byRegion = {};
  const byCountry = {};
  statsData.forEach(r => {
    byType[r.event_type] = (byType[r.event_type]||0)+1;
    byLevel[levelOf(r)]++;
    const dec = Math.floor(r.year/10)*10;
    byDecade[dec] = (byDecade[dec]||0)+1;
    if(!byDecadeLvl[dec]) byDecadeLvl[dec] = {full:0, high:0, mid:0, low:0};
    byDecadeLvl[dec][levelOf(r)]++;
    if(!byDecAgg[dec]) byDecAgg[dec] = {n:0, succ:0, pctSum:0};
    byDecAgg[dec].n++;
    if(r.event_type === 'success') byDecAgg[dec].succ++;
    byDecAgg[dec].pctSum += adjustedPercent(r);
    const reg = COUNTRY_REGIONS[r.country] || 'Outros';
    if(!byRegion[reg]) byRegion[reg] = {success:0, attempt:0, conspiracy:0, n:0, pctSum:0}; // 'reg' stays the internal PT key; translate only at display via regionName()
    byRegion[reg][r.event_type]++;
    byRegion[reg].n++;
    byRegion[reg].pctSum += adjustedPercent(r);
    byCountry[r.country] = (byCountry[r.country]||{n:0,succ:0,pctSum:0});
    byCountry[r.country].n++;
    if(r.event_type === 'success') byCountry[r.country].succ++;
    byCountry[r.country].pctSum += adjustedPercent(r);
  });
  const countryMetricVal = v => statsMetricCountry === 'success' ? (v.succ/v.n*100) : statsMetricCountry === 'consensus' ? (v.pctSum/v.n) : v.n;
  const topCountries = Object.entries(byCountry).sort((a,b)=>countryMetricVal(b[1])-countryMetricVal(a[1])).slice(0,10);
  const maxCountryVal = topCountries.length ? countryMetricVal(topCountries[0][1]) : 1;
  const maxDec = Math.max(...Object.values(byDecade));
  const decades = Object.entries(byDecade).sort((a,b)=>a[0]-b[0]);
  const total = statsData.length;
  // KPIs
  const yrsAll = statsData.map(r => r.year);
  const yLoAll = Math.min(...yrsAll), yHiAll = Math.max(...yrsAll);
  const spanYears = yHiAll - yLoAll + 1;
  const perYear = total / spanYears;
  const succRate = byType.success / total * 100;
  const avgPct = statsData.reduce((s,r)=>s+adjustedPercent(r),0) / total;
  const peakDec = decades.reduce((a,b)=> (b[1] > a[1] ? b : a));
  const quietYears = spanYears - new Set(yrsAll).size;
  const decYears = d => Math.min(d+9, yHiAll) - Math.max(d, yLoAll) + 1;
  const maxRate = Math.max(...decades.map(([d,n]) => n / decYears(+d)));
  const decadeChart = () => {
    if(statsMetric === 'success') return decades.map(([d,n]) => {
      const v = byDecAgg[d].succ / n * 100;
      return `<div class="hbar-row"><span class="hbar-lbl">${d}s</span><div class="hbar-track"><div class="hbar-fill" style="width:${v.toFixed(1)}%;background:#3D7691"></div></div><span class="hbar-val">${v.toFixed(0)}%</span></div>`;
    }).join('');
    if(statsMetric === 'consensus') return decades.map(([d,n]) => {
      const v = byDecAgg[d].pctSum / n;
      const col = v >= 80 ? '#3F5C3A' : v >= 55 ? '#9C7C2C' : v >= 30 ? '#B5604C' : '#8C2F1E';
      return `<div class="hbar-row"><span class="hbar-lbl">${d}s</span><div class="hbar-track"><div class="hbar-fill" style="width:${v.toFixed(1)}%;background:${col}"></div></div><span class="hbar-val">${v.toFixed(0)}%</span></div>`;
    }).join('');
    if(statsMetric === 'rate') return decades.map(([d,n]) => {
      const v = n / decYears(+d);
      return `<div class="hbar-row"><span class="hbar-lbl">${d}s</span><div class="hbar-track"><div class="hbar-fill" style="width:${(v/maxRate*100).toFixed(1)}%;background:var(--ink)"></div></div><span class="hbar-val">${v.toFixed(1)}</span></div>`;
    }).join('');
    return decades.map(([d,n]) => {
      const lv = byDecadeLvl[d] || {full:0, high:0, mid:0, low:0};
      const segs = [['full','#3F5C3A'],['high','#9C7C2C'],['mid','#B5604C'],['low','#8C2F1E']]
        .filter(([k]) => lv[k])
        .map(([k,c]) => `<div class="hbar-fill" style="width:${(lv[k]/maxDec*100).toFixed(2)}%;background:${c}" title="${{full:'100%',high:'≥67%',mid:'≥33%',low:'<33%'}[k]}: ${lv[k]}"></div>`).join('');
      return `<div class="hbar-row"><span class="hbar-lbl">${d}s</span><div class="hbar-track">${segs}</div><span class="hbar-val">${n}</span></div>`;
    }).join('');
  };
  const decadeLegend = statsMetric === 'count'
    ? `<div class="hbar-legend"><span><i style="background:#3F5C3A"></i>100%</span><span><i style="background:#9C7C2C"></i>≥67%</span><span><i style="background:#B5604C"></i>≥33%</span><span><i style="background:#8C2F1E"></i>&lt;33%</span></div>`
    : statsMetric === 'rate' ? `<div class="hbar-legend"><span>${t('decadeLegendRate')}</span></div>`
    : statsMetric === 'success' ? `<div class="hbar-legend"><span>${t('decadeLegendSuccess')}</span></div>`
    : `<div class="hbar-legend"><span>${t('decadeLegendConsensus')}</span></div>`;
  const chip = (m, lbl) => `<button class="mchip${statsMetric===m?' active':''}" onclick="setStatsMetric('${m}')">${lbl}</button>`;
  const chipC = (m, lbl) => `<button class="mchip${statsMetricCountry===m?' active':''}" onclick="setStatsMetricCountry('${m}')">${lbl}</button>`;
  const countryChart = () => topCountries.map(([c,v]) => {
    const val = countryMetricVal(v);
    const col = statsMetricCountry === 'consensus' ? (val>=80?'#3F5C3A':val>=55?'#9C7C2C':val>=30?'#B5604C':'#8C2F1E') : statsMetricCountry === 'success' ? '#3D7691' : 'var(--stamp-red)';
    const widthPct = statsMetricCountry === 'count' ? (val/maxCountryVal*100) : val;
    const display = statsMetricCountry === 'count' ? val : val.toFixed(0)+'%';
    return `<div class="hbar-row hbar-row--country"><span class="hbar-lbl" style="color:var(--ink)">${flagEmoji(c)} ${countryName(c)}</span><div class="hbar-track"><div class="hbar-fill" style="width:${widthPct.toFixed(2)}%;background:${col}"></div></div><span class="hbar-val">${display}</span></div>`;
  }).join('');
  const countryLegend = statsMetricCountry === 'success' ? `<div class="hbar-legend"><span>${t('countryLegendSuccess')}</span></div>`
    : statsMetricCountry === 'consensus' ? `<div class="hbar-legend"><span>${t('countryLegendConsensus')}</span></div>`
    : '';
  const regions = Object.entries(byRegion).sort((a,b)=>b[1].n-a[1].n);
  const maxReg = regions.length ? regions[0][1].n : 1;

  // donut charts — event type breakdown and cross-database consensus level, both matching the filter UI groups
  const typeDonutGroups = [
    {label:t('typeSuccess'),     n: byType.success||0,    col:'#3D7691'},
    {label:t('typeAttempt'),   n: byType.attempt||0,    col:'#C1701C'},
    {label:t('typeConspiracy'), n: byType.conspiracy||0, col:'#5B5142'},
  ];
  const levelDonutGroups = [
    {label:t('lvlLabelConsensus6'), n: byLevel.full, col:'#3F5C3A'},
    {label:t('lvlLabelHigh45'),     n: byLevel.high, col:'#9C7C2C'},
    {label:t('lvlLabelMid23'),      n: byLevel.mid,  col:'#B5604C'},
    {label:t('lvlLabelLow1'),       n: byLevel.low,  col:'#8C2F1E'},
  ];
  const R = 70;
  // Explicit arc paths (same technique as mapTooltipDonut) instead of stacked stroke-dasharray
  // circles — the dasharray/dashoffset version could leave a sliver of the base ring's pale
  // "sem dados" color showing between segments depending on rounding, since each segment was a
  // separate full-circle element rather than one continuous, exactly-tiled arc.
  const donutSVG = (groups, centerLbl) => {
    const cx = 100, cy = 100, strokeW = 30;
    const donutTotal = groups.reduce((s,g) => s + g.n, 0);
    let paths = '';
    if(donutTotal){
      const active = groups.filter(g => g.n > 0);
      if(active.length === 1){
        paths = `<circle r="${R}" cx="${cx}" cy="${cy}" fill="none" stroke="${active[0].col}" stroke-width="${strokeW}"/>`;
      } else {
        let cumAng = -Math.PI / 2;
        groups.forEach(g => {
          if(!g.n) return;
          const angle = (g.n / donutTotal) * 2 * Math.PI;
          const endAng = cumAng + angle;
          const x1 = cx + R * Math.cos(cumAng), y1 = cy + R * Math.sin(cumAng);
          const x2 = cx + R * Math.cos(endAng), y2 = cy + R * Math.sin(endAng);
          const largeArc = angle > Math.PI ? 1 : 0;
          paths += `<path d="M${x1.toFixed(2)},${y1.toFixed(2)} A${R},${R} 0 ${largeArc},1 ${x2.toFixed(2)},${y2.toFixed(2)}" fill="none" stroke="${g.col}" stroke-width="${strokeW}"/>`;
          cumAng = endAng;
        });
      }
    }
    return `
      <svg viewBox="0 0 200 200" width="200" height="200" style="flex-shrink:0">
        <circle r="${R}" cx="100" cy="100" fill="none" stroke="var(--line)" stroke-width="30"/>
        ${paths}
        <text x="100" y="96" text-anchor="middle" font-family="var(--mono)" font-size="22" font-weight="700" fill="var(--ink)">${total}</text>
        <text x="100" y="113" text-anchor="middle" font-family="var(--mono)" font-size="10" fill="var(--ink-soft)">${centerLbl}</text>
      </svg>
    `;
  };
  const donutLegendHTML = groups => groups.map(g => {
    if(!g.n) return '';
    return `<div class="donut-legend-item"><span class="donut-swatch" style="background:${g.col}"></span>${g.label}: <b>${g.n}</b> (${(g.n/total*100).toFixed(1)}%)</div>`;
  }).join('');

  el.innerHTML = `
    <div class="kpi-strip">
      <div class="kpi"><b>${localeNum(total)}</b><span>${t('statEvents')}</span></div>
      <div class="kpi"><b>${perYear.toFixed(1)}</b><span>${t('kpiEventsPerYear')}</span></div>
      <div class="kpi"><b>${succRate.toFixed(0)}%</b><span>${t('kpiSuccessRateWord')}</span></div>
      <div class="kpi"><b>${avgPct.toFixed(0)}%</b><span>${t('kpiAvgConsistency')}</span></div>
      <div class="kpi"><b>${peakDec[0]}s</b><span>${t('kpiPeakDecade')} (${peakDec[1]})</span></div>
      <div class="kpi"><b>${quietYears}</b><span>${t('kpiQuietYears')}</span></div>
    </div>
    <div class="stats-donuts-row">
      <div>
        <div class="stats-full-title">${t('statsDistributionByType')} — ${total} ${t('kpiEventsCatalogued').toLowerCase()}</div>
        <div class="donut-wrap">
          ${donutSVG(typeDonutGroups, t('statEvents'))}
          <div class="donut-legend">${donutLegendHTML(typeDonutGroups)}</div>
        </div>
      </div>
      <div>
        <div class="stats-full-title">${t('consistencyDegreeTitle')}</div>
        <div class="donut-wrap">
          ${donutSVG(levelDonutGroups, t('statEvents'))}
          <div class="donut-legend">${donutLegendHTML(levelDonutGroups)}</div>
        </div>
      </div>
    </div>
    <div class="stats-bars-row">
      <div>
        <div class="stats-full-title">${t('statsByDecade')}</div>
        <div class="mchip-row">${chip('count',t('chipCount'))}${chip('rate',t('chipRate'))}${chip('success',t('chipSuccessRate'))}${chip('consensus',t('kpiAvgConsistency'))}</div>
        <div style="padding:2px 0;">
          ${decadeChart()}
          ${decadeLegend}
        </div>
      </div>
      <div>
        <div class="stats-full-title">${t('statsTop10Countries')}</div>
        <div class="mchip-row">${chipC('count',t('chipCount'))}${chipC('success',t('chipSuccessRate'))}${chipC('consensus',t('kpiAvgConsistency'))}</div>
        <div style="padding:2px 0;">
          ${countryChart()}
          ${countryLegend}
        </div>
      </div>
    </div>
    <div class="stats-bars-row">
      <div>
        <div class="stats-full-title">${t('statsByRegionType')}</div>
        <div style="padding:8px 0;">
          ${regions.map(([reg,v])=>{
            const segs = [['success','#3D7691'],['attempt','#C1701C'],['conspiracy','#5B5142']]
              .filter(([k]) => v[k])
              .map(([k,c]) => `<div class="hbar-fill" style="width:${(v[k]/maxReg*100).toFixed(2)}%;background:${c}" title="${{success:t('typeSuccess'),attempt:t('typeAttempt'),conspiracy:t('typeConspiracy')}[k]}: ${v[k]}"></div>`).join('');
            return `<div class="hbar-row hbar-row--country"><span class="hbar-lbl" style="color:var(--ink)">${regionName(reg)}</span><div class="hbar-track">${segs}</div><span class="hbar-val">${v.n}</span></div>`;
          }).join('')}
          <div class="hbar-legend"><span><i style="background:#3D7691"></i>${t('typeSuccess')}</span><span><i style="background:#C1701C"></i>${t('typeAttempt')}</span><span><i style="background:#5B5142"></i>${t('typeConspiracy')}</span></div>
        </div>
      </div>
      <div>
        <div class="stats-full-title">${t('statsByRegionRateConsistency')}</div>
        <div style="padding:8px 0;">
          ${regions.map(([reg,v])=>{
            const sr = v.success / v.n * 100;
            const cs = v.pctSum / v.n;
            return `<div class="hbar-row hbar-row--country" style="grid-template-columns:170px 1fr 1fr;"><span class="hbar-lbl" style="color:var(--ink)">${regionName(reg)}</span><div class="hbar-track" title="${t('kpiSuccessRateWord')}: ${sr.toFixed(0)}%"><div class="hbar-fill" style="width:${sr.toFixed(1)}%;background:#3D7691"></div></div><div class="hbar-track" title="${t('kpiAvgConsistency')}: ${cs.toFixed(0)}%"><div class="hbar-fill" style="width:${cs.toFixed(1)}%;background:#9C7C2C"></div></div></div>`;
          }).join('')}
          <div class="hbar-legend"><span><i style="background:#3D7691"></i>${t('kpiSuccessRateWord')}</span><span><i style="background:#9C7C2C"></i>${t('kpiAvgConsistency')}</span></div>
        </div>
      </div>
    </div>
  `;
}

function toggleDefCard(btn){
  const card = btn.closest('.def-card');
  if(!card) return;
  const expanded = card.classList.toggle('expanded');
  btn.textContent = expanded ? t('basesCollapseBtn') : t('basesExpandBtn');
}

// The two ends of a coverage window say little on their own — how much history the dataset reaches
// is what the reader is actually comparing between cards, so it is spelled out beside the dates.
// Counted inclusively (a window of 01/1950–12/2025 covers all of 1950 and all of 2025, i.e. 76
// years) and derived from the dates themselves, so the two can never drift apart.
function coverageSpan(from, to){
  const [fm, fy] = from.split('/').map(Number);
  const [tm, ty] = to.split('/').map(Number);
  const months = (ty - fy) * 12 + (tm - fm) + 1;
  if(months <= 0) return '';
  const y = Math.floor(months / 12), m = months % 12;
  const parts = [];
  if(y) parts.push(y + ' ' + t(y === 1 ? 'spanYear' : 'spanYears'));
  if(m) parts.push(m + ' ' + t(m === 1 ? 'spanMonth' : 'spanMonths'));
  return parts.join(' ' + t('spanAnd') + ' ');
}
function periodVal(from, to){
  return `${from} – ${to} <span class="def-fact-span">(${coverageSpan(from, to)})</span>`;
}
// Which event types a dataset codes. Only Cline and CSP register conspiracies — the other four stop
// at executed coups — and that is why the "count conspiracies" toggle moves so few events: it is a
// scope difference between the sources, not a filter over the same material.
function eventTypesVal(conspiracies){
  const l = [t('typeSuccess'), t('typeAttempt')];
  if(conspiracies) l.push(t('typeConspiracy'));
  const last = l.pop();
  return (l.join(', ') + ' ' + t('spanAnd') + ' ' + last).toLowerCase();
}

function renderBasesView(){
  const el = document.getElementById('basesViewFull');
  if(!el) return;
  const icoAtores = `<svg viewBox="0 0 13 13" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.1"><circle cx="6.5" cy="4.4" r="2.1"/><path d="M2.1 11.3c0-2.6 1.9-4.2 4.4-4.2s4.4 1.6 4.4 4.2" stroke-linecap="round"/></svg>`;
  const icoAcao = `<svg viewBox="0 0 13 13" width="11" height="11" fill="currentColor" stroke="none"><path d="M7.4 1.1 3.1 7.2h2.6L5 11.9l4.9-6.4H7.2z"/></svg>`;
  const icoAlvo = `<svg viewBox="0 0 13 13" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.1"><circle cx="6.5" cy="6.5" r="5"/><circle cx="6.5" cy="6.5" r="2.6"/><circle cx="6.5" cy="6.5" r="0.9" fill="currentColor" stroke="none"/></svg>`;
  const icoSucesso = `<svg viewBox="0 0 13 13" width="11" height="11"><circle cx="6.5" cy="6.5" r="5" fill="currentColor"/></svg>`;
  const icoPeriodo = `<svg viewBox="0 0 13 13" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.1"><circle cx="6.5" cy="6.5" r="5.3"/><path d="M6.5 3.2V6.5L9 8" stroke-linecap="round"/></svg>`;
  // the half-filled circle the legend already uses for "attempt", standing here for event type
  const icoTipos = `<svg viewBox="0 0 13 13" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.1"><circle cx="6.5" cy="6.5" r="5"/><path d="M6.5 1.5A5 5 0 016.5 11.5Z" fill="currentColor" stroke="none"/></svg>`;
  el.innerHTML = `
    <div class="stats-full-title">${t('basesReferencesTitle')}</div>
    <div class="bases-grid">
      <div class="base-card">
        <b>CAM — Coup Agency and Mechanisms Data</b>
        <span>ALBRECHT, Holger; KOEHLER, Kevin; SCHUTZ, Austin. Coup Agency and Prospects for Democracy. <i>International Studies Quarterly</i>, v. 65, n. 4, p. 1052–1063, 2021. DOI: <a href="https://doi.org/10.1093/isq/sqab079" target="_blank">10.1093/isq/sqab079</a>.</span>
        <div class="base-link">🔗 <a href="https://militarycoups.org/" target="_blank">militarycoups.org</a></div>
      </div>
      <div class="base-card">
        <b>Cline — Cline Center Coup d'État Project Dataset</b>
        <span>PEYTON, Buddy et al. Cline Center Coup d'État Project Dataset. Urbana-Champaign: University of Illinois Urbana-Champaign, 2026. DOI: <a href="https://doi.org/10.13012/B2IDB-9651987_V10" target="_blank">10.13012/B2IDB-9651987_V10</a>.</span>
        <div class="base-link">🔗 <a href="https://clinecenter.illinois.edu/project/research-themes/democracy-and-development/coup-detat-project" target="_blank">clinecenter.illinois.edu</a></div>
      </div>
      <div class="base-card">
        <b>CSP — Center for Systemic Peace</b>
        <span>MARSHALL, Monty G.; MARSHALL, Donna Ramsey. Coup d'Etat Events, 1946–2018: Codebook. Vienna: Center for Systemic Peace, 2022.</span>
        <div class="base-link">🔗 <a href="https://www.systemicpeace.org/inscrdata.html" target="_blank">systemicpeace.org/inscrdata.html</a></div>
      </div>
      <div class="base-card">
        <b>Colpus — Colpus Dataset</b>
        <span>CHIN, John J.; CARTER, David B.; WRIGHT, Joseph G. The Varieties of Coups D'état: Introducing the Colpus Dataset. <i>International Studies Quarterly</i>, v. 65, n. 4, p. 1040–1051, 2021. DOI: <a href="https://doi.org/10.1093/isq/sqab058" target="_blank">10.1093/isq/sqab058</a>.</span>
        <div class="base-link">🔗 <a href="https://www.johnjchin.com/colpus" target="_blank">johnjchin.com/colpus</a></div>
      </div>
      <div class="base-card">
        <b>Global — Global Instances of Coups</b>
        <span>POWELL, Jonathan M.; THYNE, Clayton L. Global Instances of Coups from 1950 to 2010: A New Dataset. <i>Journal of Peace Research</i>, v. 48, n. 2, p. 249–259, 2011. DOI: <a href="https://doi.org/10.1177/0022343310397436" target="_blank">10.1177/0022343310397436</a>.</span>
        <div class="base-link">🔗 <a href="https://jonathanmpowell.com/coups/" target="_blank">jonathanmpowell.com/coups</a></div>
      </div>
      <div class="base-card">
        <b>Regime — Regime Types and Regime Change</b>
        <span>BJØRNSKOV, Christian; RODE, Martin. Regime Types and Regime Change: A New Dataset. <i>SSRN Electronic Journal</i>, 2018. DOI: <a href="https://doi.org/10.2139/ssrn.3234263" target="_blank">10.2139/ssrn.3234263</a>.</span>
        <div class="base-link">🔗 <a href="https://sites.google.com/unav.es/martin-rode/home/data" target="_blank">sites.google.com/unav.es/martin-rode</a></div>
      </div>
    </div>
    <div class="stats-full-title">${t('basesDefinitionsTitle')}</div>
    <div class="def-grid">
      <div class="def-card">
        <div class="def-name">CAM — Coup Agency and Mechanisms Data</div>
        <div class="def-facts">
          <span class="def-fact-lbl">${icoAtores}${t('basesLblAtores')}</span><span class="def-fact-val">military officers</span>
          <span class="def-fact-lbl">${icoAcao}${t('basesLblAcao')}</span><span class="def-fact-val">illegal and overt attempts to unseat</span>
          <span class="def-fact-lbl">${icoAlvo}${t('basesLblAlvo')}</span><span class="def-fact-val">sitting executives</span>
          <span class="def-fact-lbl">${icoSucesso}${t('basesLblSucesso')}</span><span class="def-fact-val">coup plotters unseat the incumbent office holder for at least ten days</span>
          <span class="def-fact-lbl">${icoTipos}${t('basesLblTipos')}</span><span class="def-fact-val">${eventTypesVal(false)}</span>
          <span class="def-fact-lbl">${icoPeriodo}${t('basesLblPeriodo')}</span><span class="def-fact-val">${periodVal('01/1950', '01/2022')}</span>
        </div>
        <blockquote class="def-short">…illegal and overt attempts by military officers to unseat sitting executives.</blockquote>
        <blockquote class="def-full">In contrast to other coup datasets, CAM applies a narrower empirical focus on coups and coup attempts including military personnel among the plotters, rather than palace coups or other forms of take-over exclusively by civilian elites. The operational definition for military coups therefore reads: military coups d'état are illegal and overt attempts by military officers to unseat sitting executives. A successful coup in the CAM dataset occurs where coup plotters unseat the incumbent office holder for at least ten days.</blockquote>
        <button type="button" class="def-expand" onclick="toggleDefCard(this)">${t('basesExpandBtn')}</button>
        <div class="def-source">${t('basesFonte')}Codebook-v3.0</div>
      </div>
      <div class="def-card">
        <div class="def-name">Cline — Cline Center Coup d'État Project Dataset</div>
        <div class="def-facts">
          <span class="def-fact-lbl">${icoAtores}${t('basesLblAtores')}</span><span class="def-fact-val">any actors</span>
          <span class="def-fact-lbl">${icoAcao}${t('basesLblAcao')}</span><span class="def-fact-val">organized efforts to effect sudden and irregular (e.g., illegal, or extra-legal) removal or to displace it of the highest levels of one or more branches of government</span>
          <span class="def-fact-lbl">${icoAlvo}${t('basesLblAlvo')}</span><span class="def-fact-val">incumbent executive authority of a national government</span>
          <span class="def-fact-lbl">${icoSucesso}${t('basesLblSucesso')}</span><span class="def-fact-val">targeted incumbents lose power (does not require evidence that the conspirators form an effective government or exert positive control of the state)</span>
          <span class="def-fact-lbl">${icoTipos}${t('basesLblTipos')}</span><span class="def-fact-val">${eventTypesVal(true)}</span>
          <span class="def-fact-lbl">${icoPeriodo}${t('basesLblPeriodo')}</span><span class="def-fact-val">${periodVal('01/1945', '01/2026')}</span>
        </div>
        <blockquote class="def-short">…organized efforts to effect sudden and irregular (e.g., illegal, or extra-legal) removal of the incumbent executive authority of a national government, or to displace the authority of the highest levels of one or more branches of government.</blockquote>
        <blockquote class="def-full">The Coup d'État Project defines coups d'état as organized efforts to effect sudden and irregular (e.g., illegal, or extra-legal) removal of the incumbent executive authority of a national government, or to displace the authority of the highest levels of one or more branches of government.</blockquote>
        <button type="button" class="def-expand" onclick="toggleDefCard(this)">${t('basesExpandBtn')}</button>
        <div class="def-source">${t('basesFonte')}Cline Center Coup d'État Codebook v.2.2.2</div>
      </div>
      <div class="def-card">
        <div class="def-name">CSP — Center for Systemic Peace</div>
        <div class="def-facts">
          <span class="def-fact-lbl">${icoAtores}${t('basesLblAtores')}</span><span class="def-fact-val">dissident/opposition faction within the country's ruling or political elites</span>
          <span class="def-fact-lbl">${icoAcao}${t('basesLblAcao')}</span><span class="def-fact-val">forceful seizure that results in a substantial change in the executive leadership and the policies of the prior regime (although not necessarily in the nature of regime authority or mode of governance)</span>
          <span class="def-fact-lbl">${icoAlvo}${t('basesLblAlvo')}</span><span class="def-fact-val">executive authority and office</span>
          <span class="def-fact-lbl">${icoSucesso}${t('basesLblSucesso')}</span><span class="def-fact-val">effective authority must be exercised by new executive for at least one month</span>
          <span class="def-fact-lbl">${icoTipos}${t('basesLblTipos')}</span><span class="def-fact-val">${eventTypesVal(true)}</span>
          <span class="def-fact-lbl">${icoPeriodo}${t('basesLblPeriodo')}</span><span class="def-fact-val">${periodVal('01/1946', '11/2021')}</span>
        </div>
        <blockquote class="def-short">…a forceful seizure of executive authority and office by a dissident/opposition faction within the country's ruling or political elites that results in a substantial change in the executive leadership and the policies of the prior regime (although not necessarily in the nature of regime authority or mode of governance).</blockquote>
        <blockquote class="def-full">A coup d'état is defined as a forceful seizure of executive authority and office by a dissident/opposition faction within the country's ruling or political elites that results in a substantial change in the executive leadership and the policies of the prior regime (although not necessarily in the nature of regime authority or mode of governance). Social revolutions, victories by oppositional forces in civil wars, and popular uprisings, while they may lead to substantial changes in central authority, are not considered coups d'état. Voluntary transfers of executive authority or transfers of office due to the death or incapacitance of a ruling executive are, likewise, not considered coups d'état. The forcible ouster of a regime accomplished by, or with the crucial support of, invading foreign forces is not here considered a coup d'état.</blockquote>
        <button type="button" class="def-expand" onclick="toggleDefCard(this)">${t('basesExpandBtn')}</button>
        <div class="def-source">${t('basesFonte')}CSP Coups Codebook 2021</div>
      </div>
      <div class="def-card">
        <div class="def-name">Colpus — Colpus Dataset</div>
        <div class="def-facts">
          <span class="def-fact-lbl">${icoAtores}${t('basesLblAtores')}</span><span class="def-fact-val">one or more civilian members of the incumbent ruling regime and/or one or more members of the military or security apparatus</span>
          <span class="def-fact-lbl">${icoAcao}${t('basesLblAcao')}</span><span class="def-fact-val">concrete, observable, and unconstitutional actions to oust from power</span>
          <span class="def-fact-lbl">${icoAlvo}${t('basesLblAlvo')}</span><span class="def-fact-val">incumbent ruling regime, regime leader or presumptive regime leader</span>
          <span class="def-fact-lbl">${icoSucesso}${t('basesLblSucesso')}</span><span class="def-fact-val">the post-coup leader seizes power for at least one week (the "one week rule"), and/or the coup results in regime change, according to Geddes, Wright, and Frantz (2014) (the "regime change rule")</span>
          <span class="def-fact-lbl">${icoTipos}${t('basesLblTipos')}</span><span class="def-fact-val">${eventTypesVal(false)}</span>
          <span class="def-fact-lbl">${icoPeriodo}${t('basesLblPeriodo')}</span><span class="def-fact-val">${periodVal('01/1946', '11/2022')}</span>
        </div>
        <blockquote class="def-short">…whenever the incumbent ruling regime or regime leader is ousted from power (or a presumptive regime leader is prevented from taking power) as a result of concrete, observable, and unconstitutional actions by one or more civilian members of the incumbent ruling regime and/or one or more members of the military or security apparatus.</blockquote>
        <blockquote class="def-full">A coup d'état occurs whenever the incumbent ruling regime or regime leader is ousted from power (or a presumptive regime leader is prevented from taking power) as a result of concrete, observable, and unconstitutional actions by one or more civilian members of the incumbent ruling regime and/or one or more members of the military or security apparatus. A military coup attempt is an attempted coup d'état involving at least one member of the regime's current military or coercive apparatus. A non-military coup attempt is an attempted coup d'état involving only civilian members of the governmental apparatus (i.e. cabinet members, the Vice President, the Crown Prince) but involved no concrete actions by military actors. According to our definition, therefore, military coup attempts may be civilian-led, but non-military coup attempts are never military-led.</blockquote>
        <button type="button" class="def-expand" onclick="toggleDefCard(this)">${t('basesExpandBtn')}</button>
        <div class="def-source">${t('basesFonte')}The Colpus Dataset Codebook</div>
      </div>
      <div class="def-card">
        <div class="def-name">Global — Global Instances of Coups</div>
        <div class="def-facts">
          <span class="def-fact-lbl">${icoAtores}${t('basesLblAtores')}</span><span class="def-fact-val">military or other elites within the state apparatus</span>
          <span class="def-fact-lbl">${icoAcao}${t('basesLblAcao')}</span><span class="def-fact-val">overt attempts to unseat the sitting head of state using unconstitutional means</span>
          <span class="def-fact-lbl">${icoAlvo}${t('basesLblAlvo')}</span><span class="def-fact-val">sitting head of state</span>
          <span class="def-fact-lbl">${icoSucesso}${t('basesLblSucesso')}</span><span class="def-fact-val">coup perpetrators seize and hold power for at least seven days</span>
          <span class="def-fact-lbl">${icoTipos}${t('basesLblTipos')}</span><span class="def-fact-val">${eventTypesVal(false)}</span>
          <span class="def-fact-lbl">${icoPeriodo}${t('basesLblPeriodo')}</span><span class="def-fact-val">${periodVal('01/1950', '12/2025')}</span>
        </div>
        <blockquote class="def-short">…overt attempts by the military or other elites within the state apparatus to unseat the sitting head of state using unconstitutional means.</blockquote>
        <blockquote class="def-full">Coups d'etat are defined as overt attempts by the military or other elites within the state apparatus to unseat the sitting head of state using unconstitutional means. There is no minimal death threshold for defining a coup. A coup attempt is defined as successful if the coup perpetrators seize and hold power for at least seven days.</blockquote>
        <button type="button" class="def-expand" onclick="toggleDefCard(this)">${t('basesExpandBtn')}</button>
        <div class="def-source">${t('basesFonte')}Global Instances of Coups from 1950 to 2010 — Codebook Version 2011.04.04 (Powell &amp; Thyne 2011:252)</div>
      </div>
      <div class="def-card">
        <div class="def-name">Regime — Regime Types and Regime Change</div>
        <div class="def-facts">
          <span class="def-fact-lbl">${icoAtores}${t('basesLblAtores')}</span><span class="def-fact-val">military or other elites within the state apparatus</span>
          <span class="def-fact-lbl">${icoAcao}${t('basesLblAcao')}</span><span class="def-fact-val">overt attempts to unseat the sitting head of state using unconstitutional means</span>
          <span class="def-fact-lbl">${icoAlvo}${t('basesLblAlvo')}</span><span class="def-fact-val">sitting head of state</span>
          <span class="def-fact-lbl">${icoSucesso}${t('basesLblSucesso')}</span><span class="def-fact-val">coup perpetrators seize and hold power for at least seven days</span>
          <span class="def-fact-lbl">${icoTipos}${t('basesLblTipos')}</span><span class="def-fact-val">${eventTypesVal(false)}</span>
          <span class="def-fact-lbl">${icoPeriodo}${t('basesLblPeriodo')}</span><span class="def-fact-val">${periodVal('08/1949', '12/2024')}</span>
        </div>
        <blockquote class="def-short">…information available in Polity IV and Powell and Thyne (2011).</blockquote>
        <blockquote class="def-full">Our starting point was the information available in Polity IV and Powell and Thyne (2011). With the combined list, we verified all the given information employing newspaper material from the Lexis-Nexis database and, in cases dating before 1970, historical information from the Encyclopedia Britannica, Luttwak's (1968) handbook of coups, Singh's (2014) coups study, and newspaper archives. Our database does not include rumoured coups, which we define as cases where only government sources claimed a coup had been foiled, or cases in which only one international newspaper reported that a coup attempt had taken place. To avoid coding these false positives, all coup attempts in our data had to be reported independently by at least two international newspapers.</blockquote>
        <button type="button" class="def-expand" onclick="toggleDefCard(this)">${t('basesExpandBtn')}</button>
        <div class="def-source">${t('basesFonte')}Bjørnskov, Christian; Rode, Martin. Regime Types and Regime Change: A New Dataset. SSRN, 2018. DOI: <a href="https://doi.org/10.2139/ssrn.3234263" target="_blank">10.2139/ssrn.3234263</a></div>
      </div>
    </div>
  `;
}

renderStats(getDataset());
renderBasesView();
updateActiveFilters();
render();

// Custom themed dropdowns — replaces native <select> open menus with site-styled panels
(function initCustomSelects(){
  const syncs = [];

  function build(sel, container, extraTriggerClass, multi){
    const trigger = document.createElement('div');
    trigger.className = 'cs-trigger' + (extraTriggerClass ? ' ' + extraTriggerClass : '');
    const lbl = document.createElement('span');
    const arr = document.createElement('span');
    arr.className = 'cs-arr';
    arr.textContent = '▾';
    trigger.append(lbl, arr);

    const panel = document.createElement('div');
    panel.className = 'cs-panel' + (multi ? ' cs-multi' : '');

    Array.from(sel.options).forEach(opt => {
      // A single-select's empty-value option is just a reset placeholder (e.g. "Export") used
      // for the trigger's idle label — it isn't a real choice, so skip it in the panel to avoid
      // showing a redundant, inert entry alongside the actual options.
      if(!multi && opt.value === '') return;
      const item = document.createElement('div');
      item.className = 'cs-opt';
      item.dataset.val = opt.value;
      const labelSpan = document.createElement('span');
      labelSpan.className = 'cs-opt-label';
      labelSpan.textContent = opt.text;
      item.appendChild(labelSpan);
      item._opt = opt;
      item._labelSpan = labelSpan;
      item.addEventListener('click', e => {
        e.stopPropagation();
        if(multi){
          const map = multiSel[sel.id];
          if(opt.value === 'all'){ map.clear(); }
          else if(map.has(opt.value)){ map.delete(opt.value); }
          else { map.set(opt.value, 'both'); }
          sync();
          sel.dispatchEvent(new Event('change'));
          // keep panel open so several options can be picked
        } else {
          sel.value = item.dataset.val;
          sel.dispatchEvent(new Event('change'));
          sync();
          close();
        }
      });

      if(multi && opt.value !== 'all'){
        // compare-mode-only per-option scope chips — click the option itself to apply to both periods;
        // click A or B to restrict this value to just that period
        const scopeWrap = document.createElement('span');
        scopeWrap.className = 'cs-opt-scope';
        [['A','A'], ['B','B']].forEach(([label, sc]) => {
          const chip = document.createElement('button');
          chip.type = 'button';
          chip.className = 'cs-scope-chip cs-scope-chip-' + sc;
          chip.dataset.scope = sc;
          chip.title = t('scopeChipTitle').replace('{sc}', sc);
          chip.textContent = label;
          chip.addEventListener('click', e => {
            e.stopPropagation();
            const map = multiSel[sel.id];
            if(map.get(opt.value) === sc){ map.delete(opt.value); }
            else { map.set(opt.value, sc); }
            sync();
            sel.dispatchEvent(new Event('change'));
          });
          scopeWrap.appendChild(chip);
        });
        item.appendChild(scopeWrap);
      }

      panel.appendChild(item);
    });

    function sync(){
      // refresh each option's visible label from its live <option> text (picks up language changes)
      panel.querySelectorAll('.cs-opt').forEach(it => {
        if(it._opt && it._labelSpan) it._labelSpan.textContent = it._opt.text;
      });
      const allText = sel.options[0] ? sel.options[0].text : '';
      if(multi){
        const map = multiSel[sel.id];
        if(map.size === 0) lbl.textContent = allText;
        else if(map.size === 1){
          const opt = Array.from(sel.options).find(o => o.value === [...map.keys()][0]);
          lbl.textContent = opt ? opt.text : allText;
        }
        else lbl.textContent = t('nSelected').replace('{n}', map.size);
        panel.querySelectorAll('.cs-opt').forEach(it => {
          const v = it.dataset.val;
          it.classList.toggle('cs-chosen', v === 'all' ? map.size === 0 : map.has(v));
          const scope = map.get(v);
          it.querySelectorAll('.cs-scope-chip').forEach(chip => {
            chip.classList.toggle('active', scope === chip.dataset.scope);
          });
        });
      } else {
        lbl.textContent = sel.options[sel.selectedIndex]?.text ?? '';
        panel.querySelectorAll('.cs-opt').forEach(it =>
          it.classList.toggle('cs-chosen', it.dataset.val === sel.value));
      }
    }
    function close(){
      panel.classList.remove('cs-visible');
      trigger.classList.remove('cs-open');
    }
    trigger.addEventListener('click', e => {
      e.stopPropagation();
      const opening = !panel.classList.contains('cs-visible');
      document.querySelectorAll('.cs-panel.cs-visible').forEach(p => p.classList.remove('cs-visible'));
      document.querySelectorAll('.cs-trigger.cs-open').forEach(t => t.classList.remove('cs-open'));
      if(opening){ panel.classList.add('cs-visible'); trigger.classList.add('cs-open'); }
    });
    panel.addEventListener('click', e => e.stopPropagation());
    // The leading icon is a sibling of the trigger, not a child, and is pointer-events:none — so a
    // click over it lands on the wrapper and never reaches the trigger, leaving a dead strip on the
    // left of every filter button. Forward those clicks so the whole control responds.
    container.addEventListener('click', e => {
      if(e.target.closest('.cs-trigger') || e.target.closest('.cs-panel')) return;
      // must stop here as the trigger's own handler does: otherwise this click carries on to the
      // document listener that closes every panel, shutting the one we just opened
      e.stopPropagation();
      trigger.click();
    });

    sel.style.display = 'none';
    container.insertBefore(trigger, sel);
    container.appendChild(panel);
    syncs.push(sync);
    sync();
  }

  // toolbar selects (inside .select-wrap) — multi-select enabled, except ones marked
  // data-single (e.g. the export control), which fire once and reset rather than accumulate
  // a persistent filter value, so they're built as single-select like the sort dropdown below.
  document.querySelectorAll('.select-wrap select:not([data-single])').forEach(sel => build(sel, sel.parentElement, null, true));
  document.querySelectorAll('.select-wrap select[data-single]').forEach(sel => build(sel, sel.parentElement, null, false));

  // sort select (standalone — wrap it first) — single-select
  const sortSel = document.getElementById('sortSel');
  if(sortSel){
    const wrap = document.createElement('div');
    wrap.className = 'sort-cs';
    sortSel.parentNode.insertBefore(wrap, sortSel);
    wrap.appendChild(sortSel);
    build(sortSel, wrap, null, false);
  }

  document.addEventListener('click', () => {
    document.querySelectorAll('.cs-panel.cs-visible').forEach(p => p.classList.remove('cs-visible'));
    document.querySelectorAll('.cs-trigger.cs-open').forEach(t => t.classList.remove('cs-open'));
  });

  window.syncCustomSelects = () => syncs.forEach(fn => fn());
})();

// The browser's own title tooltip is an unstyleable white OS box. On first hover we lift the
// title into data-tip and render our own instead — mouseover fires immediately, well before the
// browser's ~1s delay, so the native box never gets the chance to appear. Converting lazily on
// hover (rather than sweeping the DOM once) means rows, KPI cards and map layers rendered later
// are covered too, and a language switch that rewrites title is picked up on the next hover.
(function customTooltips(){
  const pop = document.createElement('div');
  pop.className = 'tip-pop';
  document.body.appendChild(pop);
  let timer = null, current = null;

  function hide(){
    if(timer){ clearTimeout(timer); timer = null; }
    current = null;
    pop.classList.remove('show');
  }
  function show(el, text){
    pop.textContent = text;
    pop.classList.add('show');
    const r = el.getBoundingClientRect();
    const p = pop.getBoundingClientRect();
    let x = r.left + r.width / 2 - p.width / 2;
    let y = r.top - p.height - 8;
    if(y < 6) y = r.bottom + 8;                                     // flip below near the top edge
    x = Math.max(6, Math.min(x, window.innerWidth - p.width - 6));  // keep clear of both sides
    pop.style.left = Math.round(x) + 'px';
    pop.style.top  = Math.round(y) + 'px';
  }

  document.addEventListener('mouseover', e => {
    const el = e.target && e.target.closest ? e.target.closest('[title],[data-tip]') : null;
    if(!el){ hide(); return; }
    if(el.hasAttribute('title')){
      const text = el.getAttribute('title');
      el.removeAttribute('title');
      if(text){
        el.setAttribute('data-tip', text);
        // icon-only targets (the six base squares, for one) lose their only label otherwise
        if(!el.textContent.trim() && !el.hasAttribute('aria-label')) el.setAttribute('aria-label', text);
      }
    }
    const text = el.getAttribute('data-tip');
    if(!text || current === el) return;
    hide();
    current = el;
    timer = setTimeout(() => { timer = null; show(el, text); }, 380);
  });
  document.addEventListener('mouseout', e => {
    if(current && (!e.relatedTarget || !current.contains(e.relatedTarget))) hide();
  });
  document.addEventListener('mousedown', hide);
  window.addEventListener('scroll', hide, true);
  window.addEventListener('blur', hide);
})();

applyI18n();

;(function(){
  const _ai = applyI18n;
  applyI18n = function(){ const r = _ai.apply(this, arguments); syncHeaderToggles(); return r; };
  syncHeaderToggles();
})();
