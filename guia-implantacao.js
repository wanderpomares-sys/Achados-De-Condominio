window.GUIA_IMPLANTACAO = {
  id: 'achados-de-condominios',
  nome: 'Achados de Condomínios',
  cores: { fundo: '#0f2e6b', destaque: '#38bdf8', textoDestaque: '#06233f' },
  fim: 'Cadastro, busca, primeiro anúncio e segurança prontos. Compre, venda e doe entre vizinhos de verdade.',
  etapas: [
    { t: 'Instale o ícone na tela inicial', tela: 'Começo',
      txt: 'Funciona no celular sem loja de apps. Também está na Google Play.<ul><li><b>Android (Chrome):</b> três pontinhos no alto → <b>Instalar app</b>.</li><li><b>iPhone (Safari):</b> compartilhar (quadrado com seta) → <b>Adicionar à Tela de Início</b>. No iPhone, instale pelo endereço <b>https://www.achadosdecondominios.com.br</b>.</li></ul>Depois abra sempre pelo ícone.' },
    { t: 'Digite seu nome', tela: 'Cadastro rápido',
      txt: 'No campo destacado <b>Nome</b>, digite seu nome. Ex.: Maria Silva. Ao digitar, este guia recolhe para o topo — o campo fica livre e visível. Sem senha no cadastro.',
      alvo: '#o-name' },
    { t: 'Digite seu apartamento ou casa', tela: 'Cadastro rápido',
      txt: 'No campo <b>Apto ou casa</b>, digite onde você mora. Ex.: <b>204</b> ou <b>Casa 12</b>. É opcional, mas ajuda o vizinho a saber que você é do condomínio.',
      alvo: '#o-apt' },
    { t: 'Digite seu e-mail (opcional)', tela: 'Cadastro rápido',
      txt: 'No campo <b>E-mail</b>, digite seu e-mail. Ex.: maria@email.com. Ele serve para <b>avisar quando seu anúncio estiver vencendo</b>. É opcional — se não quiser, toque em <b>Já fiz / Próxima</b>.',
      alvo: '#o-email' },
    { t: 'Escolha seu condomínio', tela: 'Cadastro rápido',
      txt: 'No campo <b>Buscar condomínio...</b>, digite o nome do seu condomínio e <b>toque na sugestão certa</b> da lista. Informe o condomínio onde você realmente mora ou atua.',
      alvo: '#o-q' },
    { t: 'Seu condomínio não aparece?', tela: 'Cadastro rápido',
      txt: 'Toque em <b>＋ Cadastrar meu condomínio</b> e preencha:<ul><li><b>Nome do condomínio</b></li><li><b>Endereço:</b> rua e número</li><li><b>Bairro</b> e <b>Cidade</b></li></ul>Toque em <b>Salvar</b>. Se já existir um parecido, o app sugere o existente — use o da lista para não duplicar. Se o seu já apareceu na etapa anterior, toque em <b>Já fiz / Próxima</b>.',
      alvo: ['#r-name', '[data-regopen]'] },
    { t: 'Entre no app', tela: 'Cadastro rápido',
      txt: 'Com nome e condomínio preenchidos, toque no botão destacado <b>Ver o que tem no meu bairro →</b>. Se você já entrou antes, toque em <b>Já fiz / Próxima</b>.',
      alvo: '#o-go' },
    { t: 'Conheça a lista de anúncios', tela: 'Início',
      txt: 'A lista é compacta: <b>tipo, descrição, distância e preço</b> em cada linha. Toque num anúncio para ver a foto grande e os detalhes. Os anúncios de exemplo mostram como fica — os de verdade são dos seus vizinhos.',
      alvo: ['.list', '[data-tab="feed"]'],
      ir: { rotulo: 'Ir para a tela Início', acao: 'click:[data-tab="feed"]' } },
    { t: 'Busque o que você procura', tela: 'Início',
      txt: 'No campo de busca destacado, digite o que procura. Ex.: <b>sofá</b>, <b>bike</b>, <b>faxina</b>. Toque em <b>Buscar</b>. Para limpar, apague o texto.',
      alvo: '#q',
      ir: { rotulo: 'Ir para a tela Início', acao: 'click:[data-tab="feed"]' } },
    { t: 'Meu condo ou Vizinhos', tela: 'Início',
      txt: 'Toque em <b>Meu condo</b> para ver só o seu condomínio, ou em <b>Vizinhos</b> para ver os condomínios em volta, em raio de até 20 km. O botão <b>📍 km</b> no alto mostra o raio atual. Comece pequeno; aumente se faltar anúncio.',
      alvo: ['[data-scope="viz"]', '[data-scope="pred"]'],
      ir: { rotulo: 'Ir para a tela Início', acao: 'click:[data-tab="feed"]' } },
    { t: 'Filtre por tipo', tela: 'Início',
      txt: 'Toque num filtro: <b>venda, doação, achados e perdidos, novidades, eventos, cursos, vaga de garagem, avisos</b>. Toque em <b>Tudo</b> para voltar a ver todos. Vaga de garagem e aviso aparecem só para o seu condomínio — é de propósito.',
      alvo: '.chips2',
      ir: { rotulo: 'Ir para a tela Início', acao: 'click:[data-tab="feed"]' } },
    { t: 'Abra um anúncio e fale com o vizinho', tela: 'Detalhe do anúncio',
      txt: 'Toque num anúncio da lista. No detalhe você vê foto, preço, descrição e distância. Toque em <b>Ver WhatsApp</b> para falar com o vizinho e combinar a entrega pessoalmente, dentro do condomínio. O coração favorita; a seta compartilha.',
      alvo: ['.card .main', '.card', '[data-open]'],
      ir: { rotulo: 'Ir para a tela Início', acao: 'click:[data-tab="feed"]' } },
    { t: 'Anuncie: abra o formulário', tela: 'Anunciar',
      txt: 'Toque no botão <b>＋ Anunciar</b> destacado, no meio da barra de baixo. Escolha uma coisa parada em casa: sofá, bike, geladeira, roupa, livro.',
      alvo: '[data-new]',
      ir: { rotulo: 'Abrir o formulário de anúncio', acao: 'click:[data-new]' } },
    { t: 'Preencha o anúncio, campo a campo', tela: 'Novo anúncio',
      txt: '<ul><li><b>Título:</b> curto e direto. Ex.: Sofá 2 lugares, pouco uso.</li><li><b>Tipo:</b> toque e escolha (venda, doação, achados…).</li><li><b>Preço:</b> toque em <b>🎁 Grátis</b> se for doação, ou em <b>💰 Com preço</b> e digite o valor. Ex.: 250.</li><li><b>Foto:</b> toque em <b>📷 Toque para enviar</b> e escolha uma foto clara, com luz do dia.</li><li><b>Descrição:</b> estado, medidas e como retirar. Ex.: Pouco uso, 1,80 m, retirar no bloco B.</li><li><b>Alcance:</b> <b>Só meu condomínio</b> ou <b>Vizinhos</b> também.</li></ul>Confira tudo e toque em <b>Publicar</b>. O anúncio dura 30 dias; você é avisado antes de vencer e pode renovar, editar ou encerrar. Plano grátis: 1 anúncio por mês.',
      alvo: '#f-title',
      ir: { rotulo: 'Abrir o formulário de anúncio', acao: 'click:[data-new]' } },
    { t: 'Agenda e Chats', tela: 'Agenda · Chats',
      txt: 'Na barra de baixo:<ul><li><b>Agenda:</b> o que rola essa semana no seu condomínio.</li><li><b>Chats:</b> os anúncios em que você demonstrou interesse. A conversa continua no WhatsApp.</li></ul>Toque em cada uma para conhecer.',
      alvo: '[data-tab="agenda"]',
      ir: { rotulo: 'Ir para a Agenda', acao: 'click:[data-tab="agenda"]' } },
    { t: 'Confira seu Perfil', tela: 'Perfil',
      txt: 'Em <b>Perfil</b> você confere nome, apartamento e condomínio, vê seus anúncios e favoritos, troca de condomínio e ativa as <b>notificações</b> de novos posts. Informe seu e-mail quando o app pedir: é ele que avisa quando o anúncio vai vencer.',
      alvo: '[data-tab="perfil"]',
      ir: { rotulo: 'Ir para o Perfil', acao: 'click:[data-tab="perfil"]' } },
    { t: 'Negocie sem susto', tela: 'Segurança',
      txt: '<ul><li>Combine a entrega <b>pessoalmente</b>, dentro do condomínio.</li><li><b>Não pague antecipado.</b> Nada de Pix para reservar. Confira o item antes de pagar.</li><li>Nunca envie código de SMS, senha ou foto de documento.</li><li>Preço bom demais e pressa são sinal de golpe: use <b>Denunciar anúncio</b>.</li><li>O Achados só cobra dentro do app. Cobrança por WhatsApp ou e-mail em nosso nome é golpe.</li></ul>O Achados é o mural: não participa nem garante a negociação. Cada um responde pelo que anuncia e combina.' },
    { t: 'Rotina do vizinho esperto', tela: 'Dia a dia',
      txt: 'Toda semana: olhe <b>Meu condo</b> e <b>Vizinhos</b> (novidade boa some rápido) e responda quem chamou no WhatsApp.<br>Todo mês: renove o anúncio que vence, encerre o que vendeu ou doou e publique o próximo item parado. Um por mês já movimenta.<br><br>Para apagar sua conta: <b>Perfil → Apagar minha conta e meus dados</b>.',
      alvo: '[data-tab="feed"]',
      ir: { rotulo: 'Voltar ao Início', acao: 'click:[data-tab="feed"]' } }
  ]
};

