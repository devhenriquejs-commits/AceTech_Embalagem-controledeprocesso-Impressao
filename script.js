// AceTech Embalagens — Planilha desenvolvida por Henrique Pereira Lima
const PAGE_TITLE = 'ACETECH EMBALAGENS — Controle de Processo e Inspeção - Impressão';
const REPORT_RECIPIENT = 'devhenrique.js@gmail.com';
const REPORT_SUBJECT = 'ALTERAÇÃO NOS LOTES DE TINTAS - CONTROLE DE PROCESSO ACETECH IMPRESÃO';
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyOHYLsnsXLtG-L2OWMGI2WDQNOcJJKc8S2IuQRSTr3rxcJ5MX-wupLU846lSmI79ustw/exec';
let operatorEmail = localStorage.getItem('acetech_operator_email') || '';
const BASE_CATALOG = [
  {
    "id": "lm-am-bz",
    "category": "COR ANJO LM",
    "name": "AM-BZ",
    "lot": "202922-10",
    "supplier": "Anjo LM",
    "swatchHex": "#FACC15"
  },
  {
    "id": "lm-az-ft",
    "category": "COR ANJO LM",
    "name": "AZ-FT",
    "lot": "202922-11",
    "supplier": "Anjo LM",
    "swatchHex": "#1D4ED8"
  },
  {
    "id": "lm-laca",
    "category": "COR ANJO LM",
    "name": "LACA",
    "lot": "202922-12",
    "supplier": "Anjo LM",
    "swatchHex": "#E11D48"
  },
  {
    "id": "lm-rubi",
    "category": "COR ANJO LM",
    "name": "RUBI",
    "lot": "202922-13",
    "supplier": "Anjo LM",
    "swatchHex": "#9F1239"
  },
  {
    "id": "lm-prata",
    "category": "COR ANJO LM",
    "name": "PRATA",
    "lot": "202276-03",
    "supplier": "Anjo LM",
    "swatchHex": "#94A3B8"
  },
  {
    "id": "lm-rosa",
    "category": "COR ANJO LM",
    "name": "ROSA",
    "lot": "202922-14",
    "supplier": "Anjo LM",
    "swatchHex": "#F472B6"
  },
  {
    "id": "lm-verde",
    "category": "COR ANJO LM",
    "name": "VERDE",
    "lot": "202718-20",
    "supplier": "Anjo LM",
    "swatchHex": "#16A34A"
  },
  {
    "id": "lm-violet",
    "category": "COR ANJO LM",
    "name": "VIOLET",
    "lot": "202718-18",
    "supplier": "Anjo LM",
    "swatchHex": "#7C3AED"
  },
  {
    "id": "lm-preto",
    "category": "COR ANJO LM",
    "name": "PRETO",
    "lot": "202922-05",
    "supplier": "Anjo LM",
    "swatchHex": "#0F172A"
  },
  {
    "id": "lm-branco",
    "category": "COR ANJO LM",
    "name": "BRANCO",
    "lot": "202922-03",
    "supplier": "Anjo LM",
    "swatchHex": "#F8FAFC"
  },
  {
    "id": "lm-base-corte",
    "category": "COR ANJO LM",
    "name": "Base de corte",
    "lot": "202922-04",
    "supplier": "Anjo LM",
    "swatchHex": "#E2E8F0"
  },
  {
    "id": "inx-branco",
    "category": "COR ANJO LM",
    "name": "BRANCO INX",
    "lot": "3464007",
    "supplier": "INX",
    "swatchHex": "#F1F5F9"
  },
  {
    "id": "gl-am-bz",
    "category": "COR ANJO GL",
    "name": "AM-BZ",
    "lot": "197502-02",
    "supplier": "Anjo GL",
    "swatchHex": "#FACC15"
  },
  {
    "id": "gl-az-ft",
    "category": "COR ANJO GL",
    "name": "AZ-FT",
    "lot": "197502-01",
    "supplier": "Anjo GL",
    "swatchHex": "#1D4ED8"
  },
  {
    "id": "gl-laca",
    "category": "COR ANJO GL",
    "name": "LACA",
    "lot": "199136-06",
    "supplier": "Anjo GL",
    "swatchHex": "#E11D48"
  },
  {
    "id": "gl-rubi",
    "category": "COR ANJO GL",
    "name": "RUBI",
    "lot": "195185-06",
    "supplier": "Anjo GL",
    "swatchHex": "#9F1239"
  },
  {
    "id": "gl-branco",
    "category": "COR ANJO GL",
    "name": "BRANCO",
    "lot": "197272-0",
    "supplier": "Anjo GL",
    "swatchHex": "#F8FAFC"
  },
  {
    "id": "gl-base",
    "category": "COR ANJO GL",
    "name": "Base",
    "lot": "198851-07",
    "supplier": "Anjo GL",
    "swatchHex": "#E2E8F0"
  },
  {
    "id": "gl-preto-ch",
    "category": "COR ANJO GL",
    "name": "PRETO CH",
    "lot": "197718-03",
    "supplier": "Anjo GL",
    "swatchHex": "#0F172A"
  },
  {
    "id": "cromia-lm-am",
    "category": "CROMIAS ANJO LM",
    "name": "AM",
    "lot": "202922-08",
    "supplier": "Anjo LM",
    "swatchHex": "#FDE047"
  },
  {
    "id": "cromia-lm-cyan",
    "category": "CROMIAS ANJO LM",
    "name": "CYAN",
    "lot": "202922-09",
    "supplier": "Anjo LM",
    "swatchHex": "#06B6D4"
  },
  {
    "id": "cromia-lm-mag",
    "category": "CROMIAS ANJO LM",
    "name": "MAG",
    "lot": "202718-15",
    "supplier": "Anjo LM",
    "swatchHex": "#EC4899"
  },
  {
    "id": "cromia-lm-preto",
    "category": "CROMIAS ANJO LM",
    "name": "PRETO",
    "lot": "202718-16",
    "supplier": "Anjo LM",
    "swatchHex": "#0F172A"
  },
  {
    "id": "cromia-gl-am",
    "category": "CROMIAS ANJO GL",
    "name": "AM",
    "lot": "202276-02",
    "supplier": "Anjo GL",
    "swatchHex": "#FDE047"
  },
  {
    "id": "cromia-gl-cyan",
    "category": "CROMIAS ANJO GL",
    "name": "CYAN",
    "lot": "202276-05",
    "supplier": "Anjo GL",
    "swatchHex": "#06B6D4"
  },
  {
    "id": "cromia-gl-mag",
    "category": "CROMIAS ANJO GL",
    "name": "MAG",
    "lot": "198251-05",
    "supplier": "Anjo GL",
    "swatchHex": "#EC4899"
  },
  {
    "id": "cromia-gl-preto",
    "category": "CROMIAS ANJO GL",
    "name": "PRETO",
    "lot": "202922-07",
    "supplier": "Anjo GL",
    "swatchHex": "#0F172A"
  },
  {
    "id": "wk-am-cromia",
    "category": "WIKOFF",
    "name": "AM CROMIA",
    "lot": "75914-26",
    "supplier": "Wikoff",
    "swatchHex": "#FDE047"
  },
  {
    "id": "wk-mg",
    "category": "WIKOFF",
    "name": "MG",
    "lot": "75792-26",
    "supplier": "Wikoff",
    "swatchHex": "#EC4899"
  },
  {
    "id": "wk-cyan",
    "category": "WIKOFF",
    "name": "CYAN",
    "lot": "76259-26",
    "supplier": "Wikoff",
    "swatchHex": "#06B6D4"
  },
  {
    "id": "wk-pt",
    "category": "WIKOFF",
    "name": "PT",
    "lot": "74200-26",
    "supplier": "Wikoff",
    "swatchHex": "#0F172A"
  },
  {
    "id": "wk-laca",
    "category": "WIKOFF",
    "name": "LACA",
    "lot": "75008-26",
    "supplier": "Wikoff",
    "swatchHex": "#E11D48"
  },
  {
    "id": "wk-vio",
    "category": "WIKOFF",
    "name": "VIO",
    "lot": "75562-26",
    "supplier": "Wikoff",
    "swatchHex": "#7C3AED"
  },
  {
    "id": "wk-am-rt",
    "category": "WIKOFF",
    "name": "AM RT",
    "lot": "75793-26",
    "supplier": "Wikoff",
    "swatchHex": "#F59E0B"
  },
  {
    "id": "wk-branco",
    "category": "WIKOFF",
    "name": "Branco",
    "lot": "75941-26",
    "supplier": "Wikoff",
    "swatchHex": "#F8FAFC"
  },
  {
    "id": "wk-verniz",
    "category": "WIKOFF",
    "name": "Verniz",
    "lot": "75791-26",
    "supplier": "Wikoff",
    "swatchHex": "#CBD5E1"
  }
];
const DRYING_OPTIONS = ["1s","2s","3s","4s","5s","6s","7s","8s","9s","10s","11s","12s","13s","14s","15s","16s","17s","18s","19s","20s","21s","22s","23s","24s","25s","26s","27s","28s","29s","30s","31s","32s","33s","34s","35s","36s","37s","38s","39s","40s","41s","42s","43s","44s","45s","46s","47s","48s","49s","50s","51s","52s","53s","54s","55s","56s","57s","58s","59s","1 min","1 min 05s","1 min 10s","1 min 15s","1 min 20s","1 min 25s","1 min 30s","1 min 35s","1 min 40s","1 min 45s","1 min 50s","1 min 55s","2 min","2 min 05s","2 min 10s","2 min 15s","2 min 20s","2 min 25s","2 min 30s","2 min 35s","2 min 40s","2 min 45s","2 min 50s","2 min 55s","3 min","3 min 05s","3 min 10s","3 min 15s","3 min 20s","3 min 25s","3 min 30s","3 min 35s","3 min 40s","3 min 45s","3 min 50s","3 min 55s","4 min"];
const BOB_COLUMNS = [{"key":"novo","title":"NOVO - GMG/AMOSTRA","subtitle":"REPETIÇÃO - CARTELA","footerLabel":"Líder/Operador"},{"key":"bob1","title":"BOB 1","subtitle":"","footerLabel":"Operador"},{"key":"bob2","title":"BOB 2","subtitle":"","footerLabel":"Operador"},{"key":"bob3","title":"BOB 3","subtitle":"","footerLabel":"Operador"},{"key":"bob4","title":"BOB 4","subtitle":"","footerLabel":"Operador"},{"key":"bob5","title":"BOB 5","subtitle":"","footerLabel":"Operador"},{"key":"bob6","title":"BOB 6","subtitle":"","footerLabel":"Operador"},{"key":"bob7","title":"BOB 7","subtitle":"","footerLabel":"Operador"}];
const INSPECTION_ROWS = [
  { "key": "lado_tratamento", "num": "1", "item": "Lado Tratamento", "method": "Caneta", "frequency": "Todas as bobinas", "type": "pair", "pairOptions": ["INT","EXT"] },
  { "key": "lado_reserva", "num": "2", "item": "Conferir lado Reserva", "method": "Passar caneta largura total", "frequency": "Todas as bobinas", "type": "pair", "pairOptions": ["DIR","ESQ"] },
  { "key": "largura_filme", "num": "3", "item": "Largura do filme", "method": "Trena", "frequency": "Todas as bobinas", "type": "text", "dividerBefore": "VALOR ENCONTRADO" },
  { "key": "espessura", "num": "4", "item": "Espessura", "method": "Espessímetro", "frequency": "BOPP/PET", "type": "text" },
  { "key": "passo", "num": "4", "item": "Passo", "method": "Trena", "frequency": "Todas as bobinas", "type": "text" },
  { "key": "aferir_amostra", "num": "5", "item": "Aferir amostra conforme o print", "method": "Trena", "frequency": "Todas as bobinas", "type": "text" },
  { "key": "fotocelula", "num": "6", "item": "Fotocélula", "method": "Lado/Visual", "frequency": "Primeira bobina", "type": "pair", "pairOptions": ["OK","NOK"] },
  { "key": "codigo_barras", "num": "7", "item": "Código de barras", "method": "Leitor de barras", "frequency": "Todas as bobinas", "type": "pair", "pairOptions": ["OK","NOK"] },
  { "key": "riscos_vinco", "num": "8", "item": "Riscos / Vinco", "method": "Visual", "frequency": "Todas as bobinas", "type": "pair", "pairOptions": ["OK","NOK"] },
  { "key": "texto_pressao", "num": "9", "item": "Texto (pressão)", "method": "Visual", "frequency": "Todas as bobinas", "type": "pair", "pairOptions": ["OK","NOK"] },
  { "key": "encaixe_cores", "num": "10", "item": "Encaixe das cores", "method": "Visual", "frequency": "Todas as bobinas", "type": "pair", "pairOptions": ["OK","NOK"] },
  { "key": "teste_adesao", "num": "11", "item": "Teste de Adesão Imp. Externa", "method": "Fita 3M", "frequency": "Todas as bobinas", "type": "pair", "pairOptions": ["OK","NOK"] },
  { "key": "teste_atrito", "num": "12", "item": "Teste de Atrito", "method": "Dorso unha", "frequency": "Todas as bobinas", "type": "pair", "pairOptions": ["OK","NOK"] }
];
(function initIntro() {
  const overlay = document.getElementById('intro-overlay');
  if (!overlay) return;
  try { if (sessionStorage.getItem('acetech_intro_seen') === 'true') { overlay.style.display = 'none'; overlay.style.pointerEvents = 'none'; return; } } catch (_) {}
  const canvas = document.getElementById('intro-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let w = window.innerWidth, h = window.innerHeight;
  const resize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };
  resize(); window.addEventListener('resize', resize);
  const colors = ['rgba(0,180,230,0.6)', 'rgba(230,0,126,0.6)', 'rgba(255,214,0,0.6)', 'rgba(20,24,36,0.8)'];
  const blobs = Array.from({ length: 8 }, (_, i) => ({ x: w/2, y: h/2, r: Math.min(w,h)*0.2, c: colors[i%4], a: i*0.9 }));
  let t = 0;
  function loop() {
    if (overlay.style.display === 'none') return;
    t += 0.015; ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = 'rgba(4,4,7,0.22)'; ctx.fillRect(0,0,w,h); ctx.globalCompositeOperation = 'screen';
    blobs.forEach((b,i) => { const bx = w/2 + Math.cos(t*(i%2?1:-1)+b.a)*w*0.16; const by = h/2 + Math.sin(t*1.2+b.a)*h*0.14; const g = ctx.createRadialGradient(bx,by,10,bx,by,b.r); g.addColorStop(0,b.c); g.addColorStop(1,'rgba(0,0,0,0)'); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(bx,by,b.r,0,Math.PI*2); ctx.fill(); });
    requestAnimationFrame(loop);
  } loop();
})();
function enterApp() { try { sessionStorage.setItem('acetech_intro_seen','true'); } catch(_){} const o=document.getElementById('intro-overlay'); if(o){ o.style.display='none'; o.style.pointerEvents='none'; } }
document.addEventListener('contextmenu', (e) => { const tag=e.target&&e.target.tagName; if(!['INPUT','TEXTAREA','SELECT'].includes(tag)) e.preventDefault(); });
document.addEventListener('keydown', (e) => { const tag=e.target&&e.target.tagName; const editable=['INPUT','TEXTAREA','SELECT'].includes(tag); if(e.key==='F12' || ((e.ctrlKey||e.metaKey)&&e.shiftKey&&['I','J','C','K'].includes(e.key.toUpperCase())) || ((e.ctrlKey||e.metaKey)&&['u','s'].includes(e.key.toLowerCase())) || ((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='c'&&!editable)) e.preventDefault(); });
let activeStation = 1;
let selectedCategory = 'TODAS';
let lotEditMode = false;
let addInkMode = false;
let draftLots = {};
let lotOverrides = {};
let customInks = [];
try { lotOverrides = JSON.parse(localStorage.getItem('acetech_lot_overrides_v1') || '{}'); customInks = JSON.parse(localStorage.getItem('acetech_custom_inks_v1') || '[]'); } catch(_) { lotOverrides={}; customInks=[]; }
let pendingReportChanges = null;
let pendingNewInkObj = null;
let impressaoTipo = '';
let recursoUtilizado = '';
const bobHoras = {}; const bobDatas = {};
const inspectionValues = {};
const CATEGORY_FILTERS = [{key:'TODAS',label:'Todas'},{key:'COR ANJO LM',label:'Anjo LM'},{key:'COR ANJO GL',label:'Anjo GL'},{key:'CROMIAS ANJO LM',label:'Cromia LM'},{key:'CROMIAS ANJO GL',label:'Cromia GL'},{key:'WIKOFF',label:'Wikoff'},{key:'INX',label:'INX'}];
function getCatalog() { return [...BASE_CATALOG, ...customInks].map((item) => ({ ...item, lot: lotOverrides[item.id] !== undefined ? lotOverrides[item.id] : item.lot })); }
const stations = Array.from({length:8}, (_,i) => ({ n:i+1, cor:'', fornecedor:'', inks:[], delta:'', visc:'', sec:'', anilox:'', duplaFace:'' }));
document.getElementById('data').value = new Date().toISOString().slice(0,10);
function getPdfTitle() { const clean=(s)=>(s||'').trim().replace(/[\\/:*?"<>|]/g,'-').replace(/\s+/g,'_'); const dt=(document.getElementById('data').value||'').split('-').reverse().join('-'); const parts=[clean(document.getElementById('cliente').value),clean(document.getElementById('produto').value),dt].filter(Boolean); return parts.length?parts.join('_'):'AceTech_Embalagens_Planilha'; }
function renderGmailBox() {
  const box = document.getElementById('gmail-box'); if(!box) return;
  box.innerHTML =
    '<div style="font-weight:700;margin-bottom:4px;">Quem está alterando os lotes?</div>' +
    '<p style="margin:0 0 6px;font-size:10.5px;color:#475569;">Digite seu e-mail. Ao salvar, <b>1 e-mail só</b> vai para <b>'+REPORT_RECIPIENT+'</b> com todas as alterações.</p>' +
    '<input id="operator-email-input" value="'+operatorEmail+'" placeholder="ex: joao@acetech.com" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:4px;" oninput="operatorEmail=this.value; localStorage.setItem(\'acetech_operator_email\', this.value);" />' +
    '<div style="font-size:10px;color:#16a34a;margin-top:4px;">✅ Sem login do Google. Sem erro de GOOGLE_CLIENT_ID.</div>';
}
function requireGmailConnected() {
  if(!operatorEmail || !operatorEmail.includes('@')){ alert('Digite seu e-mail antes de alterar os lotes.'); renderGmailBox(); return false; }
  return true;
}
function connectGmail(){ renderGmailBox(); }
function disconnectGmail(){}
function encodeBase64Utf8(str){ const bytes=new TextEncoder().encode(str); let binary=''; for(let i=0;i<bytes.length;i++) binary+=String.fromCharCode(bytes[i]); return btoa(binary); }
function toggleImpressao(tipo){ impressaoTipo=impressaoTipo===tipo?'':tipo; document.getElementById('btn-imp-int').textContent=(impressaoTipo==='INTERNA'?'[X] ':'[ ] ')+'Interna'; document.getElementById('btn-imp-ext').textContent=(impressaoTipo==='EXTERNA'?'[X] ':'[ ] ')+'Externa'; saveState(); }
function toggleRecurso(val){ recursoUtilizado=recursoUtilizado===val?'':val; document.getElementById('btn-rec-sim').textContent=(recursoUtilizado==='SIM'?'[X] ':'[ ] ')+'SIM'; document.getElementById('btn-rec-nao').textContent=(recursoUtilizado==='NAO'?'[X] ':'[ ] ')+'NÃO'; saveState(); }
function toggleLotEditMode() {
  if (!lotEditMode) {
    if (!requireGmailConnected()) return;
    draftLots = {};
    getCatalog().forEach((item) => { draftLots[item.id] = item.lot; });
    addInkMode = false;
    document.getElementById('add-ink-bar').style.display = 'none';
    lotEditMode = true;
  } else {
    saveAllLotEdits();
    return;
  }
  updateLotEditUI();
  renderCatalog();
}
function cancelLotEditMode() { lotEditMode = false; draftLots = {}; updateLotEditUI(); renderCatalog(); }
function saveAllLotEdits() {
  if (!requireGmailConnected()) return;
  const catalog = getCatalog();
  const changes = [];
  catalog.forEach((item) => {
    if (draftLots[item.id] !== undefined && draftLots[item.id].trim() !== item.lot) {
      changes.push({ id: item.id, name: item.name, category: item.category, supplier: item.supplier, oldLot: item.lot, newLot: draftLots[item.id].trim(), isNew: false });
    }
  });
  if (changes.length === 0) { cancelLotEditMode(); return; }
  pendingNewInkObj = null;
  openLotConfirmModal(changes);
}
function toggleAddInkForm() {
  if (!addInkMode && !requireGmailConnected()) return;
  addInkMode = !addInkMode;
  const bar = document.getElementById('add-ink-bar');
  if (!addInkMode) { bar.style.display = 'none'; return; }
  lotEditMode = false; updateLotEditUI();
  bar.style.display = 'block';
  bar.innerHTML =
    '<div><b>Adicionar Nova Tinta e Lote</b></div>' +
    '<div style="display:grid;gap:5px;margin-top:6px;">' +
    '<select id="new-ink-cat"><option value="COR ANJO LM">COR ANJO LM</option><option value="COR ANJO GL">COR ANJO GL</option><option value="CROMIAS ANJO LM">CROMIAS ANJO LM</option><option value="CROMIAS ANJO GL">CROMIAS ANJO GL</option><option value="WIKOFF">WIKOFF</option></select>' +
    '<input id="new-ink-name" placeholder="Nome da Tinta (ex: AZUL ROYAL)" />' +
    '<input id="new-ink-sup" placeholder="Fornecedor (ex: Anjo LM)" />' +
    '<input id="new-ink-lot" placeholder="Número do Lote" />' +
    '<div style="display:flex;gap:6px;"><button type="button" class="btn btn-outline" style="flex:1;" onclick="toggleAddInkForm()">Cancelar</button><button type="button" class="btn btn-blue" style="flex:1;" onclick="saveNewInk()">Adicionar e Enviar</button></div></div>';
}
function saveNewInk() {
  if (!requireGmailConnected()) return;
  const category = document.getElementById('new-ink-cat').value;
  const name = (document.getElementById('new-ink-name').value || '').trim();
  const supplier = (document.getElementById('new-ink-sup').value || '').trim();
  const lot = (document.getElementById('new-ink-lot').value || '').trim();
  if (!name || !supplier || !lot) return;
  const newItem = { id: 'custom-' + Date.now(), category, name, lot, supplier, swatchHex: '#64748B' };
  pendingNewInkObj = newItem;
  openLotConfirmModal([{ id: newItem.id, name, category, supplier, oldLot: '', newLot: lot, isNew: true }]);
}
function openLotConfirmModal(changes) {
  pendingReportChanges = changes;
  const nowStr = new Date().toLocaleString('pt-BR');
  const details = document.getElementById('lot-confirm-details');
  details.innerHTML =
    '<div style="background:#f8fafc;border:1px solid #cbd5e1;padding:8px;border-radius:4px;margin-bottom:8px;font-size:11px;">' +
    '<div><b>De (Operador):</b> ' + operatorEmail + '</div>' +
    '<div><b>Para:</b> ' + REPORT_RECIPIENT + '</div>' +
    '<div><b>Assunto:</b> ' + REPORT_SUBJECT + '</div>' +
    '<div><b>Data / Hora:</b> ' + nowStr + '</div>' +
    '<div><b>Total de alterações:</b> ' + changes.length + ' — será enviado <b>1 e-mail só</b></div>' +
    '</div>' +
    '<div style="max-height:200px;overflow-y:auto;border:1px solid #cbd5e1;border-radius:4px;padding:6px;font-size:11px;">' +
    changes.map((c) => c.isNew
      ? '<div style="padding:4px 0;border-bottom:1px solid #f1f5f9;"><b>[NOVA TINTA]</b> ' + c.name + ' (' + c.category + ' · ' + c.supplier + ') → Lote: <b>' + c.newLot + '</b></div>'
      : '<div style="padding:4px 0;border-bottom:1px solid #f1f5f9;"><b>[ALTERAÇÃO]</b> ' + c.name + ' (' + c.category + ' · ' + c.supplier + '): ' + c.oldLot + ' → <b>' + c.newLot + '</b></div>'
    ).join('') +
    '</div>' +
    '<div id="lot-confirm-error" style="display:none;margin-top:8px;padding:6px;background:#fef2f2;border:1px solid #fca5a5;color:#b91c1c;border-radius:4px;font-size:11px;"></div>';
  document.getElementById('lot-confirm-modal').style.display = 'flex';
}
function closeLotConfirmModal() { document.getElementById('lot-confirm-modal').style.display = 'none'; pendingReportChanges = null; pendingNewInkObj = null; }
async function confirmAndSendGmail() {
  if (!pendingReportChanges) return;
  const btn = document.getElementById('confirm-send-gmail-btn');
  const errEl = document.getElementById('lot-confirm-error');
  btn.disabled = true; btn.textContent = 'Salvando e enviando...';
  if (errEl) errEl.style.display = 'none';
  const nowStr = new Date().toLocaleString('pt-BR');
  try {
    if (pendingNewInkObj) {
      customInks.push(pendingNewInkObj);
      localStorage.setItem('acetech_custom_inks_v1', JSON.stringify(customInks));
      addInkMode = false; document.getElementById('add-ink-bar').style.display = 'none';
    } else {
      pendingReportChanges.forEach((c) => { lotOverrides[c.id] = c.newLot; });
      localStorage.setItem('acetech_lot_overrides_v1', JSON.stringify(lotOverrides));
      stations.forEach((st) => st.inks.forEach((ink) => { if (lotOverrides[ink.id] !== undefined) ink.lot = lotOverrides[ink.id]; }));
      lotEditMode = false; draftLots = {}; updateLotEditUI();
    }
    if (APPS_SCRIPT_URL && APPS_SCRIPT_URL.startsWith('http')) {
      await fetch(APPS_SCRIPT_URL, {
        method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ to: REPORT_RECIPIENT, subject: REPORT_SUBJECT, operator: operatorEmail, date: nowStr, changes: pendingReportChanges })
      });
    }
    const banner = document.getElementById('report-success-banner');
    if (banner) {
      banner.style.display = 'block';
      banner.innerHTML = '<div><b>✅ Salvo! Relatório enviado para ' + REPORT_RECIPIENT + '!</b> (' + nowStr + ' - ' + pendingReportChanges.length + ' alterações em 1 e-mail)</div>' +
        '<button type="button" class="btn btn-blue" style="width:100%;margin-top:6px;" onclick="openCodeModal()">Copiar Códigos Atualizados (HTML / Script / Style)</button>';
    }
    closeLotConfirmModal(); renderAll();
  } catch (err) {
    if (errEl) { errEl.textContent = 'Salvo no computador, mas o e-mail falhou. Verifique o link do Apps Script.'; errEl.style.display = 'block'; }
  } finally { btn.disabled = false; btn.textContent = 'Confirmar e Enviar para devhenrique.js@gmail.com'; }
}
function updateLotEditUI() {
  const btn = document.getElementById('edit-lots-btn');
  const bar = document.getElementById('lot-bulk-bar');
  btn.textContent = lotEditMode ? 'Salvar Lotes' : 'Alterar Lotes';
  btn.classList.toggle('btn-blue', lotEditMode); btn.classList.toggle('btn-outline', !lotEditMode);
  if (lotEditMode) {
    bar.style.display = 'block';
    bar.innerHTML = '<div><b>Edição em lote</b> — Altere os números que precisar e clique em Salvar Lotes (1 vez só).</div>' +
      '<div style="display:flex;gap:6px;margin-top:6px;"><button type="button" class="btn btn-outline" style="flex:1;" onclick="cancelLotEditMode()">Cancelar</button><button type="button" class="btn btn-blue" style="flex:1;" onclick="saveAllLotEdits()">Salvar Lotes</button></div>';
  } else { bar.style.display = 'none'; }
}
let currentCodeTab = 'html';
async function buildFullStandaloneScriptSource() {
  const updatedCatalogText = JSON.stringify(getCatalog(), null, 2);
  try { const res = await fetch('script.js'); if (res.ok) { const text = await res.text(); return text.replace(/const BASE_CATALOG = \[[\s\S]*?\];/, 'const BASE_CATALOG = ' + updatedCatalogText + ';'); } } catch (_) {}
  return 'const BASE_CATALOG = ' + updatedCatalogText + ';';
}
function openCodeModal() { document.getElementById('code-modal').style.display = 'flex'; switchCodeTab(currentCodeTab); }
function closeCodeModal() { document.getElementById('code-modal').style.display = 'none'; }
async function switchCodeTab(tab) {
  currentCodeTab = tab;
  ['html','js','css'].forEach((t) => { const el = document.getElementById('tab-' + t); if (el) { el.classList.toggle('btn-blue', t === tab); el.classList.toggle('btn-outline', t !== tab); } });
  const ta = document.getElementById('code-modal-textarea');
  if (tab === 'html') {
    try { const res = await fetch('index-source.html'); if (res.ok) { ta.value = await res.text(); return; } } catch (_) {}
    try { const res = await fetch('index.html'); if (res.ok) { ta.value = (await res.text()).replace(/<script type="module" src="\/@vite\/client"><\/script>\s*/g, ''); return; } } catch (_) {}
    ta.value = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
  }
  if (tab === 'js') { ta.value = 'Carregando script.js atualizado...'; ta.value = await buildFullStandaloneScriptSource(); }
  if (tab === 'css') { try { const res = await fetch('style.css'); if (res.ok) { ta.value = await res.text(); return; } } catch (_) {} ta.value = Array.from(document.styleSheets).map((s) => { try { return Array.from(s.cssRules || []).map((r) => r.cssText).join('\n'); } catch (_) { return ''; } }).filter(Boolean).join('\n'); }
}
function copyCurrentCode() {
  const ta = document.getElementById('code-modal-textarea');
  navigator.clipboard.writeText(ta.value || '');
  const btn = document.getElementById('copy-code-btn');
  if (btn) {
    btn.textContent = '✅ Copiado!';
    setTimeout(() => { btn.textContent = 'Copiar Código'; }, 2000);
  }
}
function syncAll() {
  const maq = document.getElementById('maquina').value;
  const op = document.getElementById('op').value || '________';
  const turno = document.getElementById('turno').value;
  const data = document.getElementById('data').value || '';
  const dataBr = data ? data.split('-').reverse().join('/') : '__/__/____';
  document.getElementById('head-summary').textContent = maq + ' · OP ' + op + ' · ' + turno + ' · ' + dataBr;
  document.getElementById('v-op').textContent = op;
  document.getElementById('v-cliente').textContent = document.getElementById('cliente').value;
  document.getElementById('v-produto').textContent = document.getElementById('produto').value;
  document.getElementById('v-maq-gf').textContent = (maq === 'Comexi 01 Grandes Formatos' ? '[X] ' : '[ ] ') + 'COMEXI GRANDES FORMATOS';
  document.getElementById('v-maq-02').textContent = (maq === 'Comexi 02 Imp' ? '[X] ' : '[ ] ') + 'COMEXI 02 IMP';
  document.title = PAGE_TITLE;
  renderVersoRows();
  saveState();
}
function setActive(n, e) {
  if (e && e.target && e.target.closest && e.target.closest('input, select, textarea, button')) return;
  activeStation = n;
  document.querySelectorAll('#station-buttons .st-btn').forEach((btn, idx) => { btn.classList.toggle('active', idx + 1 === activeStation); });
  document.querySelectorAll('#main-rows tr').forEach((tr, idx) => { tr.classList.toggle('active-row', idx + 1 === activeStation); });
}
function pickInk(id) {
  const ink = getCatalog().find((x) => x.id === id); if (!ink) return;
  const st = stations[activeStation - 1];
  st.inks.push({ ...ink });
  if (!st.cor.trim()) st.cor = ink.name;
  st.fornecedor = [...new Set(st.inks.map((x) => x.supplier))].join(' / ');
  renderAll();
}
function removeInk(sIdx, iIdx, e) { if (e) e.stopPropagation(); const st = stations[sIdx]; st.inks.splice(iIdx, 1); st.fornecedor = [...new Set(st.inks.map((x) => x.supplier))].join(' / '); renderAll(); }
function clearStation(sIdx, e) { if (e) e.stopPropagation(); stations[sIdx] = { n: sIdx + 1, cor: '', fornecedor: '', inks: [], delta: '', visc: '', sec: '', anilox: '', duplaFace: '' }; renderAll(); }
function applyCmyk(preset) {
  const map = preset === 'WIKOFF' ? { 1: ['Amarelo', 'AM CROMIA'], 3: ['Cyan', 'CYAN'], 5: ['Magenta', 'MG'], 7: ['Preto', 'PT'] } : { 1: ['Amarelo', 'AM'], 3: ['Cyan', 'CYAN'], 5: ['Magenta', 'MAG'], 7: ['Preto', 'PRETO'] };
  const catalog = getCatalog();
  Object.entries(map).forEach(([num, [label, name]]) => {
    const found = catalog.find((x) => x.category === preset && x.name.toUpperCase() === name);
    if (found) { const st = stations[Number(num) - 1]; st.cor = label; st.fornecedor = found.supplier; st.inks = [{ ...found }]; }
  });
  renderAll();
}
function toggleInspPair(cellKey, opt) { inspectionValues[cellKey] = inspectionValues[cellKey] === opt ? '' : opt; renderVersoRows(); saveState(); }
function formatHoraMasked(prev, raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  if (!digits) return '';
  const isDeleting = raw.length < prev.length;
  if (digits.length <= 2) return isDeleting ? digits : (digits.length === 2 ? digits + ':' : digits);
  return digits.slice(0, 2) + ':' + digits.slice(2, 4);
}
function formatDataMasked(prev, raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 8);
  if (!digits) return '';
  const isDeleting = raw.length < prev.length;
  if (digits.length <= 2) return isDeleting ? digits : (digits.length === 2 ? digits + '/' : digits);
  if (digits.length <= 4) return isDeleting ? digits.slice(0, 2) + '/' + digits.slice(2, 4) : (digits.length === 4 ? digits.slice(0, 2) + '/' + digits.slice(2, 4) + '/' : digits.slice(0, 2) + '/' + digits.slice(2, 4));
  return digits.slice(0, 2) + '/' + digits.slice(2, 4) + '/' + digits.slice(4, 8);
}
function handleBobHoraInput(colKey, inputEl) {
  const formatted = formatHoraMasked(bobHoras[colKey] || '', inputEl.value);
  bobHoras[colKey] = formatted; if (inputEl.value !== formatted) inputEl.value = formatted; saveState();
}
function handleBobDataInput(colKey, inputEl) {
  const formatted = formatDataMasked(bobDatas[colKey] || '', inputEl.value);
  bobDatas[colKey] = formatted; if (inputEl.value !== formatted) inputEl.value = formatted; saveState();
}
function renderVersoRows() {
  document.getElementById('verso-process-rows').innerHTML = stations.map((s, idx) =>
    '<tr><td style="text-align:center;font-weight:700;">' + s.n + '</td><td>' + (s.cor || s.inks.map((i) => i.name).join(' / ')) + '</td><td><input value="' + s.anilox + '" oninput="stations[' + idx + '].anilox=this.value;saveState()" /></td><td><input value="' + s.duplaFace + '" oninput="stations[' + idx + '].duplaFace=this.value;saveState()" /></td><td style="text-align:center;">' + s.delta + '</td><td style="text-align:center;">' + s.visc + '</td><td style="text-align:center;">' + s.sec + '</td></tr>'
  ).join('');

  // Tabela 1: INSPEÇÃO (apenas cabeçalho + itens 1 ao 12, sem APROVAÇÃO)
  document.getElementById('verso-inspection-head').innerHTML =
    '<tr><th colspan="2" rowspan="4" style="width:18%;text-align:center;">ITENS DE CONTROLE</th><th colspan="2" style="width:14%;text-align:center;">BOBINAS</th><th colspan="8" style="width:68%;text-align:center;">RESULTADO DA INSPEÇÃO DA IMPRESSÃO</th></tr>' +
    '<tr><th colspan="2" class="hora-data-label">HORA</th>' + BOB_COLUMNS.map((c) => '<th class="hora-data-cell" style="width:8.5%;"><input inputmode="numeric" maxlength="5" class="hora-data-input" placeholder="Hora" value="' + (bobHoras[c.key] || '') + '" oninput="handleBobHoraInput(\'' + c.key + '\',this)" /></th>').join('') + '</tr>' +
    '<tr><th colspan="2" class="hora-data-label">DATA</th>' + BOB_COLUMNS.map((c) => '<th class="hora-data-cell" style="width:8.5%;"><input inputmode="numeric" maxlength="10" class="hora-data-input" placeholder="Data" value="' + (bobDatas[c.key] || '') + '" oninput="handleBobDataInput(\'' + c.key + '\',this)" /></th>').join('') + '</tr>' +
    '<tr><th style="width:7%;text-align:center;">MÉTODO</th><th style="width:7%;text-align:center;">FREQ</th>' + BOB_COLUMNS.map((c) => '<th style="width:8.5%;text-align:center;vertical-align:middle;padding:2px;overflow-wrap:anywhere;"><div style="font-size:' + (c.key === 'novo' ? '6.6px' : '7.5px') + ';line-height:1.15;">' + c.title + '</div>' + (c.subtitle ? '<div style="font-size:6.1px;font-weight:600;line-height:1.1;">' + c.subtitle + '</div>' : '') + '</th>').join('') + '</tr>';

  let html = '';
  INSPECTION_ROWS.forEach((row) => {
    if (row.dividerBefore) { html += '<tr><td colspan="4" class="subband-th">' + row.dividerBefore + '</td>' + BOB_COLUMNS.map(() => '<td class="subband-mm">MM</td>').join('') + '</tr>'; }
    html += '<tr><td style="width:2.5%;text-align:center;font-weight:700;">' + row.num + '</td><td style="width:15.5%;font-weight:600;">' + row.item + '</td><td style="width:7%;text-align:center;">' + row.method + '</td><td style="width:7%;text-align:center;">' + row.frequency + '</td>';
    BOB_COLUMNS.forEach((col) => {
      const ck = row.key + '__' + col.key; const val = inspectionValues[ck] || '';
      if (row.type === 'pair' && row.pairOptions) {
        const [a, b] = row.pairOptions;
        const clsA = val === a ? (a === 'OK' ? 'bob-btn sel-ok' : 'bob-btn sel-blue') : 'bob-btn';
        const clsB = val === b ? (b === 'NOK' ? 'bob-btn sel-nok' : 'bob-btn sel-blue') : 'bob-btn';
        const pCls = val === 'OK' ? 'print-filled-val print-filled-ok' : (val === 'NOK' ? 'print-filled-val print-filled-nok' : 'print-filled-val print-filled-blue');
        html += '<td class="insp-cell"><div class="bob-btn-group no-print"><button type="button" class="' + clsA + '" onclick="toggleInspPair(\'' + ck + '\',\'' + a + '\')">' + a + '</button><button type="button" class="' + clsB + '" onclick="toggleInspPair(\'' + ck + '\',\'' + b + '\')">' + b + '</button></div><div class="print-only">' + (val ? '<span class="' + pCls + '">' + val + '</span>' : '<div class="print-pair-empty"><span class="print-pair-opt"><span class="print-checkbox"></span>' + a + '</span><span class="print-pair-opt"><span class="print-checkbox"></span>' + b + '</span></div>') + '</div></td>';
      } else { html += '<td class="insp-cell"><input class="bob-free-input no-print" value="' + val + '" oninput="inspectionValues[\'' + ck + '\']=this.value;saveState()" /><div class="print-only">' + (val.trim() ? '<span class="print-free-filled">' + val.trim() + '</span>' : '<div class="print-free-empty"></div>') + '</div></td>'; }
    });
    html += '</tr>';
  });
  document.getElementById('verso-inspection-rows').innerHTML = html;

  // Tabela 2: APROVAÇÃO (tabela separada, sem HORA/DATA e sem repetir ITENS DE CONTROLE)
  const aprovEl = document.getElementById('verso-aprovacao-rows');
  if (aprovEl) {
    let aprovHtml = '';
    aprovHtml += '<tr><td class="aprovacao-role-cell" style="width:32%;text-align:left;padding-left:6px;">LÍDER / OPERADOR</td>' + BOB_COLUMNS.map((c) => '<td class="aprovacao-role-cell" style="width:8.5%;">' + c.footerLabel + '</td>').join('') + '</tr>';
    aprovHtml += '<tr class="aprovacao-sign-row"><td style="width:32%;font-weight:700;padding-left:6px;">ASSINATURA RESPONSÁVEL PELA LIBERAÇÃO BOBINAS</td>' + BOB_COLUMNS.map(() => '<td class="aprovacao-sign-cell" style="width:8.5%;"></td>').join('') + '</tr>';
    aprovEl.innerHTML = aprovHtml;
  }
}
function renderAll() {
  renderGmailBox();
  document.getElementById('station-buttons').innerHTML = stations.map((s) => '<button type="button" class="st-btn ' + (s.n === activeStation ? 'active' : '') + '" onclick="setActive(' + s.n + ')">0' + s.n + '</button>').join('');
  document.getElementById('main-rows').innerHTML = stations.map((s, idx) => {
    const chips = s.inks.map((ink, iIdx) => '<span class="chip"><b>' + ink.name + '</b> (' + ink.lot + ') <button type="button" class="chip-remove no-print" onclick="removeInk(' + idx + ',' + iIdx + ',event)">×</button></span>').join(' ');
    const opts = '<option value="">Selecionar</option>' + DRYING_OPTIONS.map((o) => '<option value="' + o + '"' + (o === s.sec ? ' selected' : '') + '>' + o + '</option>').join('');
    return '<tr class="' + (s.n === activeStation ? 'active-row' : '') + '" onclick="setActive(' + s.n + ',event)"><td style="text-align:center;font-weight:700;">0' + s.n + '</td><td><input value="' + s.cor + '" oninput="stations[' + idx + '].cor=this.value;syncAll()" /></td><td><input value="' + s.fornecedor + '" oninput="stations[' + idx + '].fornecedor=this.value;saveState()" /></td><td>' + chips + '</td><td><input style="text-align:center;" value="' + s.delta + '" oninput="stations[' + idx + '].delta=this.value;syncAll()" /></td><td><input style="text-align:center;" value="' + s.visc + '" oninput="stations[' + idx + '].visc=this.value;syncAll()" /></td><td><select class="no-print" onchange="stations[' + idx + '].sec=this.value;syncAll()">' + opts + '</select><div class="sec-print">' + s.sec + '</div></td><td class="no-print" style="text-align:center;"><button type="button" onclick="clearStation(' + idx + ',event)">×</button></td></tr>';
  }).join('');
  renderCatalog(); syncAll();
}
function setCategoryFilter(catKey) { selectedCategory = catKey; renderCatalog(); }
function renderCatalog() {
  const q = (document.getElementById('ink-search').value || '').trim().toLowerCase();
  const catEl = document.getElementById('cat-filters');
  if (catEl) { catEl.innerHTML = CATEGORY_FILTERS.map((c) => '<button type="button" class="cat-filter-btn ' + (selectedCategory === c.key ? 'active' : '') + '" onclick="setCategoryFilter(\'' + c.key + '\')">' + c.label + '</button>').join(''); }
  const list = getCatalog().filter((i) => {
    if (selectedCategory === 'INX') { if (i.supplier.toUpperCase() !== 'INX') return false; }
    else if (selectedCategory !== 'TODAS') { if (i.category !== selectedCategory) return false; }
    if (!q) return true;
    const lotVal = (lotEditMode && draftLots[i.id] !== undefined ? draftLots[i.id] : i.lot).toLowerCase();
    return i.name.toLowerCase().includes(q) || lotVal.includes(q) || i.supplier.toLowerCase().includes(q) || i.category.toLowerCase().includes(q);
  });
  const countEl = document.getElementById('cat-count'); if (countEl) { countEl.textContent = list.length + (list.length === 1 ? ' tinta encontrada' : ' tintas encontradas'); }
  document.getElementById('ink-catalog').innerHTML = list.map((i) => {
    if (lotEditMode) { const val = draftLots[i.id] !== undefined ? draftLots[i.id] : i.lot; return '<div class="ink-edit-card"><div><b>' + i.name + '</b> · ' + i.supplier + '</div><input value="' + val + '" oninput="draftLots[\'' + i.id + '\']=this.value" /></div>'; }
    return '<button type="button" class="ink-btn" onclick="pickInk(\'' + i.id + '\')"><div><b>' + i.name + '</b></div><div style="font-family:monospace;color:#475569;">' + i.lot + ' · ' + i.supplier + '</div></button>';
  }).join('');
}
function saveState() { try { localStorage.setItem('acetech_standalone_v1', JSON.stringify({ cliente: document.getElementById('cliente').value, data: document.getElementById('data').value, produto: document.getElementById('produto').value, op: document.getElementById('op').value, turno: document.getElementById('turno').value, maquina: document.getElementById('maquina').value, stations, lotOverrides, customInks, bobHoras, bobDatas, inspectionValues })); } catch (_) {} }
function exportBackupJson() { saveState(); const blob = new Blob([localStorage.getItem('acetech_standalone_v1') || '{}'], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'Backup_' + getPdfTitle() + '.json'; a.click(); }
function toggleDarkMode() { document.body.classList.toggle('dark'); document.getElementById('theme-btn').textContent = document.body.classList.contains('dark') ? 'Modo Claro' : 'Modo Noturno'; }
function clearAllSheet() {
  stations.forEach((s, i) => Object.assign(s, { n: i + 1, cor: '', fornecedor: '', inks: [], delta: '', visc: '', sec: '', anilox: '', duplaFace: '' }));
  ['cliente', 'produto', 'op', 'acerto-min', 'acerto-cores', 'ajuste-min', 'ajuste-cores', 'colorista', 'obs', 'v-veloc', 'v-estufa', 'v-tambor'].forEach((id) => { const el = document.getElementById(id); if (el) el.value = ''; });
  impressaoTipo = '';
  recursoUtilizado = '';
  const impInt = document.getElementById('btn-imp-int'); if (impInt) impInt.textContent = '[ ] Interna';
  const impExt = document.getElementById('btn-imp-ext'); if (impExt) impExt.textContent = '[ ] Externa';
  const recSim = document.getElementById('btn-rec-sim'); if (recSim) recSim.textContent = '[ ] SIM';
  const recNao = document.getElementById('btn-rec-nao'); if (recNao) recNao.textContent = '[ ] NÃO';
  Object.keys(bobHoras).forEach((k) => delete bobHoras[k]);
  Object.keys(bobDatas).forEach((k) => delete bobDatas[k]);
  Object.keys(inspectionValues).forEach((k) => delete inspectionValues[k]);
  renderAll();
}
function printSheet(mode) { document.title = getPdfTitle(); const body = document.body; body.classList.remove('print-only-front', 'print-only-back'); if (mode === 'front') body.classList.add('print-only-front'); if (mode === 'back') body.classList.add('print-only-back'); const cleanup = () => { body.classList.remove('print-only-front', 'print-only-back'); document.title = PAGE_TITLE; }; window.addEventListener('afterprint', cleanup, { once: true }); window.print(); window.setTimeout(cleanup, 10000); }
function savePdfSheet() { printSheet('all'); }
renderAll();
