/**
 * ============================================
 * HEARTWARMING — CARDS E FERRAMENTAS
 * scriptcards.js
 * ============================================
 * Este arquivo centraliza todas as funcionalidades
 * dos painéis de detalhes dos personagens:
 *   1. Busca de Lojas (assets/store-search.js)
 *   2. Gerador de Comunicado (E-mail de entrega)
 *   3. Etiqueta Manual (Entrega Turbo / D+1)
 *   4. Sistema XLSX (Financeiro)
 *   5. Sistema de Etiquetas (Notas Fiscais / Colantes)
 * ============================================ */


// Busca de lojas is implemented in assets/store-search.js.

const WORKFLOW_DATA = [
{"category":"Integração/Início","items":["DATA DA VENDA","PRE ORDER","INTEGRADO NO OMS","VALIDAÇÃO DO PEDIDO","ENRIQUECIMENTO ITEM CONTROLADO","CÁLCULO DO PRAZO DE ENTREGA","ENRIQUECIMENTO PEDIDO EXPRESSO","IDENTIFICA CONTROLADOS","ERRO NA VALIDAÇÃO DE PEDIDOS CADASTRADOS"]},
{"category":"Pagamento","items":["AGUARDANDO CONFIRMAÇÃO DO PAGAMENTO","PAGAMENTO CONFIRMADO","PRONTO PARA PAGAMENTO","AGUARDANDO VALIDAÇÃO DE RECEITA MÉDICA","RECEITA MÉDICA VALIDADA COM SUCESSO","VERIFICA NECESSIDADE DE APROVAÇÃO DA RECEITA","VERIFICA NECESSIDADE DE CAPTURA","AGUARDANDO CAPTURA DO PAGAMENTO","CAPTURA CONFIRMADA PELO GATEWAY","CAPTURA NEGADA PELO GATEWAY","AGUARDANDO RETORNO DA CAPTURA DO PAGAMENTO","RECEITA MÉDICA REJEITADA"]},
{"category":"Análise de Crédito","items":["AGUARDANDO ANÁLISE DE CRÉDITO","AGUARDANDO RETORNO DA ANÁLISE DE CRÉDITO","APROVADO PELA ANÁLISE DE CRÉDITO","PRONTO PARA ANÁLISE","ERRO AO ENVIAR PARA ANÁLISE DE RISCO","REPROVADO PELA ANÁLISE DE CRÉDITO"]},
{"category":"Separação","items":["PRONTO PARA SEPARAÇÃO DE MERCADORIAS","VERIFICA NECESSIDADE DE ALOCAR TRANSPORTADORA","AGUARDANDO ALOCAÇÃO DE TRANSPORTADORA","AGUARDANDO RETORNO DA ALOCAÇÃO DA TRANSPORTADORA","SOLICITA SEPARAÇÃO DE MERCADORIAS","AGUARDANDO SEPARAÇÃO DE MERCADORIAS","PEDIDO SEPARADO","AGUARDANDO ESTOQUE","AGUARDANDO RETORNO DA SEPARAÇÃO DE MERCADORIAS","BACKORDER GERADO","PEDIDO FATURADO PARCIALMENTE","ERRO NA SEPARAÇÃO","PEDIDO CONGELADO","PEDIDO DESCONGELADO"]},
{"category":"Faturamento","items":["PRONTO PARA FATURAR","AGUARDANDO FATURAMENTO","AGUARDANDO RETORNO DA EMISSÃO DA NOTA FISCAL","NOTA EMITIDA","SOLICITAÇÃO DE LIBERAÇÃO DE ESTOQUE","ENVIO PBM","NOTIFICAÇÃO NF CONTROLADOS","ERRO NA EMISSÃO DA NOTA FISCAL","NOTA EMITIDA. PRONTO PARA IMPRESSÃO","AGUARDANDO RETORNO DA IMPRESSÃO DE ETIQUETAS","ERRO NA IMPRESSÃO DE ETIQUETAS","ERRO NA INUTILIZAÇÃO DA NOTA","ERRO NO FATURAMENTO","FATURADO","PRONTO FATURAMENTO","PEDIDO SEPARADO. AGUARDANDO FATURAMENTO NO TC","AGUARDANDO COLETA DE RECEITA MÉDICA","ERRO AO SOLICITAR COLETA DE RECEITA MÉDICA","AGUARDANDO CHEGADA DE RECEITA MÉDICA","RECEITA MÉDICA RECEBIDA","AGUARDANDO APROVAÇÃO DE RECEITA MÉDICA","RECEITA MEDICA APROVADA COM SUCESSO","RECEITA MÉDICA REPROVADA","AGUARDANDO NOTA DE DEVOLUÇÃO"]},
{"category":"Entregue","items":["ENTREGUE","DESPACHADO","EM PROCESSO DE ENTREGA","ENTREGUE BSL","ENTREGUE COM SUCESSO","ENTREGUE CORREIOS","ENTREGUE DIRECT","ENTREGUE GSL","ENTREGUE SERVCOM","ENTREGUE TOTAL EXPRESS","PROBLEMA ENTREGA","DEVOLUÇÃO","PEDIDO DEVOLVIDO"]},
{"category":"Cancelamento","items":["CANCELADO","AGUARDANDO CANCELAMENTO","AGUARDANDO CANCELAMENTO DA PRE-AUTORIZAÇÃO","PRONTO PARA CANCELAMENTO EXTERNO","AGUARDANDO RETORNO DO CANCELAMENTO","CANCELAMENTO NEGADO","AGUARDANDO CANCELAMENTO DE NOTA FISCAL","AGUARDANDO RETORNO DO CANCELAMENTO DA NOTA FISCAL","AGUARDANDO CANCELAMENTO DO PEDIDO","ERRO NO CANCELAMENTO","CANCELADO CLIENTE","CANCELADO RAIA"]}
];

