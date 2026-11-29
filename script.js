// AceTech Embalagens — Planilha desenvolvida por Henrique Pereira Lima
const PAGE_TITLE = 'ACETECH EMBALAGENS — Controle de Processo e Inspeção - Impressão';
const REPORT_RECIPIENT = 'devhenrique.js@gmail.com';
const REPORT_SUBJECT = 'ALTERAÇÃO NOS LOTES DE TINTAS - CONTROLE DE PROCESSO ACETECH IMPRESÃO';

// *** PARTE NOVA - COLA SEU LINK DO APPS SCRIPT AQUI DEPOIS ***
const APPS_SCRIPT_URL = 'COLE_AQUI_SEU_LINK_DO_APPS_SCRIPT';

let operatorEmail = localStorage.getItem('acetech_operator_email') || '';

const BASE_CATALOG = [
  { "id": "lm-am-bz", "category": "COR ANJO LM", "name": "AM-BZ", "lot": "200941-05", "supplier": "Anjo LM", "swatchHex": "#FACC15" },
  { "id": "lm-az-ft", "category": "COR ANJO LM", "name": "AZ-FT", "lot": "201267-04", "supplier": "Anjo LM", "swatchHex": "#1D4ED8" },
  { "id": "lm-laca", "category": "COR ANJO LM", "name": "LACA", "lot": "201267-10", "supplier": "Anjo LM", "swatchHex": "#E11D48" },
  { "id": "lm-rubi", "category": "COR ANJO LM", "name": "RUBI", "lot": "201267-11", "supplier": "Anjo LM", "swatchHex": "#9F1239" },
  { "id": "lm-prata", "category": "COR ANJO LM", "name": "PRATA", "lot": "200941-02", "supplier": "Anjo LM", "swatchHex": "#94A3B8" },
  { "id": "lm-rosa", "category": "COR ANJO LM", "name": "ROSA", "lot": "199399-01", "supplier": "Anjo LM", "swatchHex": "#F472B6" },
  { "id": "lm-verde", "category": "COR ANJO LM", "name": "VERDE", "lot": "200649-06", "supplier": "Anjo LM", "swatchHex": "#16A34A" },
  { "id": "lm-violet", "category": "COR ANJO LM", "name": "VIOLET", "lot": "201267-08", "supplier": "Anjo LM", "swatchHex": "#7C3AED" },
  { "id": "lm-preto", "category": "COR ANJO LM", "name": "PRETO", "lot": "200457-04", "supplier": "Anjo LM", "swatchHex": "#0F172A" },
  { "id": "lm-branco", "category": "COR ANJO LM", "name": "BRANCO", "lot": "201267-01", "supplier": "Anjo LM", "swatchHex": "#F8FAFC" },
  { "id": "lm-base-corte", "category": "COR ANJO LM", "name": "Base de corte", "lot": "201267-12", "supplier": "Anjo LM", "swatchHex": "#E2E8F0" },
  { "id": "inx-branco", "category": "COR ANJO LM", "name": "BRANCO INX", "lot": "3464007", "supplier": "INX", "swatchHex": "#F1F5F9" },
  { "id": "gl-am-bz", "category": "COR ANJO GL", "name": "AM-BZ", "lot": "197502-02", "supplier": "Anjo GL", "swatchHex": "#FACC15" },
  { "id": "gl-az-ft", "category": "COR ANJO GL", "name": "AZ-FT", "lot": "197502-01", "supplier": "Anjo GL", "swatchHex": "#1D4ED8" },
  { "id": "gl-laca", "category": "COR ANJO GL", "name": "LACA", "lot": "199136-06", "supplier": "Anjo GL", "swatchHex": "#E11D48" },
  { "id": "gl-rubi", "category": "COR ANJO GL", "name": "RUBI", "lot": "195185-06", "supplier": "Anjo GL", "swatchHex": "#9F1239" },
  { "id": "gl-branco", "category": "COR ANJO GL", "name": "BRANCO", "lot": "197272-0", "supplier": "Anjo GL", "swatchHex": "#F8FAFC" },
  { "id": "gl-base", "category": "COR ANJO GL", "name": "Base", "lot": "198851-07", "supplier": "Anjo GL", "swatchHex": "#E2E8F0" },
  { "id": "gl-preto-ch", "category": "COR ANJO GL", "name": "PRETO CH", "lot": "197718-03", "supplier": "Anjo GL", "swatchHex": "#0F172A" },
  { "id": "cromia-lm-am", "category": "CROMIAS ANJO LM", "name": "AM", "lot": "201267-06", "supplier": "Anjo LM", "swatchHex": "#FDE047" },
  { "id": "cromia-lm-cyan", "category": "CROMIAS ANJO LM", "name": "CYAN", "lot": "199523-04", "supplier": "Anjo LM", "swatchHex": "#06B6D4" },
  { "id": "cromia-lm-mag", "category": "CROMIAS ANJO LM", "name": "MAG", "lot": "200649-09", "supplier": "Anjo LM", "swatchHex": "#EC4899" },
  { "id": "cromia-lm-preto", "category": "CROMIAS ANJO LM", "name": "PRETO", "lot": "201267-07", "supplier": "Anjo LM", "swatchHex": "#0F172A" },
  { "id": "cromia-gl-am", "category": "CROMIAS ANJO GL", "name": "AM", "lot": "198251-02", "supplier": "Anjo GL", "swatchHex": "#FDE047" },
  { "id": "cromia-gl-cyan", "category": "CROMIAS ANJO GL", "name": "CYAN", "lot": "198251-08", "supplier": "Anjo GL", "swatchHex": "#06B6D4" },
  { "id": "cromia-gl-mag", "category": "CROMIAS ANJO GL", "name": "MAG", "lot": "192650-28", "supplier": "Anjo GL", "swatchHex": "#EC4899" },
  { "id": "cromia-gl-preto", "category": "CROMIAS ANJO GL", "name": "PRETO", "lot": "192650-29", "supplier": "Anjo GL", "swatchHex": "#0F172A" },
  { "id": "wk-am-cromia", "category": "WIKOFF", "name": "AM CROMIA", "lot": "75914-26", "supplier": "Wikoff", "swatchHex": "#FDE047" },
  { "id": "wk-mg", "category": "WIKOFF", "name": "MG", "lot": "75792-26", "supplier": "Wikoff", "swatchHex": "#EC4899" },
  { "id": "wk-cyan", "category": "WIKOFF", "name": "CYAN", "lot": "76259-26", "supplier": "Wikoff", "swatchHex": "#06B6D4" },
  { "id": "wk-pt", "category": "WIKOFF", "name": "PT", "lot": "74200-26", "supplier": "Wikoff", "swatchHex": "#0F172A" },
  { "id": "wk-laca", "category": "WIKOFF", "name": "LACA", "lot": "75008-26", "supplier": "Wikoff", "swatchHex": "#E11D48" },
  { "id": "wk-vio", "category": "WIKOFF", "name": "VIO", "lot": "75562-26", "supplier": "Wikoff", "swatchHex": "#7C3AED" },
  { "id": "wk-am-rt", "category": "WIKOFF", "name": "AM RT", "lot": "75793-26", "supplier": "Wikoff", "swatchHex": "#F59E0B" },
  { "id": "wk-branco", "category": "WIKOFF", "name": "Branco", "lot": "75941-26", "supplier": "Wikoff", "swatchHex": "#F8FAFC" },
  { "id": "wk-verniz", "category": "WIKOFF", "name": "Verniz", "lot": "75791-26", "supplier": "Wikoff", "swatchHex": "#CBD5E1" }
];