/* Guia de implantação interativo — checklist + spotlight no elemento real.
   Modelo (benchmark 30/12/2026): checklist persistente com índice e progresso
   salvo + destaque/recorte no elemento real da tela + balão curto posicionado
   SEM cobrir o campo/botão indicado + rolagem até o elemento + guia recolhe
   ao digitar + retomar/recomeçar ao voltar. Sem overlay de tela cheia. */
(function () {
  'use strict';
  var CFG = window.GUIA_IMPLANTACAO;
  if (!CFG || window.__guiaImplantacao) return;
  window.__guiaImplantacao = true;
  var KEY = 'guia-implantacao:' + CFG.id + ':v1';
  var C = CFG.cores; // {fundo, destaque, textoDestaque}
  var estado = ler() || { etapa: 0, feitas: [], concluido: false };
  var aberto = false, recolhido = false, timer = null, alvoAtual = null;

  function ler() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
  function salvar() { try { localStorage.setItem(KEY, JSON.stringify(estado)); } catch (e) {} }
  function el(tag, cls, html) { var d = document.createElement(tag); if (cls) d.className = cls; if (html != null) d.innerHTML = html; return d; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var css = [
    '.gi-btn{position:fixed;right:12px;bottom:calc(88px + env(safe-area-inset-bottom,0px));z-index:2147483000;',
    'background:' + C.fundo + ';color:#fff;border:2px solid ' + C.destaque + ';border-radius:999px;',
    'padding:11px 16px;font:700 15px/1.15 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;',
    'box-shadow:0 6px 20px rgba(0,0,0,.35);cursor:pointer;max-width:62vw;text-align:center}',
    '.gi-btn:active{transform:scale(.97)}',
    '.gi-anel{position:fixed;z-index:2147483001;pointer-events:none;border:3px solid ' + C.destaque + ';',
    'border-radius:14px;box-shadow:0 0 0 9999px rgba(6,18,32,.55),0 0 0 6px rgba(255,255,255,.25);transition:all .25s ease}',
    '.gi-balao{position:fixed;left:10px;right:10px;z-index:2147483002;background:#fff;color:#14202e;',
    'border-radius:18px;box-shadow:0 14px 44px rgba(0,0,0,.4);padding:14px 16px 12px;',
    'font:400 17px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;max-height:52vh;overflow:auto}',
    '.gi-balao h3{margin:2px 0 2px;font-size:20px;line-height:1.25}',
    '.gi-tela{font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:' + C.fundo + '}',
    '.gi-txt{margin:6px 0 4px}.gi-txt li{margin:4px 0}.gi-txt ul{margin:4px 0;padding-left:20px}',
    '.gi-prog{height:8px;background:#e4eaf1;border-radius:99px;overflow:hidden;margin:8px 0 4px}',
    '.gi-prog i{display:block;height:100%;background:' + C.destaque + ';border-radius:99px;transition:width .3s}',
    '.gi-num{font-size:13px;color:#5a6b7d;font-weight:600}',
    '.gi-acoes{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}',
    '.gi-acoes button{flex:1 1 auto;min-height:48px;border-radius:12px;border:2px solid ' + C.fundo + ';',
    'background:#fff;color:' + C.fundo + ';font:700 16px system-ui,sans-serif;padding:10px 12px;cursor:pointer}',
    '.gi-acoes button.gi-prim{background:' + C.fundo + ';color:#fff;border-color:' + C.fundo + '}',
    '.gi-acoes button.gi-ir{background:' + C.destaque + ';color:' + C.textoDestaque + ';border-color:' + C.destaque + ';flex-basis:100%}',
    '.gi-acoes button:disabled{opacity:.4}',
    '.gi-topo{display:flex;align-items:flex-start;gap:8px}.gi-topo .gi-x{margin-left:auto;flex:0 0 auto;',
    'width:40px;height:40px;border-radius:50%;border:0;background:#eef2f7;font-size:19px;cursor:pointer;color:#14202e}',
    '.gi-lista{list-style:none;margin:8px 0 0;padding:0}',
    '.gi-lista button{display:flex;gap:10px;align-items:center;width:100%;text-align:left;background:#f4f7fb;',
    'border:1px solid #dbe4ee;border-radius:12px;padding:12px;margin:0 0 8px;font:600 16px/1.3 system-ui,sans-serif;color:#14202e;cursor:pointer}',
    '.gi-lista button.gi-atual{border-color:' + C.destaque + ';background:#fff;box-shadow:0 0 0 2px ' + C.destaque + '}',
    '.gi-lista .gi-ok{flex:0 0 auto;width:28px;height:28px;border-radius:50%;background:#dbe4ee;color:#5a6b7d;',
    'display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:800}',
    '.gi-lista .gi-feita .gi-ok{background:' + C.fundo + ';color:#fff}',
    '.gi-mini{position:fixed;top:calc(8px + env(safe-area-inset-top,0px));left:10px;right:10px;z-index:2147483002;',
    'background:' + C.fundo + ';color:#fff;border-radius:14px;padding:10px 12px;display:flex;gap:8px;align-items:center;',
    'font:600 15px/1.3 system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.35)}',
    '.gi-mini button{flex:0 0 auto;min-height:44px;border-radius:10px;border:0;padding:8px 14px;',
    'font:700 15px system-ui,sans-serif;cursor:pointer;background:' + C.destaque + ';color:' + C.textoDestaque + '}',
    '.gi-mini .gi-mini-txt{flex:1;cursor:pointer}',
    '@media (min-width:700px){.gi-balao{left:auto;right:16px;width:430px}.gi-mini{left:auto;width:430px}}'
  ].join('');
  var style = el('style'); style.textContent = css; document.head.appendChild(style);

  var btn = el('button', 'gi-btn', '🧭 Guia de implantação');
  btn.type = 'button'; btn.setAttribute('aria-label', 'Abrir o guia de implantação');
  document.body.appendChild(btn);
  btn.addEventListener('click', function () { abrir(true); });

  var anel = null, balao = null, mini = null;

  function limpar() {
    [anel, balao, mini].forEach(function (n) { if (n && n.parentNode) n.parentNode.removeChild(n); });
    anel = balao = mini = null; alvoAtual = null;
    if (timer) { clearInterval(timer); timer = null; }
  }
  function fechar() { aberto = false; recolhido = false; limpar(); btn.style.display = ''; }

  function acharAlvo(passo) {
    var sels = passo.alvo ? (Array.isArray(passo.alvo) ? passo.alvo : [passo.alvo]) : [];
    for (var i = 0; i < sels.length; i++) {
      var lista;
      try { lista = document.querySelectorAll(sels[i]); } catch (e) { continue; }
      for (var j = 0; j < lista.length; j++) {
        var n = lista[j];
        if (n.closest && n.closest('.gi-balao,.gi-mini,.gi-btn')) continue;
        var r = n.getBoundingClientRect();
        if (r.width > 4 && r.height > 4 && n.offsetParent !== null || r.width > 4 && getComputedStyle(n).position === 'fixed') return n;
      }
    }
    return null;
  }

  function executar(acao) {
    if (!acao) return;
    try {
      if (acao.indexOf('click:') === 0) {
        var n = document.querySelector(acao.slice(6));
        if (n) n.click();
      } else if (acao.indexOf('fn:') === 0) {
        var p = acao.slice(3).split(':');
        if (typeof window[p[0]] === 'function') window[p[0]](p[1]);
      } else if (acao.indexOf('text:') === 0) {
        var q = acao.slice(5).split('|');
        var els = document.querySelectorAll(q[0]);
        for (var i = 0; i < els.length; i++) {
          if ((els[i].textContent || '').replace(/\s+/g, ' ').indexOf(q[1]) >= 0) { els[i].click(); break; }
        }
      }
    } catch (e) {}
  }

  function cabecalho(titulo, tela) {
    return '<div class="gi-topo"><div><div class="gi-tela">' + esc(tela || CFG.nome) + '</div>' +
      '<h3>' + esc(titulo) + '</h3></div>' +
      '<button type="button" class="gi-x" data-gi="sair" aria-label="Sair do guia">✕</button></div>';
  }
  function progresso() {
    var n = CFG.etapas.length, i = Math.min(estado.etapa, n - 1);
    return '<div class="gi-prog"><i style="width:' + Math.round(((i + 1) / n) * 100) + '%"></i></div>' +
      '<div class="gi-num">Etapa ' + (i + 1) + ' de ' + n + ' · ' + estado.feitas.length + ' feita(s)</div>';
  }

  function mostrarBalao(html) {
    limpar();
    balao = el('div', 'gi-balao', html);
    balao.setAttribute('role', 'dialog'); balao.setAttribute('aria-label', 'Guia de implantação');
    document.body.appendChild(balao);
    balao.addEventListener('click', aoClicar);
    return balao;
  }

  function aoClicar(e) {
    var b = e.target.closest('[data-gi]');
    if (!b) return;
    var a = b.getAttribute('data-gi');
    if (a === 'sair') { salvar(); fechar(); }
    else if (a === 'retomar') { mostrarEtapa(); }
    else if (a === 'recomecar') { estado = { etapa: 0, feitas: [], concluido: false }; salvar(); mostrarEtapa(); }
    else if (a === 'agora-nao') { fechar(); }
    else if (a === 'indice') { mostrarIndice(); }
    else if (a === 'voltar') { if (estado.etapa > 0) estado.etapa--; salvar(); mostrarEtapa(); }
    else if (a === 'proxima') { avancar(); }
    else if (a === 'ir') {
      var passo = CFG.etapas[estado.etapa];
      if (passo && passo.ir) { executar(passo.ir.acao); setTimeout(function () { posicionar(true); }, 450); }
    } else if (a.indexOf('pular:') === 0) {
      estado.etapa = parseInt(a.slice(6), 10) || 0; estado.concluido = false; salvar(); mostrarEtapa();
    } else if (a === 'expandir') { recolhido = false; mostrarEtapa(); }
  }

  function avancar() {
    var i = estado.etapa;
    if (estado.feitas.indexOf(i) < 0) estado.feitas.push(i);
    if (i >= CFG.etapas.length - 1) { estado.concluido = true; salvar(); mostrarConclusao(); return; }
    estado.etapa = i + 1; salvar(); mostrarEtapa();
  }

  function abrir(perguntar) {
    aberto = true; recolhido = false; btn.style.display = 'none';
    var comecou = estado.feitas.length > 0 || estado.etapa > 0;
    if (perguntar && estado.concluido) { mostrarConclusao(); return; }
    if (perguntar && comecou) {
      mostrarBalao(cabecalho('Você já começou o guia', CFG.nome) +
        '<div class="gi-txt">Você parou na <b>etapa ' + (estado.etapa + 1) + ' de ' + CFG.etapas.length +
        '</b>: ' + esc(CFG.etapas[estado.etapa].t) + '.</div>' + progresso() +
        '<div class="gi-acoes"><button type="button" class="gi-prim" data-gi="retomar">Retomar de onde parou</button>' +
        '<button type="button" data-gi="recomecar">Começar do início</button>' +
        '<button type="button" data-gi="indice">Ver o índice</button></div>');
      posicionarBalao(null);
      return;
    }
    mostrarEtapa();
  }

  function mostrarIndice() {
    var itens = CFG.etapas.map(function (p, i) {
      var feita = estado.feitas.indexOf(i) >= 0;
      return '<li><button type="button" data-gi="pular:' + i + '" class="' +
        (i === estado.etapa ? 'gi-atual ' : '') + (feita ? 'gi-feita' : '') + '">' +
        '<span class="gi-ok">' + (feita ? '✓' : (i + 1)) + '</span><span>' + esc(p.t) +
        '<br><small>' + esc(p.tela || '') + '</small></span></button></li>';
    }).join('');
    mostrarBalao(cabecalho('Índice de etapas', CFG.nome) + progresso() +
      '<div class="gi-txt">Toque numa etapa para ir direto a ela. Você pode voltar aqui quando quiser.</div>' +
      '<ul class="gi-lista">' + itens + '</ul>' +
      '<div class="gi-acoes"><button type="button" class="gi-prim" data-gi="retomar">Voltar à etapa atual</button>' +
      '<button type="button" data-gi="recomecar">Começar do início</button></div>');
    posicionarBalao(null);
  }

  function mostrarConclusao() {
    mostrarBalao(cabecalho('Implantação completa 🎉', CFG.nome) +
      '<div class="gi-txt">Você passou por todas as <b>' + CFG.etapas.length + ' etapas</b>. ' +
      esc(CFG.fim || 'O app está pronto para o dia a dia.') + '</div>' + progresso() +
      '<div class="gi-acoes"><button type="button" class="gi-prim" data-gi="sair">Fechar e usar o app</button>' +
      '<button type="button" data-gi="recomecar">Refazer o guia</button>' +
      '<button type="button" data-gi="indice">Ver o índice</button></div>');
    posicionarBalao(null);
  }

  function mostrarEtapa() {
    recolhido = false;
    var i = estado.etapa, passo = CFG.etapas[i];
    if (!passo) { mostrarConclusao(); return; }
    var ultima = i >= CFG.etapas.length - 1;
    var html = cabecalho(passo.t, passo.tela) +
      '<div class="gi-txt">' + passo.txt + '</div>' + progresso() +
      '<div class="gi-acoes">' +
      (passo.ir ? '<button type="button" class="gi-ir" data-gi="ir">➜ ' + esc(passo.ir.rotulo) + '</button>' : '') +
      '<button type="button" data-gi="voltar"' + (i === 0 ? ' disabled' : '') + '>‹ Voltar</button>' +
      '<button type="button" data-gi="indice">☰ Índice</button>' +
      '<button type="button" class="gi-prim" data-gi="proxima">' + (ultima ? '✓ Já fiz — concluir' : '✓ Já fiz / Próxima') + '</button>' +
      '</div>';
    mostrarBalao(html);
    posicionar(true);
    timer = setInterval(function () { if (aberto && !recolhido) posicionar(false); }, 700);
  }

  /* Posiciona o anel no elemento real e o balão SEM cobrir esse elemento:
     rola a tela até o elemento ficar visível, põe o balão abaixo dele se
     houver espaço, senão acima; sem espaço nos dois lados, recolhe. */
  function posicionar(rolar) {
    if (!balao) return;
    var passo = CFG.etapas[estado.etapa];
    var alvo = passo ? acharAlvo(passo) : null;
    alvoAtual = alvo;
    if (!alvo) {
      if (anel) { anel.remove(); anel = null; }
      posicionarBalao(null);
      return;
    }
    var r = alvo.getBoundingClientRect();
    var vh = window.innerHeight;
    if (rolar && (r.top < 70 || r.bottom > vh - 70)) {
      try { alvo.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { alvo.scrollIntoView(); }
      setTimeout(function () { if (aberto && !recolhido) posicionar(false); }, 420);
    }
    r = alvo.getBoundingClientRect();
    if (!anel) { anel = el('div', 'gi-anel'); document.body.appendChild(anel); }
    var pad = 6;
    anel.style.left = Math.max(2, r.left - pad) + 'px';
    anel.style.top = Math.max(2, r.top - pad) + 'px';
    anel.style.width = Math.min(window.innerWidth - 4, r.width + pad * 2) + 'px';
    anel.style.height = (r.height + pad * 2) + 'px';
    posicionarBalao(r);
  }

  function posicionarBalao(r) {
    if (!balao) return;
    var vh = window.innerHeight, bh = balao.offsetHeight;
    balao.style.top = ''; balao.style.bottom = '';
    if (!r) { // sem alvo na tela: balão embaixo, acima da barra inferior
      balao.style.bottom = 'calc(84px + env(safe-area-inset-bottom,0px))';
      return;
    }
    var abaixo = vh - r.bottom - 14, acima = r.top - 14;
    if (abaixo >= Math.min(bh, 240)) {
      balao.style.top = (r.bottom + 12) + 'px';
      balao.style.maxHeight = Math.max(170, abaixo - 8) + 'px';
    } else if (acima >= Math.min(bh, 240)) {
      balao.style.bottom = (vh - r.top + 12) + 'px';
      balao.style.maxHeight = Math.max(170, acima - 8) + 'px';
    } else if (abaixo >= acima && abaixo > 150) {
      balao.style.top = (r.bottom + 12) + 'px';
      balao.style.maxHeight = (abaixo - 8) + 'px';
    } else if (acima > 150) {
      balao.style.bottom = (vh - r.top + 12) + 'px';
      balao.style.maxHeight = (acima - 8) + 'px';
    } else {
      recolher(); // elemento grande demais: guia vira barrinha no topo
    }
  }

  /* Ao digitar (teclado aberto), o guia recolhe para uma barrinha no topo:
     o campo real fica livre e visível. Toque na barrinha para reabrir. */
  function recolher() {
    if (!aberto || recolhido) return;
    recolhido = true;
    var passo = CFG.etapas[estado.etapa];
    var titulo = passo ? passo.t : 'Guia';
    limpar();
    mini = el('div', 'gi-mini',
      '<span class="gi-mini-txt" data-gi="expandir">🧭 Etapa ' + (estado.etapa + 1) + '/' + CFG.etapas.length +
      ' · ' + esc(titulo) + '<br><small>Digite no campo destacado. Toque aqui para ver a instrução.</small></span>' +
      '<button type="button" data-gi="proxima">✓ Já fiz</button>');
    document.body.appendChild(mini);
    mini.addEventListener('click', aoClicar);
    // mantém o anel no campo enquanto digita
    if (passo) {
      var alvo = acharAlvo(passo);
      if (alvo) {
        var r = alvo.getBoundingClientRect();
        anel = el('div', 'gi-anel');
        anel.style.left = Math.max(2, r.left - 6) + 'px';
        anel.style.top = Math.max(2, r.top - 6) + 'px';
        anel.style.width = (r.width + 12) + 'px';
        anel.style.height = (r.height + 12) + 'px';
        document.body.appendChild(anel);
      }
    }
  }

  document.addEventListener('focusin', function (e) {
    if (!aberto || recolhido) return;
    var t = e.target;
    if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) && !(t.closest && t.closest('.gi-balao'))) {
      setTimeout(recolher, 60);
    }
  }, true);
  window.addEventListener('resize', function () { if (aberto && !recolhido) posicionar(false); });
  window.addEventListener('scroll', function () {
    if (aberto && !recolhido && alvoAtual) posicionar(false);
  }, { passive: true });

  /* Ao voltar ao app com o guia pela metade, pergunta se retoma. */
  function perguntarAoVoltar() {
    var comecou = estado.feitas.length > 0 || estado.etapa > 0;
    if (!comecou || estado.concluido) return;
    aberto = true; btn.style.display = 'none';
    mostrarBalao(cabecalho('Continuar o guia?', CFG.nome) +
      '<div class="gi-txt">Você parou na <b>etapa ' + (estado.etapa + 1) + ' de ' + CFG.etapas.length +
      '</b>: ' + esc(CFG.etapas[estado.etapa].t) + '.</div>' + progresso() +
      '<div class="gi-acoes"><button type="button" class="gi-prim" data-gi="retomar">Retomar de onde parou</button>' +
      '<button type="button" data-gi="recomecar">Começar do início</button>' +
      '<button type="button" data-gi="agora-nao">Agora não</button></div>');
    posicionarBalao(null);
  }
  setTimeout(perguntarAoVoltar, 1600);

  window.GuiaImplantacao = { abrir: function () { abrir(true); }, fechar: fechar };
})();