function esc(s) { const div = document.createElement('div'); div.textContent = s; return div.innerHTML; }
function showNotification(message) { const n = document.createElement('div'); n.textContent = message; n.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:var(--green-800);color:#fff;padding:12px 24px;border-radius:12px;font-size:13px;font-weight:500;z-index:4000;box-shadow:0 8px 24px rgba(0,0,0,0.15);white-space:nowrap;'; document.body.appendChild(n); setTimeout(() => { n.style.opacity='0'; n.style.transition='opacity 0.3s'; setTimeout(()=>n.remove(),300); }, 2500); }
function copyToClipboard(text) { navigator.clipboard.writeText(text).then(() => { showNotification('Copiado: ' + text.substring(0,40) + (text.length>40?'...':'')); }).catch(() => { const ta = document.createElement('textarea'); ta.value=text; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta); showNotification('Copiado!'); }); }


// ============================================
// 3. ETIQUETA MANUAL (Entrega Turbo / D+1)
// ============================================

function gerarEtiqueta() {
  const numeroPedido = document.getElementById('numeroPedido')?.value || '';
  const codigoDestino = document.getElementById('codigoDestino')?.value || '';
  const tipoSolicitacao = document.getElementById('tipoSolicitacao')?.value || '';
  const endereco = document.getElementById('endereco')?.value || '';
  const nf = document.getElementById('nf')?.value || '';
  const quantidade = document.getElementById('quantidade')?.value || '';
  const codigoRastreio = document.getElementById('codigoRastreio')?.value || '';
  const cliente = document.getElementById('cliente')?.value || '';
  const motorista = document.getElementById('motorista')?.value || '';
  const unidadeNegocio = document.getElementById('unidadeNegocio')?.value || '';
  const observacao = document.getElementById('observacao')?.value || '';

  if (!numeroPedido || !endereco || !cliente) {
    alert('Por favor, preencha o numero do pedido, endereco e nome do cliente.');
    return;
  }

  const agora = new Date();
  const data = agora.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const hora = agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  // Template de etiqueta HTML
  const safe = value => esc(String(value ?? ''));
  const etiquetaHTML = `
    <div class="etiqueta">
      <div class="etiqueta-header">Protocolo de Despacho</div>
      <div class="ficha-header">FICHA DE DESPACHO</div>
      <div class="info-row">
        <div class="info-cell"><strong>Data:</strong> ${data}</div>
        <div class="info-cell"><strong>Hora:</strong> ${hora}</div>
      </div>
      <div class="pedido-info">
        <div class="pedido-cell pedido-numero"><strong>Pedido:</strong> ${safe(numeroPedido)}</div>
        <div class="pedido-cell"><strong>Codigo Destino:</strong> ${safe(codigoDestino)}</div>
        <div class="pedido-cell"><strong>Tipo:</strong> ${safe(tipoSolicitacao)}</div>
        <div class="pedido-cell"><strong>NF:</strong> ${safe(nf)}</div>
        <div class="pedido-cell"><strong>Qtd:</strong> ${safe(quantidade)}</div>
        <div class="pedido-cell"><strong>Rastreio:</strong> ${safe(codigoRastreio)}</div>
      </div>
      <div class="envio-section">ORDEM DE ENVIO - ${tipoSolicitacao.toUpperCase()}</div>
      <div class="solicitacao-row">
        <strong>Cliente:</strong> ${safe(cliente)}<br>
        <strong>Motorista:</strong> ${safe(motorista || 'Nao informado')}<br>
        <strong>Unidade de Negocio:</strong> ${safe(unidadeNegocio || 'Nao informada')}
      </div>
      <div class="endereco-row">
        <strong>Endereco de Entrega:</strong><br>
        ${safe(endereco)}
      </div>
      <div class="instrucoes-section">
        <div class="instrucoes-title">INSTRUCOES:</div>
        Favor realizar o despacho conforme as informacoes acima. Verificar a integridade dos itens antes do envio.
      </div>
      <div class="atencao-section">
        <strong>ATENCAO:</strong> Em caso de divergencia, entrar em contato imediatamente com a central.
      </div>
      <div class="romaneio-header">ROMANEIO DE DESPACHO</div>
      <div class="tabela-container">
        <div class="tabela-header">
          <div class="tabela-col">Pedido</div>
          <div class="tabela-col">NF</div>
          <div class="tabela-col">Rastreio</div>
          <div class="tabela-col">Cliente</div>
        </div>
        <div class="tabela-row">
          <div class="tabela-cell">${safe(numeroPedido)}</div>
          <div class="tabela-cell">${safe(nf)}</div>
          <div class="tabela-cell">${safe(codigoRastreio)}</div>
          <div class="tabela-cell">${safe(cliente)}</div>
        </div>
      </div>
      <div class="assinatura-section">
        <div class="assinatura-row">
          <div class="assinatura-label">Assinatura do Responsavel:</div>
          <div class="assinatura-linha"></div>
        </div>
        <div class="assinatura-row">
          <div class="assinatura-label">Data e Hora:</div>
          <div class="assinatura-linha">${data} - ${hora}</div>
        </div>
        <div class="assinatura-row">
          <div class="assinatura-label">Assinatura do Motorista:</div>
          <div class="assinatura-linha"></div>
        </div>
      </div>
      ${observacao ? `<div class="instrucoes-section"><strong>OBSERVACAO:</strong> ${observacao}</div>` : ''}
    </div>`;

  document.getElementById('etiquetaPreview').innerHTML = etiquetaHTML;
  document.getElementById('etiquetaContainer').style.display = 'block';
}

async function gerarPDF() {
  const preview = document.getElementById('etiquetaPreview');
  const loading = document.getElementById('loading');
  const btnGerarPDF = document.getElementById('btnGerarPDF');

  if (!preview || !preview.innerHTML.trim()) {
    alert('Por favor, gere a etiqueta primeiro antes de criar o PDF.');
    return;
  }

  if (loading) loading.style.display = 'inline-block';
  if (btnGerarPDF) {
    btnGerarPDF.disabled = true;
    btnGerarPDF.textContent = 'Gerando PDF...';
  }

  try {
    if (!window.jspdf || !window.html2canvas) {
      throw new Error('Bibliotecas de PDF não carregadas.');
    }
    const canvas = await html2canvas(preview, { backgroundColor: '#ffffff', scale: 3, useCORS: true });
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF('portrait', 'mm', 'a4');
    const pageWidth = 210;
    const imageWidth = 190;
    const imageHeight = canvas.height * imageWidth / canvas.width;
    pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 10, 10, imageWidth, Math.min(imageHeight, 277));
    const pedido = document.getElementById('numeroPedido')?.value || 'manual';
    pdf.save(`etiqueta-${pedido}.pdf`);
  } catch (error) {
    console.error('Erro ao gerar PDF da etiqueta:', error);
    alert('Não foi possível gerar o PDF. Verifique sua conexão e tente novamente.');
  } finally {
    if (loading) loading.style.display = 'none';
    if (btnGerarPDF) {
      btnGerarPDF.disabled = false;
      btnGerarPDF.innerHTML = '<i class="fas fa-file-pdf"></i> Gerar PDF <span class="loading" id="loading"><span class="spinner"></span></span>';
    }
  }
}

function limparFormulario() {
  const form = document.getElementById('etiquetaForm');
  const preview = document.getElementById('etiquetaPreview');
  const container = document.getElementById('etiquetaContainer');
  if (form) {
    form.querySelectorAll('input, textarea, select').forEach(field => {
      if (field.tagName === 'SELECT') {
        field.selectedIndex = 0;
      } else if (field.type === 'number') {
        field.value = field.defaultValue || '';
      } else {
        field.value = '';
      }
    });
  }
  if (preview) preview.innerHTML = '';
  if (container) container.style.display = 'none';
}


// ============================================
// 4. SISTEMA XLSX (Financeiro)
// ============================================

let status = null;
let pedidos = [];
let msgAtivo = false;
let mMsgAtivo = false;
let modoAtual = 'individual';

function setMode(modo) {
  modoAtual = modo;
  document.getElementById('tab-individual').className = `gx-tab${modo === 'individual' ? ' gx-tab--active' : ''}`;
  document.getElementById('tab-massa').className = `gx-tab${modo === 'massa' ? ' gx-tab--active' : ''}`;
  document.getElementById('panel-individual').style.display = modo === 'individual' ? 'block' : 'none';
  document.getElementById('panel-massa').style.display = modo === 'massa' ? 'block' : 'none';
}

function setStatus(btn) {
  if (!btn) return;
  document.getElementById('pill-ENTREGUE').className = 'gx-pill';
  document.getElementById('pill-CANCELADO').className = 'gx-pill';
  resetExtraPill();

  status = btn.dataset.status;
  const colorClass = status === 'ENTREGUE' ? 'gx-pill--green' :
    status === 'CANCELADO' ? 'gx-pill--red' : 'gx-pill--blue';
  btn.classList.add(colorClass);
  closeDropdown();
  atualizarCamposVisiveis();
  atualizarHints();
  updateGenButton();
}

function setExtraStatus(item) {
  if (!item) return;
  document.getElementById('pill-ENTREGUE').className = 'gx-pill';
  document.getElementById('pill-CANCELADO').className = 'gx-pill';
  document.querySelectorAll('.gx-dd-item').forEach(option => option.classList.remove('gx-dd-item--selected'));
  item.classList.add('gx-dd-item--selected');

  status = item.dataset.status;
  document.getElementById('extraLabel').textContent = status;
  document.getElementById('pill-extra').className = 'gx-pill gx-pill-extra gx-pill--blue';
  closeDropdown();
  atualizarCamposVisiveis();
  atualizarHints();
  updateGenButton();
}

function resetExtraPill() {
  document.getElementById('pill-extra').className = 'gx-pill gx-pill-extra';
  document.getElementById('extraLabel').textContent = 'OUTROS STATUS';
  document.querySelectorAll('.gx-dd-item').forEach(option => option.classList.remove('gx-dd-item--selected'));
}

function toggleDropdown() {
  const list = document.getElementById('dropdownList');
  const open = list.classList.toggle('gx-dd-list--open');
  document.getElementById('ddArrow').classList.toggle('gx-dd-arrow--open', open);
}

function closeDropdown() {
  document.getElementById('dropdownList').classList.remove('gx-dd-list--open');
  document.getElementById('ddArrow').classList.remove('gx-dd-arrow--open');
}

document.addEventListener('click', event => {
  const dropdown = document.getElementById('extraDropdownWrap');
  if (dropdown && !dropdown.contains(event.target)) closeDropdown();
});

function atualizarCamposVisiveis() {
  const dtField = document.getElementById('dtField');
  const dtInner = document.getElementById('dtFieldInner');
  const msgInner = document.getElementById('msgFieldInner');
  const defaultsRow = document.getElementById('defaultsRow');

  if (status === 'ENTREGUE') {
    dtField.style.gridTemplateColumns = '1fr 1fr';
    dtInner.style.display = 'flex';
    msgInner.style.display = 'flex';
  } else if (status === 'CANCELADO') {
    dtField.style.gridTemplateColumns = '1fr';
    dtInner.style.display = 'none';
    msgInner.style.display = 'flex';
  } else {
    dtField.style.gridTemplateColumns = '1fr';
    dtInner.style.display = 'flex';
    msgInner.style.display = 'none';
  }

  defaultsRow.classList.add('gx-defaults-row--show');
  document.getElementById('defaultDtWrap').style.display = status === 'CANCELADO' ? 'none' : 'flex';
  document.getElementById('defaultMsgWrap').style.display =
    status === 'ENTREGUE' || status === 'CANCELADO' ? 'flex' : 'none';
}

function atualizarHints() {
  const hint = document.getElementById('hintB');
  if (status === 'ENTREGUE') {
    hint.textContent = 'cd_televenda;dt_entrega;mensageria\n01255;01/02/2022 08:20;n\n029888;15/03/2023 14:30;s';
  } else if (status === 'CANCELADO') {
    hint.textContent = 'cd_televenda;mensageria\n01255;n\n029888;s';
  } else {
    hint.textContent = 'cd_televenda;dt_entrega\n01255;01/02/2022 08:20\n029888;15/03/2023 14:30';
  }
}

function toggleMsg() {
  msgAtivo = !msgAtivo;
  document.getElementById('msgToggle').classList.toggle('gx-toggle--on', msgAtivo);
  document.getElementById('msgLabel').textContent = msgAtivo ? 'Sim (s)' : 'Não (n)';
}

function toggleMassaMsg() {
  mMsgAtivo = !mMsgAtivo;
  document.getElementById('mMsgToggle').classList.toggle('gx-toggle--on', mMsgAtivo);
  document.getElementById('mMsgLabel').textContent = mMsgAtivo ? 'Sim (s)' : 'Não (n)';
}

function addPedido() {
  if (!status) { showToast('Selecione um status primeiro.'); return; }
  const cd = document.getElementById('f_cd').value.trim();
  if (!cd) { shake('f_cd'); return; }

  const dtRaw = document.getElementById('f_dt').value;
  pedidos.push({
    cd,
    dt: dtRaw ? formatDt(dtRaw) : '',
    msg: msgAtivo ? 's' : 'n'
  });

  document.getElementById('f_cd').value = '';
  document.getElementById('f_dt').value = '';
  msgAtivo = false;
  document.getElementById('msgToggle').classList.remove('gx-toggle--on');
  document.getElementById('msgLabel').textContent = 'Não (n)';
  renderList();
  document.getElementById('f_cd').focus();
  showToast('Pedido adicionado!');
}

document.addEventListener('keydown', event => {
  if (event.key === 'Enter' && document.activeElement.id === 'f_cd') addPedido();
});

function addMassa() {
  if (!status) { showToast('Selecione um status primeiro.'); return; }
  let linhas = document.getElementById('massaInput').value
    .split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  if (!linhas.length) { showToast('Nenhuma linha para processar.'); return; }

  const isModoB = linhas.some(line => line.includes(';'));
  if (isModoB && linhas[0].toLowerCase().includes('cd_televenda')) linhas = linhas.slice(1);

  const defaultDateValue = document.getElementById('m_dt').value;
  const defaultDate = defaultDateValue ? formatDt(defaultDateValue) : '';
  const defaultMsg = mMsgAtivo ? 's' : 'n';
  let adicionados = 0;
  let erros = 0;

  linhas.forEach((linha, index) => {
    let cd;
    let dt = '';
    let msg = 'n';

    if (isModoB) {
      const parts = linha.split(';').map(part => part.trim());
      cd = parts[0] || '';
      if (status === 'ENTREGUE') {
        dt = parts[1] ? formatDtStr(parts[1]) : '';
        msg = (parts[2] || 'n').toLowerCase() === 's' ? 's' : 'n';
      } else if (status === 'CANCELADO') {
        msg = (parts[1] || 'n').toLowerCase() === 's' ? 's' : 'n';
      } else {
        dt = parts[1] ? formatDtStr(parts[1]) : '';
      }
    } else {
      cd = linha;
      dt = status === 'CANCELADO' ? '' : defaultDate;
      msg = defaultMsg;
    }

    if (!cd) { erros++; return; }
    pedidos.push({ cd, dt, msg });
    adicionados++;
  });

  document.getElementById('massaInput').value = '';
  renderList();
  const result = erros
    ? `${adicionados} adicionado(s), ${erros} linha(s) ignorada(s).`
    : `${adicionados} pedido(s) adicionado(s)!`;
  showToast(result);
}

function formatDt(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const pad = number => String(number).padStart(2, '0');
  return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()} ${pad(date.getHours())}:${pad(date.getMinutes())}:00`;
}

function formatDtStr(value) {
  const text = value.trim();
  const match = text.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?$/);
  if (match) {
    const [, day, month, year, hour = '00', minute = '00', second = '00'] = match;
    const date = new Date(Number(year), Number(month) - 1, Number(day), Number(hour), Number(minute), Number(second));
    if (date.getFullYear() === Number(year) && date.getMonth() === Number(month) - 1 &&
        date.getDate() === Number(day) && date.getHours() === Number(hour) &&
        date.getMinutes() === Number(minute) && date.getSeconds() === Number(second)) {
      return formatDt(date);
    }
    return text;
  }
  return formatDt(text) || text;
}

function parseDtStr(value) {
  const match = value.trim().match(/^(\d{2})\/(\d{2})\/(\d{4})(?: (\d{2}):(\d{2})(?::(\d{2}))?)?$/);
  if (match) {
    const [, day, month, year, hour = '00', minute = '00', second = '00'] = match;
    const date = new Date(Number(year), Number(month) - 1, Number(day), Number(hour), Number(minute), Number(second));
    if (date.getFullYear() === Number(year) && date.getMonth() === Number(month) - 1 &&
        date.getDate() === Number(day)) return date;
    return value;
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date;
}

function renderList() {
  const list = document.getElementById('pedidosList');
  document.getElementById('countLabel').textContent = pedidos.length;
  updateGenButton();
  if (!pedidos.length) { list.innerHTML = ''; return; }

  list.innerHTML = pedidos.map((pedido, index) => `
    <div class="gx-order-card">
      <span class="gx-order-num">${index + 1}</span>
      <span class="gx-order-cd">${esc(pedido.cd)}</span>
      ${pedido.dt ? `<span class="gx-order-dt">${esc(pedido.dt)}</span>` : ''}
      ${(status === 'ENTREGUE' || status === 'CANCELADO') ? `<span class="gx-order-msg">msg:${esc(pedido.msg)}</span>` : ''}
      <button type="button" class="gx-order-del" onclick="remover(${index})" title="Remover">✕</button>
    </div>`).join('');
}

function remover(index) {
  pedidos.splice(index, 1);
  renderList();
}

function updateGenButton() {
  document.getElementById('genBtn').disabled = pedidos.length === 0 || !status;
}

function shake(id) {
  const field = document.getElementById(id);
  field.style.borderColor = 'var(--red-500)';
  setTimeout(() => { field.style.borderColor = ''; }, 900);
}

function gerarXLSX() {
  if (!status || !pedidos.length) {
    showToast('Adicione pedidos e selecione um status.');
    return;
  }
  if (typeof XLSX === 'undefined') {
    showToast('Biblioteca XLSX não carregada.');
    return;
  }

  let header;
  let rows;
  let dateColumnIndex;

  if (status === 'ENTREGUE') {
    header = ['cd_televenda', 'dt_entrega', 'mensageria'];
    rows = pedidos.map(pedido => [Number(pedido.cd), pedido.dt ? parseDtStr(pedido.dt) : null, pedido.msg]);
    dateColumnIndex = 1;
  } else if (status === 'CANCELADO') {
    header = ['cd_televenda', 'mensageria'];
    rows = pedidos.map(pedido => [Number(pedido.cd), pedido.msg]);
    dateColumnIndex = null;
  } else {
    header = ['cd_televenda', 'dt_entrega'];
    rows = pedidos.map(pedido => [Number(pedido.cd), pedido.dt ? parseDtStr(pedido.dt) : null]);
    dateColumnIndex = 1;
  }

  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.utils.aoa_to_sheet([header, ...rows], { cellDates: true });

  if (dateColumnIndex !== null) {
    rows.forEach((_, index) => {
      const address = XLSX.utils.encode_cell({ r: index + 1, c: dateColumnIndex });
      if (worksheet[address] && worksheet[address].v instanceof Date) {
        worksheet[address].z = 'DD/MM/YYYY HH:MM:SS';
      }
    });
  }

  worksheet['!cols'] = header.map((label, columnIndex) => {
    const maxLength = Math.max(label.length, ...rows.map(row => {
      const value = row[columnIndex];
      return value == null ? 0 : String(value).length;
    }));
    return { wch: maxLength + 4 };
  });

  XLSX.utils.book_append_sheet(workbook, worksheet, 'data');
  XLSX.writeFile(workbook, `Planilha_${status.replace(/ /g, '_')}.xlsx`);
  showToast('Planilha XLSX baixada!');
}

function limparTudo() {
  pedidos = [];
  renderList();
  document.getElementById('massaInput').value = '';
  showToast('Lista limpa.');
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('gx-toast--show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('gx-toast--show'), 2500);
}


// ============================================
// 5. SISTEMA DE ETIQUETAS (Notas Fiscais/Colantes)
// ============================================
// Gerador profissional de etiquetas com QR Code
// e Código de Barras. Preview em tempo real.
// ============================================

class LabelGenerator {
    constructor() {
        this.elements = this.initElements();
        if (!this.elements.preview || !this.elements.generateBtn) return;
        this.codeCounter = 0;
        this.totalGenerated = 0;
        this.bindEvents();
        this.syncOrderToCode();
        this.updateStats();
    }

    initElements() {
        return {
            codeType: document.getElementById('labelCodeType'),
            orderNumber: document.getElementById('labelOrderNumber'),
            codeText: document.getElementById('labelCodeText'),
            recipientName: document.getElementById('labelRecipientName'),
            recipientAddress: document.getElementById('labelRecipientAddress'),
            senderInfo: document.getElementById('labelSenderInfo'),
            barWidth: document.getElementById('labelBarWidth'),
            barHeight: document.getElementById('labelBarHeight'),
            widthValue: document.getElementById('labelWidthValue'),
            heightValue: document.getElementById('labelHeightValue'),
            preview: document.getElementById('labelPreview'),
            message: document.getElementById('labelMessage'),
            totalGenerated: document.getElementById('labelTotalGenerated'),
            generateBtn: document.getElementById('labelGenerateBtn'),
            clearBtn: document.getElementById('labelClearBtn'),
            downloadBtn: document.getElementById('labelDownloadBtn')
        };
    }

    bindEvents() {
        this.elements.generateBtn.addEventListener('click', () => this.generate());

        ['codeType', 'orderNumber', 'recipientName', 'recipientAddress', 'senderInfo'].forEach(id => {
            if (this.elements[id]) {
                this.elements[id].addEventListener(id === 'codeType' ? 'change' : 'input', () => this.generate());
            }
        });

        if (this.elements.codeText) this.elements.codeText.addEventListener('input', () => this.generate());

        if (this.elements.barWidth) {
            this.elements.barWidth.addEventListener('input', (e) => {
                if (this.elements.widthValue) this.elements.widthValue.textContent = e.target.value;
                this.generate();
            });
        }

        if (this.elements.barHeight) {
            this.elements.barHeight.addEventListener('input', (e) => {
                if (this.elements.heightValue) this.elements.heightValue.textContent = e.target.value;
                this.generate();
            });
        }

        if (this.elements.clearBtn) this.elements.clearBtn.addEventListener('click', () => this.clear());
        if (this.elements.downloadBtn) this.elements.downloadBtn.addEventListener('click', () => this.downloadPDF());
    }

    syncOrderToCode() {
        this.elements.orderNumber.addEventListener('input', () => {
            if (!this.elements.codeText.value.trim() || this.elements.codeText.value === this.elements.orderNumber.dataset.lastValue) {
                this.elements.codeText.value = this.elements.orderNumber.value;
            }
            this.elements.orderNumber.dataset.lastValue = this.elements.orderNumber.value;
        });
    }

    updateStats() {
        this.elements.totalGenerated.textContent = this.totalGenerated;
    }

    showMessage(text, type = 'info') {
        this.elements.message.innerHTML = `<div class="label-message ${type}">${text}</div>`;
    }

    generateCode(text, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return false;

        container.innerHTML = '';
        const isBarcode = this.elements.codeType.value === 'barcode';
        this.codeCounter++;

        if (isBarcode) {
            const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            svg.id = `barcode-${this.codeCounter}`;
            container.appendChild(svg);

            try {
                JsBarcode(svg, text, {
                    format: 'CODE128',
                    displayValue: true,
                    width: Number(this.elements.barWidth.value),
                    height: Number(this.elements.barHeight.value),
                    margin: 6,
                    fontSize: 10,
                    background: '#ffffff',
                    lineColor: '#000000'
                });
                return true;
            } catch {
                this.showMessage('Erro no código de barras.', 'error');
                return false;
            }
        } else {
            const qrDiv = document.createElement('div');
            qrDiv.id = `qr-${this.codeCounter}`;
            container.appendChild(qrDiv);

            try {
                new QRCode(qrDiv, {
                    text: text,
                    width: 120,
                    height: 120,
                    colorDark: '#000000',
                    colorLight: '#ffffff',
                    correctLevel: QRCode.CorrectLevel.M
                });
                return true;
            } catch {
                this.showMessage('Erro ao gerar QR Code.', 'error');
                return false;
            }
        }
    }

    createLabel() {
        const data = {
            orderNumber: this.elements.orderNumber.value || 'SEM NÚMERO',
            codeText: this.elements.codeText.value || this.elements.orderNumber.value || 'VAZIO',
            recipientName: this.elements.recipientName.value || 'DESTINATÁRIO NÃO INFORMADO',
            recipientAddress: this.elements.recipientAddress.value || 'Endereço não informado',
            senderInfo: this.elements.senderInfo.value || 'Remetente não informado'
        };

        return `
            <div class="label-shipping-label">
                <div class="label-header">
                    <div class="label-pedido-label">PEDIDO Nº</div>
                    <div class="label-pedido-number">${esc(data.orderNumber)}</div>
                </div>
                <div class="label-body">
                    <div class="label-code-section" id="label-code-container"></div>
                    <div class="label-info-section">
                        <div class="label-info-title"> DESTINATÁRIO</div>
                        <div class="label-info-content">
                            <div class="label-recipient-name">${esc(data.recipientName)}</div>
                            <div>${esc(data.recipientAddress).replace(/\n/g, '<br>')}</div>
                        </div>
                    </div>
                    <div class="label-info-section">
                        <div class="label-info-title"> REMETENTE</div>
                        <div class="label-info-content">${esc(data.senderInfo)}</div>
                    </div>
                </div>
            </div>
        `;
    }

    generate() {
        this.elements.preview.innerHTML = '';

        const labelHTML = this.createLabel();
        this.elements.preview.innerHTML = labelHTML;

        const codeText = this.elements.codeText.value || this.elements.orderNumber.value;

        if (codeText && this.generateCode(codeText, 'label-code-container')) {
            this.showMessage('Etiqueta gerada com sucesso!', 'success');
            this.totalGenerated++;
            this.updateStats();
        } else {
            this.showMessage('Erro ao gerar código.', 'error');
        }
    }

    clear() {
        ['orderNumber', 'codeText', 'recipientName', 'recipientAddress', 'senderInfo'].forEach(id => {
            this.elements[id].value = '';
        });

        this.elements.preview.innerHTML = `
            <div class="label-preview-empty">
                <div class="label-preview-empty-icon">📦</div>
                <div>Sua etiqueta aparecerá aqui</div>
            </div>
        `;
        this.showMessage('Dados limpos', 'info');
    }

   async downloadPDF() {
    const label = this.elements.preview.querySelector('.label-shipping-label');
    if (!label) {
        this.showMessage('Gere uma etiqueta primeiro', 'error');
        return;
    }

    try {
        this.showMessage('Gerando PDF...', 'info');

        // ⏳ Espera para garantir que QR Code e barcode renderizem completamente
        await new Promise(resolve => setTimeout(resolve, 600));

        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF('portrait', 'mm', 'a4');

        // 🧭 Captura com fundo branco e melhor resolução
        const canvas = await html2canvas(label, {
            backgroundColor: '#ffffff',
            scale: 5,
            useCORS: true
        });

        const imgData = canvas.toDataURL('image/png', 1.0);

        // 📝 Tamanho e posicionamento no PDF
        const pageWidth = 210; // A4 mm
        const imgWidth = 110;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        const x = (pageWidth - imgWidth) / 2;
        const y = 10;

        pdf.addImage(imgData, 'PNG', x, y, imgWidth, imgHeight);

        const orderNum = this.elements.orderNumber.value || 'sem-numero';
        pdf.save(`etiqueta-${orderNum}.pdf`);

        this.showMessage('PDF baixado com sucesso!', 'success');
    } catch (error) {
        console.error('Erro ao gerar PDF:', error);
        this.showMessage('Erro ao gerar PDF.', 'error');
    }
}

}

// inicializar
document.addEventListener('DOMContentLoaded', () => {
    new LabelGenerator();
});
