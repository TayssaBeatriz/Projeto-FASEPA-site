import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const versioned = file => `${file}?v=${createHash('sha256').update(readFileSync(new URL(file,import.meta.url))).digest('hex').slice(0,10)}`;
const stylesheet = versioned('styles.css');
const siteScript = versioned('site.js');

const official = 'https://fasepa.pa.gov.br';
const pae = 'https://pae-consulta-publica.sistemas.pa.gov.br/';
const transparent = official + '/portal-da-transparencia/';
const staff = official + '/portal-do-servidor/';
const gdas = official + '/gdas-gratificacao-de-desempenho-de-atividade-socioeducativa/#';
const travelManual = transparent + 'manual-de-diarias-e-suprimento-de-fundos/';
const shiftTemplate = official + '/wp-content/uploads/2026/02/Modelo-de-Escala-VERSAO-DAF-24022026.xlsx';
const school = official + '/escola-da-socioeducacao/';
const structure = official + '/estrutura-organizacional/';
const faq = transparent + 'perguntas-frequentes/';
const concursos = transparent + 'concursos-publicos-e-processos-seletivos/';
const carta = official + '/wp-content/uploads/2023/09/Carta-FASEPA.pdf';
const newsPortal = official + '/c/noticias/';
const ascom = structure + 'diretoria/';
const page = slug => slug + '.html';
const esc = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const link = (label, href, className = '', newTab = false) =>
  `<a${className ? ` class="${className}"` : ''} href="${esc(href)}"${newTab || href.startsWith('https:') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(label)}</a>`;
const shortcutIcons = {
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2"/>',
  phone: '<path d="m8 3 3 5-2.5 2a13 13 0 0 0 5.5 5.5l2-2.5 5 3v2a3 3 0 0 1-3.3 3C10 20.3 3.7 14 3 6.3A3 3 0 0 1 6 3z"/>',
  forms: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6m-6 4h6m-6 4h4"/>',
  orders: '<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 13h6m-6 4h4"/>',
  jobs: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 13h18m-9-1v3"/>',
  speech: '<path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.8-3.3A7.5 7.5 0 1 1 20 11.5Z"/><path d="M9 11.5h7"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
  protocol: '<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M8 12h8m-8 4h6"/>'
};
const icon = name => `<svg class="shortcut-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${shortcutIcons[name]}</svg>`;
const card = ([title, description, href, symbol, gallery, bannerAction, titleNote, { newTab = false } = {}]) => {
  if (gallery) return `<article class="card unit-card"><a class="unit-card-link" href="${esc(href)}" aria-labelledby="unidades-atalho unidades-acao"><h3 id="unidades-atalho">${esc(title)}</h3><p>${esc(description)}</p>${gallery}<span class="button" id="unidades-acao">${esc(bannerAction)}</span></a></article>`;
  if (bannerAction) return `<article class="card family-card"><h3>${esc(title)}${titleNote ? ` <span class="family-card-note">${esc(titleNote)}</span>` : ''}</h3><p>${esc(description)}</p>${link(bannerAction, href, 'button')}</article>`;
  return `<article class="card${symbol ? ' shortcut-card' : ''}${href ? ' action-card' : ''}"><h3>${symbol ? icon(symbol) : ''}${href ? link(title, href, '', newTab) : esc(title)}</h3>${description ? `<p>${esc(description)}</p>` : ''}</article>`;
};
const unitPhotos = [
  ['unidade-ilustrativa-1.jpg', 'Corredor coberto com plantas'],
  ['unidade-ilustrativa-2.jpg', 'Sala de aula com carteiras'],
  ['unidade-ilustrativa-3.jpg', 'Biblioteca com mesas de estudo'],
  ['unidade-ilustrativa-4.jpg', 'Pátio arborizado com bancos']
];
const unitGallery = `<ul class="unit-gallery" aria-label="Imagens ilustrativas">${unitPhotos.map(([file, alt]) => `<li><img src="assets/${file}" alt="${esc(alt)}" width="600" height="400" loading="lazy" decoding="async"></li>`).join('')}</ul>`;
const grid = (items, size = 3) => `<div class="cards cols-${size}">${items.map(card).join('')}</div>`;
const familyHelp = `<section class="family-help" aria-labelledby="family-help-title">
  <h3 id="family-help-title">Precisa de mais ajuda?</h3>
  <div class="cards cols-3">
    ${[
      ['Perguntas frequentes', 'Veja respostas rápidas para as dúvidas mais comuns.', 'Ver perguntas frequentes', faq],
      ['Ouvidoria', 'Registre elogios, sugestões, reclamações ou denúncias.', 'Acessar Ouvidoria', page('ouvidoria')],
      ['Fale Conosco', 'Encontre contatos e canais para falar com a Fundação.', 'Acessar o Fale Conosco', page('fale-conosco')]
    ].map(([title, description, action, href]) => `<article class="card family-help-option"><h4>${esc(title)}</h4><p>${esc(description)}</p>${link(action, href, 'button')}</article>`).join('')}
  </div>
</section>`;
const body = value => `<p>${esc(value)}</p>`;
const section = (title, content, options = {}) => `<section${options.id ? ` id="${options.id}"` : ''} class="section${options.soft ? ' soft' : ''}${options.className ? ` ${options.className}` : ''}"><div class="wrap"><h2>${esc(title)}</h2>${content}</div></section>`;
const intro = (title, description, extra = '') => `<section class="intro"><div class="wrap"><h1>${esc(title)}</h1>${body(description)}${extra}</div></section>`;
const resourceSection = (id, title, items, soft = false) => section(title, grid(items), {id, soft, className:'resource-section'});
const sectionLinks = (label, items) => `<nav class="section-nav wrap" aria-label="${esc(label)}">${items.map(([title,id])=>link(title,'#'+id)).join('')}</nav>`;
const contactLinks = [
  ['Ouvidoria', 'Registre elogios, sugestões, reclamações ou denúncias sobre serviços da FASEPA.', page('ouvidoria'), 'speech'],
  ['SIC – Acesso à informação', 'Solicite informações públicas e acompanhe pedidos pela Lei de Acesso à Informação.', official + '/sic/', 'info'],
  ['Protocolo', 'Veja orientações, fluxos e passos para enviar documentos e acompanhar processos.', page('protocolo'), 'protocol']
];
const news = [
  ['Feira dos Servidores da FASEPA', 'A Fundação realizou a última edição da feira em 2026.', 'fasepa-realiza-ultima-feira-dos-servidores-de-2026', '2026-12-04', 'Servidores'],
  ['Servidores concluem especialização em Gestão Pública', 'Sete servidores receberam a certificação pela EGPA.', 'especializacao-egpa', '2026-12-02', 'Formação'],
  ['Encontro regional da socioeducação', 'Municípios do Guajará, Marajó e Tocantins discutiram o atendimento socioeducativo.', 'encontro-regional-guajara-marajo-tocantins', '2026-11-26', 'Socioeducação'],
  ['ESEPA inicia formação em segurança socioeducativa', 'A primeira turma abordou segurança, direitos humanos e proteção integral.', 'esepa-inicia-primeira-turma-de-formacao-em-seguranca-socioeducativa', '2026-11-11', 'Educação'],
  ['Capacitação para equipes da FASEPA', 'Servidores participaram de formação para padronizar os dados da socioeducação.', 'niit-seminario-bd', '2026-11-11', 'Servidores'],
  ['Aula Magna da Socioeducação', 'A ESEPA promoveu uma aula sobre direitos humanos e proteção integral.', 'fasepa-realiza-aula-magna-sobre-socioeducacao-direitos-humanos-e-protecao-integral', '2026-11-10', 'Educação']
];
const newsLink = slug => official + '/' + slug + '/';
const searchSuggestions = ['Protocolo', 'Unidades de atendimento', 'Cursos da ESEPA', 'Ouvidoria', 'Portal da Transparência'];
const searchOptions = `<datalist id="sugestoes-pesquisa">${searchSuggestions.map(value=>`<option value="${esc(value)}"></option>`).join('')}</datalist>`;
const searchForm = (id = 'consulta') => `<form class="search" action="pesquisa.html" role="search">
  <label class="sr-only" for="${id}">Pesquisar na FASEPA</label>
  <input id="${id}" name="q" type="search" list="sugestoes-pesquisa" required placeholder="O que você procura?">
  <div class="search-actions">
    <button class="search-voice" type="button" aria-label="Ditado por voz" aria-pressed="false" title="Ditado por voz indisponível" disabled><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="12" rx="3" fill="currentColor" stroke="none"/><path d="M6 11v1a6 6 0 0 0 12 0v-1m-6 7v3m-3 0h6"/></svg></button>
    <button type="submit" aria-label="Pesquisar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/></svg></button>
  </div>
  <span class="sr-only search-status" role="status"></span>
</form>`;
const formatNewsDate = date => new Intl.DateTimeFormat('pt-BR', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'
}).format(new Date(date));
const carousel = (id, title, items, previous, next, autoplay = false) => `<div class="carousel" aria-label="${title}"${autoplay ? ' data-autoplay' : ''}>
  <div class="carousel-controls" hidden>
    <button type="button" data-direction="-1" aria-label="${previous}" aria-controls="${id}">‹</button>
    <button type="button" data-direction="1" aria-label="${next}" aria-controls="${id}">›</button>
  </div>
  <div class="slides" id="${id}" tabindex="0" aria-label="${title}">${items.join('')}</div>
  <div class="carousel-progress" aria-hidden="true" hidden><span></span></div>
</div>`;
const newsSlides = news.map(([title, description, slug, date, category], i) => `<article class="slide">
      <div class="news-cover">
        <img src="assets/noticia-ilustrativa-${i + 1}.jpg" width="480" height="360" alt="" loading="lazy" decoding="async">
        <span>Imagem ilustrativa</span>
      </div>
      <div class="news-copy">
        <p class="news-category">${esc(category)}</p>
        <h3>${link(title, newsLink(slug))}</h3>
        <p class="news-summary">${esc(description)}</p>
        <time datetime="${date}">${formatNewsDate(date)}</time>
      </div>
    </article>`);
const newsCarousel = carousel('noticias-destaques', 'Destaques de notícias', newsSlides, 'Notícias anteriores', 'Próximas notícias');
const editorialStory = (index, variant = 'brief') => {
  const [title, description, slug, date, category] = news[index];
  return `<article class="editorial-story story-${variant}">
    <div class="editorial-photo"><img src="assets/noticia-ilustrativa-${index + 1}.jpg" alt="" width="480" height="360" ${variant === 'lead' ? 'fetchpriority="high"' : 'loading="lazy"'}><span>Imagem ilustrativa</span></div>
    <div class="editorial-copy">
      <p class="editorial-category">${esc(category)}</p>
      <h3>${link(title, newsLink(slug))}</h3>
      ${variant === 'brief' ? '' : body(description)}
      <time datetime="${date}">${formatNewsDate(date)}</time>
    </div>
  </article>`;
};
const newsDesk = `<div class="news-portal">
  <div class="news-masthead"><div class="wrap"><h1>Notícias e Imprensa</h1><p>Publicações sobre socioeducação, formação e serviços.</p></div></div>
  <nav class="news-nav" aria-label="Seções do portal de notícias"><div class="wrap">
    ${[['Notícias','#manchetes'],['Notas e Comunicados Oficiais','#comunicados-oficiais'],['Notas de Pesar','#notas-de-pesar'],['Sala de Imprensa','#assessoria-comunicacao']].map(([title, href])=>link(title, href)).join('')}
  </div></nav>
  <section class="section news-front" id="manchetes"><div class="wrap"><h2>Notícias</h2></div><div class="wrap editorial-grid">
    <section class="editorial-main"><h2>Manchete</h2>${editorialStory(0, 'lead')}</section>
    <section class="editorial-side"><h2>Em destaque</h2>${editorialStory(2, 'spotlight')}${editorialStory(3)}</section>
    <section class="editorial-recent"><h2>Últimas publicações</h2>${[1,2,3,4,5].map(i=>editorialStory(i)).join('')}</section>
  </div></section>
  ${section('Mais notícias',newsCarousel + `<p class="section-end">${link('Ver todas as notícias',newsPortal,'button secondary')}</p>`,{className:'news-strip',id:'destaques-noticias'})}
  <div class="wrap editorial-topics">
    <section id="educacao-formacao"><h2>Educação e formação</h2>${[1,3,5].map(i=>editorialStory(i)).join('')}</section>
    <section id="servidores-socioeducacao"><h2>Servidores e socioeducação</h2>${[0,2,4].map(i=>editorialStory(i)).join('')}</section>
  </div>
</div>`;
const managementReport = official + '/wp-content/uploads/2026/03/Relatorio-de-Gestao-2025-Versao-Atualizada-1.pdf';
const partnershipReport = managementReport + '#page=139';
const meritNews = newsLink('fasepa-promove-solenidade-de-honra-ao-merito-para-servidores-e-parceiros-da-socioeducacao');
const partnerSlides = [
  ['Escola de Governança Pública do Estado do Pará', newsLink('esepa-inicia-primeira-turma-de-formacao-em-seguranca-socioeducativa')],
  ['Instituto Federal do Pará', newsLink('curso-de-informatica-fortalece-qualificacao-profissional-de-socioeducandos-da-fasepa')],
  ['Secretaria de Estado de Ciência, Tecnologia e Educação Profissional e Tecnológica', partnershipReport],
  ['Secretaria de Estado de Educação do Pará', newsLink('aula-magna-esepa-2')],
  ['Tribunal de Justiça do Estado do Pará', meritNews],
  ['Ministério Público do Estado do Pará', meritNews]
].map(([name, href, logo]) => `<article class="slide partner-slide">
  <div class="partner-logo" aria-hidden="true">${logo ? `<img src="${esc(logo)}" alt="" loading="lazy" decoding="async">` : ''}</div>
  <h3>${link(name, href)}</h3>
</article>`);
const partnerSection = section('Nossos Parceiros',
  body('Conheça órgãos e instituições que atuam em cooperação com a FASEPA.') +
  carousel('parceiros-carrossel', 'Instituições parceiras da FASEPA', partnerSlides, 'Instituições anteriores', 'Próximas instituições', true),
  {className:'news-strip partner-strip',id:'colaboradores'});
const protocolLookup = `<form class="protocol-lookup" action="${pae}" target="_blank" rel="noopener noreferrer" aria-label="Consulta de processo no PAE" data-protocol-lookup>
  <label for="numero-protocolo">Número de acesso ao protocolo</label>
  <div class="protocol-lookup-row">
    <input id="numero-protocolo" type="text" autocomplete="off" required aria-describedby="protocolo-orientacao">
    <button type="submit" class="button">Copiar e abrir PAE</button>
  </div>
  <p id="protocolo-orientacao">A consulta abre em nova aba. No PAE, informe o ano e o número do protocolo e complete a verificação.</p>
  <p class="protocol-status" role="status" data-protocol-status></p>
</form>`;
const protocolRequests = [
  ['servidores', 'Requerimento RH', 'Solicitações e formulários para servidores da Fundação.', ['Consultar formulários', staff], ['Documentos', official + '/pedido-de-remocao-de-servidores/']],
  ['ex-servidores', 'Certidão de tempo de serviço', 'Confirme com o Protocolo como solicitar a certidão e quais documentos apresentar.', ['Solicitar orientação', 'mailto:protocolo@fasepa.pa.gov.br'], ['Documentos', '#atendimento-protocolo']],
  ['estagiarios', 'Requerimento para estagiários', 'Consulte as orientações para estágio curricular ou extensão e os documentos necessários.', ['Consultar orientações', page('esepa') + '#estagio-esepa'], ['Documentos', page('esepa') + '#requerimentos-esepa']],
  ['cidadaos', 'Requerimento para cidadãos e familiares', 'Saiba como encaminhar uma solicitação ou pedir acesso a informações.', ['Abrir canal de solicitação', official + '/sic/'], ['Documentos', carta]],
  ['empresas', 'Requerimento para empresas e fornecedores', 'Use o contato do Protocolo para confirmar o encaminhamento do pedido.', ['Consultar o Protocolo', 'mailto:protocolo@fasepa.pa.gov.br'], ['Documentos', page('transparencia') + '#orcamento']]
];
const protocolRequestPanel = `<div class="request-panel" data-request-panel>
  <div class="request-filters" role="group" aria-label="Filtrar requerimentos por público" hidden>
    ${[['todos','Todos'],['servidores','Servidores'],['ex-servidores','Ex-servidores'],['estagiarios','Estagiários'],['cidadaos','Cidadãos e familiares'],['empresas','Empresas e fornecedores']].map(([key,label])=>`<button class="button" type="button" data-request-filter="${key}" aria-pressed="${key==='todos'}">${label}</button>`).join('')}
  </div>
  <div class="cards cols-2">
    ${protocolRequests.map(([key,title,description,primary,documents])=>`<article class="card request-card" data-request-type="${key}">
      <h3>${esc(title)}</h3><p>${esc(description)}</p>
      <div class="request-actions">${link(...primary,'button request-primary')}${link(...documents,'button secondary')}</div>
    </article>`).join('')}
  </div>
  <span class="sr-only" role="status" data-request-status></span>
</div>`;
const serviceFaq = (id, title, questions, duties, contact) => `<section class="section protocol-faq-section" id="${id}"><div class="wrap protocol-faq-layout">
<section class="card protocol-information" aria-labelledby="${id}-perguntas">
  <h2 id="${id}-perguntas">Perguntas frequentes</h2>
  <div class="protocol-faq">
    ${questions.map(([question, answer, ...links]) => `<details name="${id}"><summary>${esc(question)}</summary><p>${esc(answer)} ${links.map(([label,href])=>link(label,href)).join(' · ')}</p></details>`).join('')}
  </div>
</section>
<section class="card protocol-information" aria-labelledby="${id}-competencias">
  <h2 id="${id}-competencias">${esc(title)}</h2>
  <ul class="protocol-duties">${duties.map(([label,description])=>`<li><strong>${esc(label)}</strong><p>${esc(description)}</p></li>`).join('')}</ul>
  ${link(...contact, 'button secondary')}
</section>
</div></section>`;
const protocolFaq = serviceFaq('faq-protocolo', 'O que é competência do Protocolo?', [
  ['Como faço para abrir um processo?', 'Identifique o assunto, reúna os documentos e consulte o canal de envio indicado para o seu pedido.', ['Ver o passo a passo', '#como-abrir-um-processo']],
  ['Como consulto o andamento de um processo?', 'No PAE, informe o ano e o número do protocolo e complete a verificação de segurança.', ['Acessar a consulta', '#consulta-protocolo']],
  ['Onde encontro os formulários e orientações?', 'Use os filtros por público na seção de requerimentos. Se tiver dúvidas sobre quais documentos reunir, fale com a equipe de Protocolo.', ['Ver requerimentos', '#requerimentos-protocolo'], ['Ver contato', '#atendimento-protocolo']]
], [
  ['Receber documentos e solicitações', 'Receber requerimentos e documentos destinados à FASEPA.'],
  ['Registrar e encaminhar expedientes', 'Registrar o recebimento e encaminhar os documentos ao setor responsável.'],
  ['Orientar sobre o andamento', 'Indicar como usar o número do protocolo para acompanhar a solicitação.']
], ['Falar com o Protocolo', '#atendimento-protocolo']);
const ombudsmanFaq = serviceFaq('faq-ouvidoria', 'O que é competência da Ouvidoria?', [
  ['Como registro uma manifestação?', 'Use o Sistema Integrado de Gestão de Ouvidoria (SIGO). Descreva o assunto e inclua as informações relevantes para o atendimento.', ['Ver o passo a passo', '#passo-a-passo-ouvidoria']],
  ['Que tipos de manifestação posso enviar?', 'O canal recebe reclamações, denúncias, sugestões, elogios e solicitações relacionadas aos serviços públicos.'],
  ['Como solicito acesso a informações públicas?', 'Use o Serviço de Informação ao Cidadão (SIC) para solicitar documentos e informações públicas.', ['Acessar o SIC', official + '/sic/']]
], [
  ['Receber manifestações', 'Acolher relatos e contribuições sobre os serviços da Fundação.'],
  ['Encaminhar ao setor responsável', 'Direcionar a manifestação à área que pode analisar o assunto.'],
  ['Orientar sobre os canais de atendimento', 'Indicar o canal adequado conforme o tipo de demanda.']
], ['Consultar canais da Ouvidoria', '#passo-a-passo-ouvidoria']);
const newsSection = section('Notícias', newsCarousel + `<p class="section-end">${link('Ver todas as notícias', page('noticias'), 'button secondary')}</p>`,{className:'news-strip',id:'destaques-noticias'});
const contactSection = section('Fale conosco', grid([
  ['Contatos', 'Encontre telefones, e-mails e canais diretos dos setores da Fundação.', page('estrutura') + '#setores-gestores', 'phone'],
  ...contactLinks
], 4), {soft:true});
const orgBranches = [
  ['Gabinete e apoio à Presidência', [
    ['Chefia de Gabinete', page('gabinete')],
    ['Assessoria de Comunicação', ascom],
    ['Ouvidoria', page('ouvidoria')],
    ['Gerência de Protocolo', page('protocolo')]
  ]],
  ['Diretoria Administrativa e Financeira', [
    ['Coordenadoria Administrativa'],
    ['Coordenadoria Financeira'],
    ['Coordenadoria de Orçamento'],
    ['Coordenadoria de Gestão de Pessoas']
  ]],
  ['Diretoria de Desenvolvimento da Política Socioeducativa', [
    ['Coordenadoria de Apoio aos Municípios'],
    ['Coordenadoria de Atendimento Socioeducativo'],
    ['Gerência Central de Vagas'],
    ['Unidades de Atendimento Socioeducativo', page('unidades')]
  ]]
];
const organogram = `<p class="org-help">Selecione uma área para ver os setores e acessar os serviços vinculados.</p>
<div class="organogram">
  <div class="org-root">${link('Presidência', '#gestor-presidencia', 'button')}</div>
  <ul class="org-branches">${orgBranches.map(([title, teams]) => `<li><details class="org-branch">
    <summary>${esc(title)}</summary>
    <ul>${teams.map(([name, href]) => `<li>${href ? link(name, href) : esc(name)}</li>`).join('')}</ul>
  </details></li>`).join('')}</ul>
</div>`;
const uaseStages = [
  ['atendimento-inicial', 'Atendimento inicial', 'Primeiro atendimento na rede socioeducativa.', [
    ['Chegada ao atendimento', 'Recepção do adolescente encaminhado ao Serviço de Atendimento Social.'],
    ['Acolhimento e avaliação inicial', 'A equipe técnica reúne as primeiras informações e identifica necessidades imediatas.'],
    ['Comunicação com a família', 'Contato com familiares ou responsáveis e orientações sobre o atendimento.'],
    ['Encaminhamento', 'A rede articula a continuidade do atendimento conforme o caso.']
  ]],
  ['internacao-provisoria', 'Internação provisória', 'Acolhimento temporário durante o processo.', [
    ['Determinação judicial', 'O encaminhamento à internação provisória ocorre por decisão judicial.'],
    ['Ingresso na unidade', 'A unidade acolhe o adolescente e registra sua chegada.'],
    ['Atendimento durante a permanência', 'A equipe acompanha as necessidades do adolescente e o contato com a família.'],
    ['Nova decisão judicial', 'A unidade cumpre o encaminhamento definido para a continuidade ou a saída.']
  ]],
  ['internacao', 'Internação', 'Atendimento nas unidades de internação.', [
    ['Ingresso e acolhimento', 'A unidade recebe o adolescente para o cumprimento da medida.'],
    ['Plano Individual de Atendimento', 'A equipe elabora o PIA com participação do adolescente e da família.'],
    ['Acompanhamento do plano', 'A equipe acompanha as atividades previstas e a evolução das metas.'],
    ['Reavaliação e transição', 'As informações do acompanhamento subsidiam a reavaliação e o planejamento da saída.']
  ]],
  ['semiliberdade', 'Semiliberdade', 'Atendimento com atividades na unidade e na comunidade.', [
    ['Ingresso e orientação', 'A unidade acolhe o adolescente e apresenta a rotina de semiliberdade.'],
    ['Plano Individual de Atendimento', 'A equipe e o adolescente organizam as metas e as atividades previstas no PIA.'],
    ['Atividades na unidade e na comunidade', 'O atendimento articula convivência, escolarização e outras atividades externas.'],
    ['Avaliação e continuidade', 'A equipe acompanha as metas e planeja os próximos encaminhamentos.']
  ]],
  ['pos-medida', 'Pós-medida', 'Acompanhamento após o cumprimento da medida.', [
    ['Saída da medida', 'São apresentadas opções de apoio após a internação ou a semiliberdade.'],
    ['Articulação com o município', 'A rede local é envolvida para apoiar a continuidade do atendimento.'],
    ['Acesso a oportunidades', 'O acompanhamento aproxima o jovem de serviços, formação e aprendizagem.'],
    ['Acompanhamento na comunidade', 'A rede acompanha as demandas do jovem após o cumprimento da medida.']
  ]]
];
const processFlow = (steps, heading = 'h4') => `<ol class="process-flow">${steps.map(([label,detail],index)=>`<li>
  <span class="process-flow-number" aria-hidden="true">${index+1}</span>
  <${heading}>${esc(label)}</${heading}><p>${esc(detail)}</p>
</li>`).join('')}</ol>`;
const protocolFlow = processFlow([
  ['Escolha o assunto', 'Identifique o tema e o setor relacionado à sua solicitação.'],
  ['Separe os documentos', 'Reúna o requerimento e os documentos pertinentes ao pedido.'],
  ['Protocole a solicitação', 'Envie o pedido pelo canal indicado pela equipe de Protocolo.'],
  ['Acompanhe o processo', 'Guarde o número recebido para consultar o andamento no PAE.']
], 'h3');
const ombudsmanFlow = processFlow([
  ['Identifique o assunto', 'Defina se deseja enviar uma reclamação, denúncia, sugestão, elogio ou solicitação.'],
  ['Reúna as informações', 'Organize os dados e documentos que ajudem a explicar a situação.'],
  ['Registre a manifestação', 'Acesse o SIGO e descreva o assunto no formulário do canal.'],
  ['Acompanhe o registro', 'Guarde o número de registro para acompanhar a manifestação.']
], 'h3');
const uaseOrganogram = `<p class="org-help">Selecione uma categoria para ver um fluxo resumido de atendimento.</p>
<div data-panel-switcher>
  <nav class="uase-stage-menu" aria-label="Categorias de atendimento">
    ${uaseStages.map(([key,title])=>`<a class="button" href="#fluxo-${key}" data-panel-choice="fluxo-${key}">${esc(title)}</a>`).join('')}
  </nav>
  ${uaseStages.map(([key,title,description,steps])=>`<section class="uase-stage" id="fluxo-${key}" aria-labelledby="fluxo-${key}-titulo" data-switch-panel>
    <h3 id="fluxo-${key}-titulo">${esc(title)}</h3>
    <p>${esc(description)}</p>
    ${processFlow(steps)}
  </section>`).join('')}
  <span class="sr-only" role="status" data-panel-status></span>
</div>`;
const gabineteContact = {
  id: 'gestor-gabinete', name: 'Chefia de Gabinete', manager: 'Danielle Silva de Andrade Lima Guerra',
  role: 'Chefe de Gabinete', phone: '(91) 3210-3308', email: 'gabinete@fasepa.pa.gov.pr'
};
const presidentAcronyms = ['GEDOC', 'NCI', 'NPL', 'NPP', 'NIIT', 'CONJUR', 'NPO', 'ESEPA'];
const dafAcronyms = ['COAD', 'GALMOX', 'GEREM', 'GINFO', 'GELOT', 'GEMAP', 'GENUTRI', 'GEPAT', 'GESERV', 'CEOF', 'GEPC', 'GEOF', 'COFIN', 'COGEP', 'GEAP', 'GEPP', 'GESO'];
const acronymContact = name => ({ id: 'setor-' + name.toLowerCase(), name });
const departmentContacts = [
  { id: 'gestor-fasepa', name: 'A Fasepa', phone: '(91) 3110-1100', email: 'protocolo@fasepa.pa.gov.br', overview: true },
  { id: 'gestor-presidencia', name: 'Presidência', manager: 'Carlos Alberto de Andrade Rodrigues Junior', role: 'Presidente' },
  { id: 'gestor-daf', name: 'Diretoria Administrativa e Financeira', manager: 'Nicolas Augustus André Nazareth', role: 'Diretor administrativo e financeiro' },
  gabineteContact,
  { id: 'gestor-ascom', name: 'Assessoria de Comunicação', phone: '(91) 98121-3493', email: 'ascom.fasepa@gmail.com' },
  { id: 'gestor-protocolo', name: 'Protocolo', email: 'protocolo@fasepa.pa.gov.br' },
  { id: 'gestor-ddps', name: 'Diretoria de Desenvolvimento da Política Socioeducativa (DDPS)', manager: 'Andrei Miranda da Silva', role: 'Diretor de Desenvolvimento da Política Socioeducativa' },
  { id: 'setor-assessoria-presidencia', name: 'Assessoria da Presidência' },
  { id: 'setor-secretaria-gabinete', name: 'Secretaria do Gabinete' },
  { id: 'setor-ouvidoria', name: 'Ouvidoria' },
  { id: 'setor-corregedoria', name: 'Corregedoria' },
  ...presidentAcronyms.map(acronymContact),
  { id: 'setor-assessoria-ddps', name: 'Assessoria da Diretoria', sector: 'Assessoria da Diretoria – DDPS' },
  { id: 'setor-secretaria-ddps', name: 'Secretaria', sector: 'Secretaria – DDPS' },
  ...['CASE', 'CREAM'].map(acronymContact),
  { id: 'uase-unidades-atendimento', name: 'Unidades de Atendimento', overview: true },
  { id: 'setor-assessoria-daf', name: 'Assessoria da Diretoria', sector: 'Assessoria da Diretoria – DAF' },
  { id: 'setor-secretaria-daf', name: 'Secretaria', sector: 'Secretaria – DAF' },
  ...dafAcronyms.map(acronymContact),
  { id: 'uase-semiliberdade', name: 'Semiliberdade', overview: true },
  { id: 'uase-internacao-provisoria', name: 'Internação Provisória', overview: true },
  { id: 'uase-internacao', name: 'Internação', overview: true }
];
const departmentGroups = [
  ['Presidência', [
    ['gestor-presidencia', 'Presidente'], ['gestor-gabinete', 'Chefe de Gabinete'],
    'setor-assessoria-presidencia', 'setor-secretaria-gabinete', 'setor-gedoc', 'setor-ouvidoria',
    'setor-nci', 'setor-npl', 'setor-npp', ['gestor-ascom', 'Assessoria de Comunicação (ASCOM)'],
    'setor-niit', 'setor-conjur', 'setor-npo', 'setor-corregedoria', 'setor-esepa', 'gestor-protocolo'
  ]],
  ['Diretoria de Desenvolvimento da Política Socioeducativa – DDPS', [
    ['gestor-ddps', 'Diretor'], 'setor-assessoria-ddps', 'setor-secretaria-ddps', 'setor-case', 'setor-cream',
    { title: 'Unidades de Atendimento', items: [['uase-unidades-atendimento', 'Visão geral'], 'uase-semiliberdade', 'uase-internacao-provisoria', 'uase-internacao'] }
  ]],
  ['Diretoria Administrativa e Financeira – DAF', [
    ['gestor-daf', 'Diretor'], 'setor-assessoria-daf', 'setor-secretaria-daf', ...dafAcronyms.map(name => 'setor-' + name.toLowerCase())
  ]]
];
const departmentOption = item => {
  if (item.items) return `<li><details class="department-subgroup"><summary>${esc(item.title)}</summary><ul>${item.items.map(departmentOption).join('')}</ul></details></li>`;
  const [id, label] = Array.isArray(item) ? item : [item];
  const {name} = departmentContacts.find(contact => contact.id === id);
  return `<li><a href="#${id}" data-panel-choice="${id}">${esc(label ?? name)}</a></li>`;
};
const departmentDirectory = `<p>Selecione um setor para consultar a ficha do gestor e os canais de atendimento.</p>
<div class="department-directory" data-panel-switcher>
  <nav class="department-menu" aria-label="Setores da FASEPA">
    <ul class="department-groups"><li class="department-direct">
      <a class="button" href="#gestor-fasepa" data-panel-choice="gestor-fasepa">A Fasepa</a>
    </li>${departmentGroups.map(([title, ids]) => `<li>
      <details class="department-group" name="setores-fasepa">
        <summary class="button">${esc(title)}</summary>
        <ul>${ids.map(departmentOption).join('')}</ul>
      </details>
    </li>`).join('')}</ul>
  </nav>
  <div class="department-panels">
    ${departmentContacts.map(({id, name, sector = name, manager, role, phone, email, photo, overview}) => `<section class="card department-profile" id="${id}" aria-labelledby="${id}-titulo" data-switch-panel>
      <h3 id="${id}-titulo">${esc(name)}</h3>
      <div class="department-profile-body">
        <div class="department-photo">${photo ? `<img src="${esc(photo)}" alt="${esc(manager ? 'Retrato de ' + manager : 'Foto do gestor')}">` : `<span>${icon('user')}Foto do gestor</span>`}</div>
        <div>
          <dl>
            <div><dt>Nome</dt><dd>${esc(manager ?? (overview ? '—' : 'A confirmar'))}</dd></div>
            <div><dt>Cargo</dt><dd>${esc(role ?? (overview ? '—' : 'A confirmar'))}</dd></div>
            <div><dt>Setor</dt><dd>${esc(sector)}</dd></div>
            <div><dt>Telefone</dt><dd>${phone ? link(phone, 'tel:+55' + phone.replace(/\D/g, '')) : 'Não informado'}</dd></div>
            <div><dt>E-mail</dt><dd>${email ? link(email, 'mailto:' + email) : 'Não informado'}</dd></div>
          </dl>
          <div class="department-actions">
            <button class="button" type="button" disabled>Conhecer o setor (em breve)</button>
            ${link('Veja o modelo do Gabinete', page('gabinete'), 'button')}
          </div>
          ${id.startsWith('uase-') ? `<p class="department-general">${link('Consultar unidades de atendimento', page('unidades'))}</p>` : phone || email ? '' : `<p class="department-general">${link('Contato geral da FASEPA', page('fale-conosco'))}</p>`}
        </div>
      </div>
    </section>`).join('')}
  </div>
  <span class="sr-only" role="status" data-panel-status></span>
</div>`;
const esepaActions = [
  'Inscrever-se em Curso', 'Submeter Pesquisa Científica', 'Solicitar Estágio Curricular ou Extensão', 'Cadastrar-se como Facilitador'
];
const esepaPending = label => `<button class="button esepa-pending" type="button" disabled>${esc(label)} — Em breve</button>`;
const esepaExpandable = (id, title, subtitle, content) => `<details class="card esepa-structure" id="${id}">
    <summary><h2>${esc(title)}</h2><span class="esepa-structure-subtitle">${esc(subtitle)}</span></summary>
    <div class="esepa-structure-content">${content}</div>
  </details>`;
const esepaFlow = ([id, title, description, instructions, steps]) => `<article class="card esepa-flow" id="${id}">
  <h3>${esc(title)}</h3>${body(description)}
  <div class="esepa-flow-actions">
    <details>
      <summary class="button">Como participar</summary>
      <h4>${esc(instructions)}</h4>
      ${processFlow(steps, 'h5')}
    </details>
    ${esepaPending('Inscreva-se')}
  </div>
</article>`;
const esepaDocuments = (items, folderStyle = false) => `<div class="cards cols-2${folderStyle ? ' document-folders' : ''}">${items.map(([title, description, href, action]) => `<article class="card esepa-document${folderStyle ? ' document-folder' : ''}">
  ${folderStyle ? `<div class="document-folder-top"><span class="document-folder-icon">${icon('protocol')}</span></div>` : ''}
  <h4>${esc(title)}</h4>${description ? body(description) : ''}
  ${href ? link(action, href, 'button secondary') : '<span class="esepa-status">Em breve</span>'}
</article>`).join('')}</div>`;

const socioeducationalPolicyDocuments = `<section class="section" id="documentos-politica-socioeducativa" aria-label="Documentos e diretrizes da política socioeducativa"><div class="wrap">${esepaDocuments([
  ['Plano Estadual de Atendimento Socioeducativo', 'Apresenta as diretrizes e os compromissos da política de atendimento socioeducativo do Pará.', official + '/plano-estadual-de-atendimento-socioeducativo/', 'Consultar o Plano Estadual'],
  ['Projeto Político-Pedagógico Institucional (PPI)', 'Reúne as diretrizes pedagógicas e orientações para o atendimento socioeducativo da Fundação.', official + '/ppi/', 'Acessar o PPI'],
  ['Marco Regulatório e Legislação Socioeducativa', 'Consulte leis, resoluções e demais normas da política socioeducativa.', page('esepa') + '#normas-esepa', 'Acessar legislação e normas'],
  ['FASEPA em Números', 'Consulte indicadores e experiências do atendimento socioeducativo no Pará.', 'https://tayssabeatriz.github.io/Projeto-FASEPA-site/indicadores-experiencias.html', 'Acessar indicadores']
])}</div></section>`;
const financeGroups = items => `<div class="finance-sections">${items.map(([title, description, actions]) => `<section class="finance-group"><h3>${esc(title)}</h3>${body(description)}<div class="finance-actions">${actions.map(([label,href])=>href ? link(label,href,'button') : `<button class="button" type="button" disabled>${esc(label)}</button>`).join('')}</div></section>`).join('')}</div>`;
const glossaryEntries = [
  // Adicione cada sigla como ['SIGLA', 'Significado'].
];
const glossaryLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const glossaryDirectory = `<div class="glossary-directory" data-glossary>
  <div class="card glossary-search-box">
    <label for="glossary-query">Pesquisar sigla ou significado</label>
    <input type="search" id="glossary-query" placeholder="Ex.: ECA, FASEPA, atendimento" autocomplete="off">
    <div class="glossary-alphabet" role="group" aria-label="Filtrar por letra">
      <button class="button" type="button" data-glossary-letter="" aria-pressed="true">Todas</button>
      ${glossaryLetters.map(letter=>`<button class="button" type="button" data-glossary-letter="${letter}" aria-pressed="false">${letter}</button>`).join('')}
    </div>
    <p class="glossary-count" role="status" data-glossary-status>${glossaryEntries.length ? `${glossaryEntries.length} siglas disponíveis.` : 'Nenhuma sigla cadastrada.'}</p>
  </div>
  ${glossaryLetters.filter(letter => glossaryEntries.some(([acronym]) => acronym.startsWith(letter))).map(letter => `<section class="glossary-letter" data-glossary-group><h2>${letter}</h2><dl>${glossaryEntries.filter(([acronym])=>acronym.startsWith(letter)).sort(([a],[b])=>a.localeCompare(b,'pt-BR')).map(([acronym,meaning])=>`<div class="glossary-entry" data-glossary-entry><dt>${esc(acronym)}</dt><dd>${esc(meaning)}</dd></div>`).join('')}</dl></section>`).join('')}
</div>`;

const contents = {
  index: ['Início', `<section class="hero"><div class="wrap hero-inner"><p class="hero-prototype">Protótipo para validação</p><h1><img src="assets/fasepa.png" alt="FASEPA — Fundação de Atendimento Socioeducativo do Pará"></h1>${searchForm()}</div></section>` +
    section('Sobre a FASEPA', `<div class="split"><div>${body('A FASEPA coordena as ações de socioeducação no Pará, promovendo direitos, escolarização e acompanhamento para adolescentes, jovens e suas famílias. Saiba como atuamos, conheça nossa equipe gestora e veja como funciona a rede de atendimento no estado.')}${link('Conhecer a Fundação', page('fundacao'), 'button secondary')}</div><div class="emblem" aria-hidden="true"></div></div>`) +
    section('Atalhos', grid([
      ['Servidor','Acesse contracheque, sistemas, normas e rotinas de trabalho.',page('servidor'),'user'],
      ['Contato','Encontre telefones, e-mails e canais diretos de setores e unidades.',page('fale-conosco'),'phone'],
      ['Formulários e Modelos de Documentos','Acesse formulários e modelos de papel timbrado institucional.',transparent,'forms'],
      ['Portarias e Atos Oficiais','Consulte portarias e atos publicados pela Fundação.',transparent+'atos-administrativos/','orders'],
      ['Concursos e PSS','Acompanhe editais abertos, inscrições, prazos e resultados.',page('concursos-pss'),'jobs'],
      ['Ouvidoria','Registre elogios, sugestões, reclamações ou denúncias.',page('ouvidoria'),'speech'],
      ['SIC (Informação ao Cidadão)','Peça informações públicas pela Lei de Acesso à Informação.',transparent,'info'],
      ['Protocolo e Processos','Veja orientações, fluxos e checklists para registrar e acompanhar.',page('protocolo'),'protocol'],
      ['Consulte seu processo','Acompanhe o andamento pelo número do protocolo (abre em nova aba)',page('protocolo')+'#consulta-protocolo','protocol',null,null,null,{newTab:true}]
    ],3)) + section('Para famílias e visitantes', body('Encontre informações gerais para familiares e visitantes e conheça como funciona o trabalho das unidades socioeducativas no Pará.') + grid([
      ['Guia da família e do visitante','Consulte informações gerais sobre o funcionamento da socioeducação, regras gerais de convivência e orientações institucionais para familiares e visitantes.',page('unidades')+'#familias',null,null,'Consultar orientações para familiares','(sujeito à validação da Diretoria)'],
      ['Unidades Socioeducativas (UASEs)','Conheça informações institucionais sobre as Unidades da FASEPA no Pará e sua organização.',page('unidades'),null,unitGallery,'Ver informações das unidades']
    ],2) + familyHelp,{id:'familias-visitantes'}) + newsSection + partnerSection],
  fundacao: ['A Fundação', intro('A Fundação', 'Conheça a Fundação de Atendimento Socioeducativo do Pará e os serviços que ela oferece.',link('Estrutura organizacional',page('estrutura'),'button')) +
    section('Sobre a FASEPA', `<div class="split"><div>${body('A Fundação atua no atendimento socioeducativo e na articulação de políticas públicas em todo o Pará.')}${link('Informações institucionais',page('sobre-fasepa'),'button secondary')}</div><div class="emblem" aria-hidden="true"></div></div>`) +
    section('Legislação e referências', `<div class="cards cols-4">
      <article class="card">
        <h3>ECA</h3>
        <p>Estatuto da Criança e do Adolescente</p>
        <div class="section-nav">
          ${link('ECA', 'https://www.planalto.gov.br/ccivil_03/leis/l8069.htm', 'button')}
        </div>
      </article>
      <article class="card">
        <h3>ECA Digital</h3>
        <p>Estatuto Digital da Criança e do Adolescente</p>
        <div class="section-nav">
          ${link('ECA Digital', 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15211.htm', 'button')}
        </div>
      </article>
      <article class="card">
        <h3>SINASE</h3>
        <p>Sistema Nacional de Atendimento Socioeducativo</p>
        <div class="section-nav">
          ${link('Consultar a Lei do SINASE', 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12594.htm', 'button')}
        </div>
      </article>
      ${card(['Memória da socioeducação','Publicações e recursos da escola.',page('esepa')+'#acervo'])}
    </div>`, {id:'legislacao-socioeducativa',soft:true}) +
    section('Unidades de Atendimento',grid([['Rede de unidades','Consulte as modalidades e a rede no Pará.',page('unidades')],['Estrutura organizacional','Conheça as áreas e setores da Fundação.',page('estrutura')]],2)) +
    `<section class="section soft" id="siglas"><div class="wrap"><div class="card">
      <h2>Dicionário de siglas</h2>
      <p>siglas usadas pela Fundação e pela rede de atendimento socioeducativo.</p>
      ${link('Consultar dicionário', page('dicionario-de-siglas'), 'button')}
    </div></div></section>` + newsSection],
  'dicionario-de-siglas': ['Dicionário de Siglas',
    intro('Dicionário de Siglas', 'Consulte o significado das siglas usadas pela Fundação e pela rede de atendimento socioeducativo.') +
    `<section class="section soft"><div class="wrap">${glossaryDirectory}</div></section>`],
  'sobre-fasepa': ['Sobre a FASEPA',
    intro('Sobre a FASEPA', 'Conheça a trajetória, os princípios institucionais e as áreas de atuação da Fundação de Atendimento Socioeducativo do Pará.') +
    section('História e Evolução Institucional', `<div class="cards cols-4">${[
      ['1967 — FBESP', 'Criação da Fundação do Bem-Estar Social do Pará, voltada à assistência social.'],
      ['1993 — FUNCAP', 'Instituição da Fundação da Criança e do Adolescente do Pará, dedicada à proteção de crianças, adolescentes e suas famílias.'],
      ['2011 — FASEPA', 'A Fundação passa a atuar com a denominação atual, com foco na política estadual de socioeducação.']
    ].map(card).join('')}<article class="card">
      <h3>2025 — Reestruturação institucional</h3>
      <p>Avanços na organização da Fundação e na integração da socioeducação às políticas públicas, conforme relatório de gestão.</p>
      <div class="section-nav">${link('Consultar lei', 'https://ioepa.com.br/pages/2025/10/21/2025.10.21.DOE_4.pdf', 'button')}</div>
    </article></div>`) +
    section('Identidade Institucional', `<div class="cards">${[
      ['Missão', ['Coordenar a política estadual de atendimento socioeducativo.', 'Executar as medidas de privação e restrição de liberdade para integração social do adolescente.']],
      ['Visão', ['Ser reconhecida como uma instituição de excelência na coordenação da política de atendimento socioeducativo.', 'Ser reconhecida pela excelência na execução das medidas de privação e restrição de liberdade a adolescentes.']],
      ['Valores', ['Respeito', 'Compromisso', 'Eficiência', 'Integração', 'Transparência', 'Ética', 'Justiça', 'Humanidade', 'Inovação']]
    ].map(([title, items]) => `<article class="card identity-card"><h3>${esc(title)}</h3><ul>${items.map(item => `<li>${esc(item)}</li>`).join('')}</ul></article>`).join('')}</div>` + link('Consultar a Carta de Serviços', carta, 'button secondary'), {soft:true}) +
    section('Eixos do SINASE', grid([
      ['Suporte institucional e pedagógico', 'Orientação das práticas socioeducativas e apoio à atuação das equipes.'],
      ['Diversidade étnico-racial e orientação sexual', 'Respeito à diversidade e enfrentamento da discriminação.'],
      ['Educação', 'Acesso à escolarização e continuidade da trajetória educacional.'],
      ['Esporte, cultura e lazer', 'Acesso a atividades culturais, recreativas e esportivas.'],
      ['Saúde', 'Articulação dos cuidados com a rede pública de saúde.'],
      ['Abordagem familiar e comunitária', 'Fortalecimento dos vínculos familiares e comunitários.'],
      ['Profissionalização', 'Formação profissional e oportunidades de preparação para o trabalho.'],
      ['Segurança', 'Ações para promover condições seguras no atendimento.']
    ],4) + link('Consultar o Relatório de Gestão', managementReport, 'button secondary')) +
    section('Apoio aos Municípios', body('A FASEPA oferece apoio técnico aos municípios paraenses no planejamento e acompanhamento do atendimento socioeducativo.') +
      link('Conhecer o Apoio aos Municípios', official + '/apoio-aos-municipios/', 'button'), {id:'apoio-municipios',soft:true}) +
    section('Medalha da Socioeducação', body('Conheça a honraria que reconhece as contribuições de profissionais e instituições parceiras para a socioeducação no Pará.') +
      link('Conhecer a Medalha da Socioeducação', official + '/medalha-de-honra-ao-merito-na-socioeducacao/', 'button'), {id:'medalha-socioeducacao'})],
  estrutura: ['Estrutura organizacional', intro('Estrutura organizacional','Conheça as áreas, diretorias e setores da FASEPA.',link('Setores e contatos','#setores-gestores','button secondary')) +
    section('Organograma', organogram, {id:'organograma'}) +
    section('Setores, gestores e contatos', departmentDirectory, {id:'setores-gestores',soft:true}) +
    section('Comissões', grid([
      ['Comissão Interinstitucional do SINASE', 'Consulte informações sobre a atuação da Comissão Interinstitucional do SINASE.', page('comissao-sinase')]
    ],3), {id:'comissoes'})],
  'comissao-sinase': ['Comissão Interinstitucional do SINASE',
    intro('Comissão Interinstitucional do SINASE', 'A Comissão SINASE atua na articulação e no acompanhamento de iniciativas relacionadas à implementação do Sistema Nacional de Atendimento Socioeducativo (SINASE), reunindo diferentes áreas e instituições em torno de temas da política socioeducativa.') +
    section('Atuação da Comissão', body('As informações sobre a atuação da Comissão, suas subcomissões e grupos de trabalho, incluindo a Central de Vagas e o atendimento pós-medida, serão publicadas após validação da coordenação.') +
      grid([
        ['Atuação da Comissão SINASE', 'Acompanhe as iniciativas de implementação do sistema socioeducativo.'],
        ['Subcomissões e grupos de trabalho', 'Informações sobre as frentes de trabalho da Comissão.'],
        ['Documentos e registros de atividades', 'Consulte as informações disponibilizadas no portal oficial.']
      ]) + link('Consultar a Comissão Interinstitucional do SINASE', transparent + 'comissao-interinstitucional-do-sinase/', 'button'), {id:'comissao-sinase',soft:true}) +
    section('Política Socioeducativa', grid([
      ['Documentos e diretrizes', 'Consulte o Plano Estadual, o PPI e as normas da socioeducação.', page('politica-socioeducativa')],
      ['Estrutura Organizacional', 'Consulte as comissões da Fundação.', page('estrutura') + '#comissoes']
    ],2))],
  gabinete: ['Gabinete da Presidência',
    intro('Gabinete da Presidência', 'Conheça a atuação do Gabinete, as atividades de articulação institucional e os documentos relacionados à política socioeducativa.',
      link('Voltar à Estrutura Organizacional', page('estrutura') + '#' + gabineteContact.id, 'button secondary')) +
    section('Sobre o Gabinete', body('O Gabinete da Presidência é responsável pelo assessoramento direto ao Presidente da FASEPA e pelo apoio à coordenação institucional da Fundação. Atua na articulação com órgãos públicos, instituições parceiras e demais integrantes do Sistema de Garantia de Direitos, além de acompanhar assuntos estratégicos relacionados à política de atendimento socioeducativo no Pará.')) +
    section('Conheça a equipe', body('Conheça os responsáveis pela condução e pelo assessoramento das atividades do Gabinete da Presidência.') + `<div class="cards">
      <article class="card"><h3>Presidente da FASEPA</h3><p>Informações em atualização.</p></article>
      <article class="card">
      <h3>Chefia de Gabinete</h3>
      ${body(gabineteContact.manager + ' — ' + gabineteContact.role)}
      <address>
        Telefone ${link(gabineteContact.phone, 'tel:+55' + gabineteContact.phone.replace(/\D/g, ''))}<br>
        E-mail ${link(gabineteContact.email, 'mailto:' + gabineteContact.email)}
      </address>
      </article>
      <article class="card"><h3>Assessoria da Presidência</h3><p>Informações em atualização.</p></article>
    </div>`, {id:'contato-gabinete',soft:true}) +
    section('O que faz o Gabinete da Presidência?', `<ul>
      <li>Assessorar o Presidente nos assuntos relacionados à gestão institucional.</li>
      <li>Apoiar a articulação da FASEPA com órgãos públicos e instituições parceiras.</li>
      <li>Acompanhar pautas e ações relacionadas à política de atendimento socioeducativo.</li>
      <li>Apoiar a articulação institucional da Comissão de Acompanhamento e Implementação do SINASE.</li>
      <li>Acompanhar reuniões, compromissos e iniciativas institucionais.</li>
    </ul><div class="card"><h3>Precisa falar com uma diretoria ou setor específico?</h3>
      <p>Para encaminhar sua demanda ao setor responsável, consulte os contatos e as orientações de atendimento disponíveis no portal.</p>
      ${link('Consultar os canais de atendimento', page('fale-conosco'), 'button')}
    </div>`) +
    socioeducationalPolicyDocuments +
    section('Relatórios e informações institucionais', esepaDocuments([
      ['Relatórios e documentos de gestão', 'Acesse os relatórios anuais e outros documentos institucionais da FASEPA.', page('transparencia') + '#governanca', 'Consultar relatórios e documentos de gestão'],
      ['Termos de cooperação e parcerias', 'Consulte os instrumentos de cooperação e as parcerias institucionais.', transparent + 'convenios/', 'Consultar parcerias e instrumentos de cooperação']
    ]), {soft:true}) +
    section('Ações e atividades nas unidades socioeducativas',
      body('A FASEPA desenvolve ações de escolarização, saúde, cultura e qualificação profissional nas unidades socioeducativas da capital e do interior do Pará.') +
      link('Acompanhar notícias e ações da FASEPA', page('noticias'), 'button')) +
    section('Indicadores do atendimento socioeducativo',
      body('O painel reunirá dados sobre escolarização, cursos de qualificação profissional e oportunidades de estágio. As informações serão divulgadas de forma agrupada e sem identificação individual dos adolescentes, respeitando a proteção de dados e o sigilo.') +
      body('Painel em preparação.'), {soft:true})],
  'politica-socioeducativa': ['Política Socioeducativa',
    intro('Política Socioeducativa', 'Conheça as diretrizes que orientam o atendimento socioeducativo no Pará e consulte os documentos de referência da FASEPA.') +
    socioeducationalPolicyDocuments],
  unidades: ['Unidades de Atendimento Socioeducativo', intro('Unidades de Atendimento Socioeducativo','Conheça a rede estadual de atendimento e encontre informações para famílias e visitantes.') +
    section('O que é uma UASE?',body('As Unidades de Atendimento Socioeducativo integram a rede estadual de atendimento socioeducativo no Pará.')+`<p>${link('Consultar o mapa oficial das unidades',official+'/unidades-de-atendimento-socioeducativo-no-para/','button')}</p>`) +
    section('Como funciona o atendimento',uaseOrganogram,{id:'como-funciona-atendimento',soft:true}) +
    section('Guia da família e do visitante',body('Consulte a unidade responsável para confirmar os horários, documentos e orientações de visita.') + grid([['Consultar informações e contatos','Consulte os setores e contatos da FASEPA.','https://tayssabeatriz.github.io/Projeto-FASEPA-site/estrutura.html'],['Conhecer uma UASE','Veja onde encontrar orientações e informações de atendimento.',page('unidade')]],2),{id:'familias'}) +
    section('Documentos e orientações',grid([['Legislação e atos normativos','Consulte as portarias e orientações institucionais.',transparent+'legislacao-e-atos-normativos/']],2),{soft:true})+newsSection],
  unidade: ['Página de uma UASE',intro('Unidade socioeducativa','Informações de atendimento e contato de uma Unidade de Atendimento Socioeducativo.',link('Voltar para a rede de unidades',page('unidades'),'button secondary')) +
    section('Informações da unidade',grid([['Modalidade','Consulte a ficha da unidade na rede oficial.'],['Município','Localize a unidade no mapa oficial.',structure],['Contato e horário','Confirme as informações com a unidade responsável.',structure]])) +
    section('Opções úteis',grid([['Guia da família e do visitante','Orientações de visita e atendimento.',page('unidades')+'#familias'],['Ações e atividades','Veja publicações sobre o atendimento.',page('noticias')],['Ouvidoria','Consulte os canais de manifestação.',page('ouvidoria')]]),{soft:true}) + newsSection],
  esepa: ['Escola da Socioeducação', intro(
    'ESEPA — Escola Estadual da Socioeducação do Estado do Pará',
    'A ESEPA realiza a formação continuada de trabalhadores do atendimento socioeducativo, coordena pesquisas científicas e estágios e preserva a memória e o acervo da socioeducação no Pará, em consonância com o SINASE, o CONANDA e a ENDICA.',
    `<div class="esepa-actions">${esepaActions.map(esepaPending).join('')}</div>`
  ) +
    section('Quem Somos',
      body('A Escola Estadual da Socioeducação do Estado do Pará (ESEPA) tem como atividade-fim a qualificação permanente de servidores, gestores e parceiros que atuam na socioeducação paraense, nas modalidades presencial, semipresencial, on-line e a distância.') +
      body('Nossa atuação é guiada pelos direitos humanos, pela proteção integral, pela abordagem interseccional e intercultural voltada às especificidades da Amazônia paraense e pelo respeito à Lei Geral de Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018).') +
      body('Além da sede em Belém, o Regimento Interno prevê a futura descentralização da escola, com a implantação progressiva de Subdireções Regionais e Núcleos Regionais Estratégicos (NREs) nas regiões de integração Guajará, Carajás e Baixo Amazonas.') +
      '<p><em>Em fase de planejamento e implantação gradual pela FASEPA.</em></p>',
      {id:'escola',soft:true}) +
    section('Serviços e Fluxos', carousel('esepa-servicos-carrossel', 'Serviços da ESEPA', [
      ['formacao', 'Formação Continuada (NUFOP)', 'Planeja e oferta cursos, oficinas, seminários, fóruns e trilhas de formação inicial e continuada para os operadores do sistema socioeducativo.', 'Como participar', [
        ['Escolha o curso', 'Veja as turmas abertas, as datas e quem pode participar.'],
        ['Faça sua inscrição', 'Preencha o formulário on-line dentro do prazo.'],
        ['Conclua e receba seu certificado', 'Após cumprir a frequência e as atividades, sua participação é validada pela ESEPA para emissão do certificado e registro funcional.']
      ]],
      ['pesquisa', 'Pesquisa Científica (NPE)', 'Acompanha e orienta pesquisas sobre medidas socioeducativas em meio fechado e meio aberto, incluindo articulação com o SUAS, em diálogo com universidades e instituições de ensino e pesquisa.', 'Como solicitar autorização de pesquisa', [
        ['Separe os documentos', 'Reúna o projeto de pesquisa, o formulário de requisição, o documento pessoal, o comprovante de residência e a declaração da instituição de ensino. Se a pesquisa envolver adolescentes ou dados sigilosos, inclua a carta dirigida ao juiz da comarca.'],
        ['Envie o pedido', 'Confirme com a ESEPA o canal de envio da documentação para análise técnica e autorização judicial, quando necessária.'],
        ['Realize a pesquisa', 'Após a aprovação, você recebe a carta de apresentação para iniciar o estudo na unidade ou no serviço indicado.'],
        ['Entregue o resultado', 'Ao concluir, envie uma cópia do trabalho para o acervo da escola e agende a devolutiva institucional.']
      ]],
      ['estagio-esepa', 'Estágio Curricular e Extensão (NPE)', 'Gerencia o ingresso, o acompanhamento e as visitas de estagiários, bolsistas e estudantes de extensão em articulação com instituições de ensino, convênios ou termos de cooperação.', 'Como solicitar estágio ou extensão', [
        ['Formalize o vínculo', 'A instituição de ensino e a ESEPA alinham o plano de atividades, os requisitos legais e o Termo de Compromisso, com autorização judicial quando houver convivência com adolescentes.'],
        ['Agende a ida à unidade', 'Combine com antecedência o dia e o horário das visitas e atividades, de acordo com a rotina do serviço.'],
        ['Cumpra o acompanhamento', 'Realize as atividades com acompanhamento técnico e respeito às regras de proteção de adolescentes.']
      ]],
      ['facilitadores-esepa', 'Banco de Talentos / Facilitadores (NUFOP)', 'Espaço para mapeamento de servidores e profissionais qualificados interessados em atuar como facilitadores, docentes ou instrutores nas formações da ESEPA.', 'Como funciona o cadastro de facilitadores', [
        ['Manifeste seu interesse', 'Preencha o cadastro informando sua área de atuação, experiência e formação.'],
        ['Envie seus comprovantes', 'Apresente a documentação exigida, como Currículo Lattes, ORCID e diplomas.'],
        ['Aguarde a validação', 'O NUFOP avalia o perfil conforme os critérios da escola, as regras de parcerias e convênios e eventuais exigências de credenciamento.']
      ]]
    ].map(esepaFlow).concat(`<article class="card esepa-flow" id="acervo">
      <h3>Acervo Digital e Memória</h3>
      ${body('Espaço destinado a estudos, artigos científicos, relatórios de pesquisas concluídas e registros da memória da socioeducação no Pará.')}
      ${body('Acervo em organização pelo NUPDAM.')}
      ${esepaPending('Acessar acervo')}
    </article>`).map(card => `<div class="esepa-carousel-item">${card}</div>`), 'Serviço anterior', 'Próximo serviço'), {id:'servicos-esepa'}) +
    section('Oportunidades e Destaques Institucionais',
      '<div class="esepa-opportunities-layout"><div><h3>Seja Nosso Parceiro</h3>' +
      body('Universidades, escolas de governo, centros de pesquisa, órgãos do Sistema de Garantia de Direitos e organizações da sociedade civil podem propor termos de cooperação técnica, convênios, cursos e pesquisas conjuntas com a ESEPA.') +
      '<img class="esepa-partnership-illustration" src="assets/esepa-aperto-de-maos.png" alt="" loading="lazy" decoding="async">' +
      link('Entrar em contato', '#contatos-esepa', 'button') +
      '</div><div><h3>Documentos Estratégicos</h3>' + esepaDocuments([
        ['Projeto Político-Pedagógico (PPP)', 'Construção coletiva com participação dos setores e da comunidade socioeducativa.'],
        ['Cooperação Técnica com o TJPA', 'Articulação formativa voltada a práticas restaurativas e à resolução pacífica de conflitos. Consulte o extrato do Acordo nº 057/2024-TJPA.', 'https://www.ioepa.com.br/arquivos/2024/2024.10.04.DOE.pdf#page=112', 'Ver extrato em PDF']
      ], true) + '</div></div>', {id:'oportunidades-esepa'}) +
    '<section class="section soft" aria-label="Estrutura, documentos e normas da ESEPA"><div class="wrap esepa-expandable-group">' +
    esepaExpandable('nucleos-esepa', 'Estrutura Técnico-Operativa',
      'Núcleos e Secretaria responsáveis pela gestão pedagógica, científica, documental e administrativa.', grid([
          ['NUFOP — Núcleo de Formação e Pluridiversidade', 'Organiza e executa a formação continuada, os planos de curso, a seleção e o banco de docentes e a avaliação das ações formativas. Atua com o GAEP nas temáticas de sexo, raça, credo, anticapacitismo e identidade de gênero na socioeducação amazônica.'],
          ['NPE — Núcleo de Estudos, Pesquisa e Estágios', 'Coordena a autorização e o acompanhamento de pesquisas, estágios e extensão. Apoia a articulação editorial e a proposição de Comitê de Ética em Pesquisa (CEP/CONEP).'],
          ['NUPDAM — Núcleo de Publicação, Documentação, Acervos e Memória', 'Cuida de publicações conforme as normas ABNT, do acervo, da hemeroteca digital e da memória institucional. Atua com a SECAD na certificação, nos históricos e na validação de comprovantes de capacitação.'],
          ['SECAD — Secretaria Administrativa', 'Presta apoio técnico, operacional e logístico, organiza o atendimento, controla documentos e processos internos, recebe requerimentos e acompanha a certificação e a diplomação com o NUPDAM.']
        ], 2)) +
    esepaExpandable('legislacao-esepa', 'Legislação e Regimento Interno', 'Consulte e baixe os marcos normativos que fundamentam a ESEPA.', esepaDocuments([
      ['Regimento Interno da ESEPA (Resolução nº 001/2026)', 'Organização interna, competências dos núcleos e funcionamento da escola.', official+'/wp-content/uploads/2026/02/Regimento-Interno-Escola-da-Socioeducacao.pdf', 'Baixar PDF'],
      ['Decreto Estadual nº 4.421/2025', 'Institui a ESEPA no âmbito da FASEPA.', 'https://bancodeleis.alepa.pa.gov.br/arquivos/lei4421_2025_39685.pdf', 'Baixar PDF'],
      ['Decreto do Comitê Gestor da ESEPA', 'Consulte o ato de nomeação dos integrantes do Comitê Gestor no Diário Oficial.', 'https://www.ioepa.com.br/pages/2025/2025.03.18.DOE.pdf#page=4', 'Baixar PDF']
    ], true)) +
    esepaExpandable('requerimentos-esepa', 'Modelos de Requerimentos em PDF para Protocolo',
      'Encontre modelos para solicitações, parcerias e entrega de resultados de pesquisa.',
      '<h3>Requerimentos e solicitações do público externo e servidores</h3>' + esepaDocuments([
        ['Requerimento de Autorização de Pesquisa Científica (NPE)', 'Modelo para solicitar autorização de pesquisa em meio fechado ou aberto, reunindo dados do pesquisador, do projeto e da instituição de ensino.'],
        ['Modelo de Carta ao Juiz da Comarca (NPE)', 'Minuta para pesquisas com adolescentes como público-alvo ou que envolvam acesso a dados sigilosos.'],
        ['Requerimento de Estágio Curricular ou Extensão / Termo de Compromisso (NPE)', 'Base documental para formalizar parcerias acadêmicas, alinhar o plano de atividades e combinar visitas técnicas.'],
        ['Requerimento de Certificação, Declaração, Histórico ou Validação de Capacitação (SECAD)', 'Modelo para solicitar comprovantes e históricos ou submeter certificados externos para análise e validação.'],
        ['Requerimento Geral à Secretaria Administrativa / Direção (SECAD)', 'Modelo para encaminhar solicitações, documentos ou processos administrativos à ESEPA.']
      ], true) +
      '<h3 class="esepa-subheading">Modelos de apoio a parcerias, cursos e docentes/facilitadores</h3>' + esepaDocuments([
        ['Proposta de Parceria ou Cooperação Técnica', 'Roteiro inicial para instituições apresentarem propostas de cooperação com a ESEPA.'],
        ['Ficha de Cadastro Docente ou Facilitador (NUFOP)', 'Registro de dados de perfil e comprovações, como Currículo Lattes, ORCID e diplomas.']
      ], true) +
      '<h3 class="esepa-subheading">Entrega de resultado e devolutiva de pesquisa</h3>' + esepaDocuments([
        ['Termo de Entrega de Pesquisa e Devolutiva (NPE / SECAD / NUPDAM)', 'Registro para enviar a versão final do estudo ao acervo e agendar a devolutiva institucional.']
      ], true)) +
    esepaExpandable('normas-esepa', 'Normas de Referência do Sistema Socioeducativo',
      'Consulte leis, resoluções e outros atos de referência para o atendimento socioeducativo.', esepaDocuments([
      ['Resolução do CONANDA (nº 244/2024)', '', 'https://www.in.gov.br/en/web/dou/-/resolucao-n-244-de-26-de-fevereiro-de-2024-546835277', 'Ver texto oficial'],
      ['Resolução do CONANDA (nº 119/2006)', '', 'https://portal.angra.rj.gov.br/downloads/SAS/sinase/resolucao_conanda_n119_2006_sinase.pdf', 'Ver texto oficial'],
      ['Portaria nº 549/2023', ''],
      ['Decreto nº 3.186/2023', ''],
      ['Lei do SINASE (Lei nº 12.594/2012)', '', 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12594.htm', 'Ver texto oficial']
    ], true)) + '</div></section>' +
    section('Plataformas Externas', body('Atalhos para ambientes formativos e normativos de referência. Os links abrem em uma nova aba.') + grid([
      ['Plataforma Indica / ENDICA', '', 'https://mooc.endica.unb.br/'],
      ['Escola Nacional de Socioeducação (ENS)', '', 'https://ens.cursos.endica.unb.br/'],
      ['Escola Nacional de Administração Pública (ENAP)', '', 'https://www.enap.gov.br/'],
      ['Escola Virtual de Governo (EV.G)', '', 'https://www.escolavirtual.gov.br/'],
      ['Conselho Nacional dos Direitos da Criança e do Adolescente (CONANDA)', '', 'https://www.gov.br/mdh/pt-br/acesso-a-informacao/participacao-social/conselho-nacional-dos-direitos-da-crianca-e-do-adolescente-conanda/conanda'],
      ['Ministério dos Direitos Humanos e da Cidadania (MDHC)', '', 'https://www.gov.br/mdh/pt-br']
    ], 3), {id:'plataformas-esepa',soft:true}) +
    section('Contatos e Localização',
      body('A ESEPA funciona na Sede Administrativa da FASEPA.') +
      `<address>Rua dos Tamoios, nº 1592, Batista Campos, CEP 66030-373, Belém/PA<br>E-mail institucional ESEPA: ${link('esepa@fasepa.pa.gov.br', 'mailto:esepa@fasepa.pa.gov.br')}</address>`,
      {id:'contatos-esepa'}) + newsSection],
  'municipios-regioes': ['Municípios e Regiões',
    intro('Municípios e Regiões','Conheça o apoio da FASEPA à rede municipal e encontre informações sobre o atendimento socioeducativo no Pará.') +
    resourceSection('apoio-municipal','Apoio aos municípios',[
      ['Orientações aos municípios','Conheça a atuação da Fundação no apoio à política municipal de socioeducação.',managementReport+'#page=21'],
      ['Planos municipais','Consulte a referência de elaboração de planos de atendimento socioeducativo.',official+'/wp-content/uploads/2023/06/PLANO-MUNICIPAL-DE-ATENDIMENTO-SOCIOEDUCATIVO.pdf'],
      ['Encontros regionais','Veja como municípios do Guajará, Marajó e Tocantins participaram do encontro regional.',newsLink('encontro-regional-guajara-marajo-tocantins')]
    ],true) +
    resourceSection('rede-regional','Rede estadual de atendimento',[
      ['Unidades e modalidades','Conheça as modalidades e as orientações para famílias e visitantes.',page('unidades')],
      ['Mapa e relação de unidades','Consulte a distribuição das unidades por município.',official+'/unidades-de-atendimento-socioeducativo-no-para/'],
      ['Atendimento pós-medida','Conheça o programa de acompanhamento nos municípios.',newsLink('programa-pos-medida')]
    ])],
  'producoes-tecnicas': ['Artigos, Pesquisas e Produções Técnicas',
    intro('Artigos, Pesquisas e Produções Técnicas','Encontre publicações institucionais e caminhos para pesquisa em socioeducação.') +
    resourceSection('publicacoes-tecnicas','Publicações e referências',[
      ['Relatório de gestão','Consulte ações, resultados e dados institucionais da FASEPA.',managementReport],
      ['Plano Estadual de Atendimento Socioeducativo','Consulte o plano e os documentos relacionados.',official+'/plano-estadual-de-atendimento-socioeducativo/'],
      ['Atos e notas técnicas','Consulte os documentos normativos publicados pela Fundação.',transparent+'atos-administrativos/']
    ],true) +
    resourceSection('pesquisa-e-acervo','Pesquisa e acervo da ESEPA',[
      ['Autorização de pesquisa','Veja o fluxo de orientação para preparar e encaminhar a solicitação.',page('esepa')+'#pesquisa'],
      ['Acervo e memória','Acesse referências e consulte a ESEPA sobre artigos e demais materiais disponíveis.',page('esepa')+'#acervo']
    ])],
  'indicadores-experiencias': ['Indicadores e Experiências',
    intro('Indicadores e Experiências','Acompanhe os resultados da política socioeducativa e conheça experiências publicadas pela Fundação.') +
    resourceSection('indicadores','Indicadores e relatórios',[
      ['Indicadores de atendimento','Consulte as metas e os resultados no relatório de gestão.',managementReport+'#page=147'],
      ['Relatório de gestão de 2025','Acesse o documento completo com o contexto de cada indicador.',managementReport],
      ['Prestação de contas','Confira onde a Fundação publica informações de governança e prestação de contas.',page('transparencia')+'#governanca']
    ],true) +
    resourceSection('experiencias','Experiências na socioeducação',[
      ['Articulação regional','Leia sobre o encontro de municípios para discutir o atendimento socioeducativo.',newsLink('encontro-regional-guajara-marajo-tocantins')],
      ['Acompanhamento pós-medida','Conheça a articulação para ampliar oportunidades após o cumprimento da medida.',newsLink('programa-pos-medida')],
      ['Formação profissional','Conheça uma iniciativa de formação da ESEPA.',newsLink('esepa-inicia-primeira-turma-de-formacao-em-seguranca-socioeducativa')]
    ])],
  'documentos-servidor': ['Documentos do Servidor',
    intro('Documentos do Servidor','Acesse formulários, portarias e normas relacionados à rotina dos servidores da FASEPA.') +
    sectionLinks('Seções de documentos do servidor',[['Formulários','formularios'],['Portarias','portarias'],['Legislação e normas','legislacao-normas']]) +
    resourceSection('formularios','Formulários',[
      ['Requerimentos e documentos','Filtre as orientações e os canais de Protocolo pelo seu perfil.',page('protocolo')+'#requerimentos-protocolo'],
      ['Remoção de servidor','Consulte os formulários e orientações oficiais sobre movimentação.',official+'/pedido-de-remocao-de-servidores/'],
      ['Diárias e passagens','Acesse os recursos de orientação para deslocamentos a serviço.',staff]
    ],true) +
    resourceSection('portarias','Portarias',[
      ['Atos administrativos','Consulte a relação institucional de portarias e outros atos publicados.',transparent+'atos-administrativos/'],
      ['Comunicados e orientações','Consulte as publicações do Portal do Servidor.',staff]
    ]) +
    resourceSection('legislacao-normas','Legislação e Normas',[
      ['Legislação e atos normativos','Consulte a legislação institucional e da socioeducação.',transparent+'legislacao-e-atos-normativos/'],
      ['Rotina do servidor','Encontre serviços e orientações de trabalho.',page('servidor')+'#rotina-servidor']
    ],true)],
  'concursos-pss': ['Concursos e PSS',
    intro('Concursos e PSS','Encontre editais, resultados e orientações para concursos públicos e processos seletivos simplificados da FASEPA.') +
    sectionLinks('Seções de concursos e PSS',[['Editais','editais'],['Resultados','resultados'],['Orientações de ingresso','orientacoes-ingresso']]) +
    resourceSection('editais','Editais em andamento',[
      ['Consultar publicações oficiais','Confira as datas, a situação do processo e eventuais retificações diretamente na publicação do edital.']
    ],true) +
    resourceSection('resultados','Histórico de Concurso e PSS',[
      ['Concursos públicos (encerrados)','Consulte o resultado final disponível na página oficial, incluindo o concurso C-219/FASEPA de 2023.',concursos],
      ['Processos seletivos simplificados (encerrados)','Use a tabela oficial para localizar o processo pelo número, ano ou descrição.',concursos]
    ]) +
    resourceSection('orientacoes-ingresso','Requisitos e Orientações de ingresso',[
      ['Leia o edital do processo','Confira os requisitos, os prazos e os documentos exigidos no edital da seleção.',concursos],
      ['Acompanhe convocações','Consulte as publicações oficiais para verificar as instruções aplicáveis à sua convocação.',concursos],
      ['Fale com a FASEPA','Encontre o canal para esclarecer dúvidas sobre documentos e encaminhamento.',page('fale-conosco')]
    ],true)],
  'guias-transparencia': ['Guias de Leitura e Linguagem Simples',
    intro('Guias de Leitura e Linguagem Simples','Use estes atalhos para localizar informações e entender os termos mais comuns do Portal da Transparência.') +
    resourceSection('como-encontrar','Onde encontrar cada informação',[
      ['Prestação de contas e governança','Procure relatórios de gestão, prestações de contas e auditorias.',page('transparencia')+'#governanca'],
      ['Orçamento e despesas','Consulte os registros de receitas, gastos, contratos e licitações.',page('transparencia')+'#orcamento'],
      ['Pedidos de informação','Se o dado não estiver publicado, consulte o Serviço de Informação ao Cidadão.',official+'/sic/']
    ],true) +
    section('Termos em linguagem simples',`<dl class="glossary"><dt>Receita</dt><dd>Recursos que ingressam nos cofres públicos.</dd><dt>Despesa</dt><dd>Gasto público registrado para manter serviços ou executar ações.</dd><dt>Licitação</dt><dd>Processo de seleção para compras e contratações públicas.</dd></dl><p>${link('Consultar perguntas frequentes da Transparência',faq,'button secondary')}</p>`,{id:'termos-transparencia',className:'resource-section'})],
  'carta-de-servicos': ['Serviços',
    intro('Serviços','Encontre o canal adequado para consultar processos, registrar manifestações ou solicitar informações públicas.') +
    resourceSection('servicos-ao-cidadao','Serviços ao cidadão',[
      ['Carta de Serviços ao Usuário','Consulte a Carta de Serviços ao Usuário no Portal da Transparência.',transparent],
      ['Apoio às Atividades Acadêmicas','Consulte os serviços e orientações da Escola da Socioeducação.',page('esepa')],
      ['Famílias e Visitantes','Encontre orientações para familiares e visitantes das unidades.',page('unidades')+'#familias'],
      ['Concursos Públicos e Processos Seletivos','Consulte editais, resultados e orientações de ingresso.',page('concursos-pss')],
      ['Ouvidoria','Saiba como registrar sugestões, reclamações, denúncias ou elogios.',page('ouvidoria')],
      ['Protocolo','Veja como encaminhar documentos e acompanhar seu processo.',page('protocolo')],
      ['Perguntas Frequentes','Encontre respostas para as dúvidas mais comuns sobre os serviços da FASEPA.',faq]
    ],true)],
  noticias: ['Notícias e Imprensa',newsDesk +
    section('Notas e Comunicados Oficiais', body('Esclarecimentos, notas oficiais da Presidência, avisos à sociedade e comunicados institucionais.') +
      link('Ver publicações da FASEPA', newsPortal, 'button'), {id:'comunicados-oficiais',soft:true}) +
    section('Notas de Pesar', body('Publicação respeitosa de notas de falecimento.'), {id:'notas-de-pesar'}) +
    section('Sala de Imprensa', financeGroups([
      ['Fale com a Assessoria de Comunicação', 'Acesse o canal institucional da ASCOM.', [['Fale com a ASCOM', official + '/fale-com-a-ascom/']]],
      ['Releases e Press Kit para Download', 'Materiais de imprensa para consulta e download.', [['Em breve', null]]],
      ['Dicionário de Siglas', 'Siglas usadas pela Fundação e pela rede de atendimento socioeducativo.', [['Consultar dicionário', page('dicionario-de-siglas')]]]
    ]), {id:'assessoria-comunicacao',soft:true})],
  servidor: ['Servidor',intro('Servidor','Serviços, orientações e documentos para servidores da FASEPA.') +
    section('Acesso rápido',grid([
      ['Contracheque e Cédula C','Consulte seus comprovantes de rendimentos.','https://www.portaldoservidor.pa.gov.br/'],
      ['SISPATRI','Acesse o Sistema de Registro de Bens dos Agentes Públicos.','https://sispatri.sistemas.pa.gov.br/'],
      ['Webmail','Acesse os recursos de e-mail institucional.','https://webmail.fasepa.pa.gov.br/'],
      ['Formulários','Encontre modelos para solicitações internas.','https://tayssabeatriz.github.io/Projeto-FASEPA-site/documentos-servidor.html#formularios'],
      ['Portarias','Consulte atos e normas de interesse do servidor.',transparent+'legislacao-e-atos-normativos/'],
      ['Papel timbrado e modelos','Localize modelos de documentos institucionais.'],
      ['GDAS - Gratificação de desempenho de atividade socioeducativa','Consulte orientações sobre avaliação de desempenho.',gdas],
      ['Remoção','Consulte orientações sobre pedidos de remoção.',official+'/pedido-de-remocao-de-servidores/'],
      ['Diárias e passagens','Veja orientações sobre deslocamentos a serviço.',travelManual],
      ['Plantões das unidades','Acesse o modelo de escala de plantão em Excel.',shiftTemplate],
      ['Saúde e Telessaúde IASEP','Encontre canais de atendimento em saúde.',official+'/aplicativo-telessaude-iasep/'],
      ['Rede de Descontos','Consulte os descontos disponíveis para servidores estaduais.','https://www.seplad.pa.gov.br/rede-de-descontos/']
    ].map(([title,description,href = staff])=>[title,description,href]),4)) +
    section('Rotina do servidor',grid([['GDAS - Gratificação de desempenho de atividade socioeducativa','Consulte as regras e os processos de avaliação.',gdas],['Diárias e passagens','Veja as orientações de trabalho.',travelManual],['Plantão das unidades','Acesse o modelo de escala de plantão em Excel.',shiftTemplate]]),{id:'rotina-servidor',soft:true}) +
    section('Documentos e normas',grid([['RJU - Regime Jurídico Único','Consulte o Regime Jurídico Único no Diário Oficial do Estado.','https://ioepa.com.br/arquivos/1994/1994.01.24.DOE.pdf']],2)) +
    section('Políticas e apoio', `<div class="cards cols-2">
      <article class="card">
        <h3>Política de Estímulo à Comunicação Não Violenta (CNV)</h3>
        <p>Portaria nº 1.152/GAB/FASEPA (em breve)</p>
        <div class="section-nav">
          ${link('Cartilha de CNV (PDF) (em breve)', official + '/wp-content/uploads/2025/12/Cartilha-CNV-NGP_20251211_172434_0000.pdf', 'button')}
        </div>
      </article>
      <article class="card">
        <h3>Política de Prevenção e Enfrentamento ao Assédio Moral e Sexual no Ambiente de Trabalho</h3>
        <p>Portaria nº 1.153/2025/GAB/FASEPA (em breve)</p>
        <div class="section-nav">
          ${link('Cartilha de prevenção ao assédio (PDF)', official + '/wp-content/uploads/2026/06/Cartilha-Prevencao-Assedio-Sexual.pdf', 'button')}
          ${link('Fazer denúncia', 'https://docs.google.com/forms/d/e/1FAIpQLSfjylleXUHQ8F3lSkEAWGP-lEGEOnY_QMhOrvIMfVm8UuILyg/viewform', 'button')}
        </div>
      </article>
    </div>`, {id:'politicas-apoio',soft:true})],
  transparencia: ['Portal da Transparência',intro('Portal da Transparência','Consulte os dados públicos sobre governança, orçamento, contratações e gestão de pessoas.') +
    '<section class="section soft" aria-label="Informações financeiras, contratações e gestão"><div class="wrap esepa-expandable-group">' +
    esepaExpandable('orcamento', 'Receita, Despesa e Orçamento', 'Consulte receitas, despesas, remuneração e instrumentos de planejamento orçamentário.', financeGroups([
      ['Receitas Públicas', 'Consulte as receitas públicas da Fundação.', [['Consultar receitas', transparent + 'receitas/']]],
      ['Execução Orçamentária e Financeira', 'Empenhos, liquidações e pagamentos.', [['Consultar despesas', 'https://www.sistemas.pa.gov.br/portaltransparencia/despesas/publicas']]],
      ['Diárias e Passagens Concedidas', 'Consulte as despesas com diárias e passagens concedidas.', [['Consultar diárias e passagens', transparent + 'despesas-com-diarias-e-passagens/']]],
      ['Remuneração e Folha de Pagamento', 'Acesse informações sobre gratificação e despesas com pessoal.', [['GDAS', gdas], ['Folha de Pagamento', transparent + 'despesas-com-pessoal/']]],
      ['Orçamento Planejado', 'Consulte os instrumentos de planejamento orçamentário.', [['PPA', transparent + 'plano-plurianual-ppa/'], ['LDO', transparent + 'lei-de-diretrizes-orcamentarias-ldo/'], ['LOA', official + '/lei-orcamentaria-anual-loa/']]]
    ])) +
    esepaExpandable('licitacoes-contratos', 'Licitação, Contratos e Convênios', 'Consulte licitações, contratações, contratos e convênios da Fundação.', financeGroups([
      ['Licitações, Dispensas e Inexigibilidade', 'Editais, atas e homologações.', [['Consultar licitações', transparent + 'licitacoes/']]],
      ['PAC - Plano de Contratações Anuais', 'Consulte o planejamento anual de contratações.', [['Consultar PAC', transparent]]],
      ['Contratos', 'Contratos, termos aditivos e portarias de fiscais.', [['Consultar contratos', official + '/contratos/'], ['Portal de fiscal de contrato (em breve)', null]]],
      ['Convênios', 'Consulte os convênios da Fundação.', [['Consultar convênios', transparent + 'convenios/']]]
    ])) +
    esepaExpandable('governanca', 'Gestão, Contas e Patrimônio', 'Consulte relatórios de gestão, demonstrativos fiscais, bens públicos e auditorias externas.', financeGroups([
      ['Relatório de Desempenho de Gestão e Prestação de Contas', 'Acompanhe os relatórios institucionais e os resultados da gestão.', [['Consultar relatórios de gestão', transparent + 'relatorio-de-desempenho-de-gestao/']]],
      ['Demonstrativos Fiscais', 'Consulte os documentos de gestão fiscal e execução orçamentária.', [
        ['RGF - Relatório de Gestão Fiscal', transparent + 'relatorio-de-gestao-fiscal-rgf/'],
        ['RREO - Relatório Resumido de Execução Orçamentária', transparent + 'relatorio-resumido-de-execucao-orcamentaria-rreo/'],
        ['Balancete Financeiro Mensal', transparent + 'balancete-financeiro/'],
        ['Balanço Geral', transparent + 'balanco-geral/']
      ]],
      ['Patrimônio', 'Consulte as relações de bens públicos da Fundação.', [
        ['Bens Móveis', transparent + 'relacao-do-patrimonio-publico-moveis/'],
        ['Bens Imóveis', transparent + 'relacao-do-patrimonio-publico-imoveis/'],
        ['Frota Oficial (pendente)', null]
      ]],
      ['Auditorias Externas', 'Acesse as prestações de contas anuais e auditorias externas.', [['Consultar auditorias externas', transparent + 'prestacao-de-contas-anuais-e-auditorias-externas/']]]
    ])) +
    esepaExpandable('acesso-informacao', 'Acesso à Informação', 'Consulte a regulamentação da Lei de Acesso à Informação e os canais de atendimento do SIC.', financeGroups([
      ['Regulamentação da LAI', 'Normas federais e estaduais aplicáveis.', [['Consultar regulamentação', official + '/regulamentacao-da-lei-de-acesso-a-informacao/']]],
      ['SIC - Serviço de Informação ao Cidadão', 'Solicite informações públicas e acompanhe pedidos.', [['Acessar SIC', official + '/sic/']]]
    ])) + '</div></section>'],
  ouvidoria: ['Ouvidoria',intro('Ouvidoria','Envie manifestações sobre os serviços da FASEPA ou consulte os canais de atendimento.') +
    section('Como podemos ajudar?',grid([['Reclamação, denúncia, elogio ou sugestão','Consulte o canal de manifestação do Estado.',staff],['Informação pública','Solicite acesso a informações públicas da Fundação.',transparent],['Contatos da FASEPA','Encontre os canais institucionais.',page('fale-conosco')]])) +
    section('Passo a passo', ombudsmanFlow + link('Acessar orientações sobre o SIGO',staff,'button'), {id:'passo-a-passo-ouvidoria',soft:true}) +
    section('Requerimentos e documentos',grid([['Perguntas frequentes','Consulte dúvidas sobre manifestações e atendimento.','#faq-ouvidoria'],['Protocolo','Veja como encaminhar uma solicitação administrativa.',page('protocolo')]],2)) + ombudsmanFaq],
  protocolo: ['Protocolo',intro('Protocolo','Veja como protocolar uma solicitação e quais documentos reunir.') +
    section('Consulte seu processo',protocolLookup,{id:'consulta-protocolo',className:'protocol-lookup-section'}) +
    section('Como abrir um processo',protocolFlow,{id:'como-abrir-um-processo'}) +
    section('Requerimentos e documentos',protocolRequestPanel,{id:'requerimentos-protocolo',soft:true}) +
    protocolFaq +
    section('Atendimento',`<address>Rua dos Tamoios, nº 1592 – Batista Campos – CEP 66030-373<br>Segunda a sexta, das 8h às 16h<br>${link('(91) 3110-1100','tel:+559131101100')}<br>${link('protocolo@fasepa.pa.gov.br','mailto:protocolo@fasepa.pa.gov.br')}</address>`,{id:'atendimento-protocolo'})],
  'fale-conosco': ['Fale Conosco',intro('Fale Conosco','Encontre o canal adequado para atendimento ou acesso à informação.') +
    section('Contatos',grid([...contactLinks,['FAQ','Consulte as perguntas mais frequentes.',faq,'info'],['Telefone institucional','(91) 3110-1100','tel:+559131101100','phone'],['E-mail de protocolo','protocolo@fasepa.pa.gov.br','mailto:protocolo@fasepa.pa.gov.br','forms']],3))],
  pesquisa: ['Pesquisa',intro('Pesquisa na FASEPA','Busque nas páginas desta versão do portal.',searchForm())+
    `<section class="section"><div class="wrap"><h2>Resultados</h2><p id="search-status" role="status"></p><ul id="search-results" class="results"></ul><noscript>Ative o JavaScript para pesquisar ou use o menu de navegação.</noscript></div></section>`]
};

const menuGroups = [
  ['A Fundação', 'fundacao', [
    ['Quem Somos', page('fundacao')],
    ['Sobre a FASEPA', page('sobre-fasepa')],
    ['Estrutura Organizacional', page('estrutura')],
    ['Unidades de Atendimento Socioeducativo (UASE)', page('unidades')],
    ['Política Socioeducativa', page('politica-socioeducativa')],
    ['Acervo Técnico', page('esepa') + '#acervo'],
    ['Indicadores e Experiências', page('indicadores-experiencias')],
    ['Legislação Socioeducativa', page('fundacao') + '#legislacao-socioeducativa'],
    ['Dicionário de siglas', page('dicionario-de-siglas')]
  ]],
  ['Servidor', 'servidor'],
  ['Serviços', 'carta-de-servicos'],
  ['Escola da Socioeducação', 'esepa'],
  ['Transparência Pública', 'transparencia', [
    ['Receita, Despesa e Orçamento', page('transparencia') + '#orcamento'],
    ['Licitações, Contratos e Convênios', page('transparencia') + '#licitacoes-contratos'],
    ['Gestão, Contas e Patrimônio', page('transparencia') + '#governanca'],
    ['Lei de Acesso à Informação (LAI)', page('transparencia') + '#acesso-informacao'],
    ['Histórico de Concursos e PSS', page('concursos-pss') + '#resultados']
  ]],
  ['Notícias e imprensa', 'noticias', [
    ['Notícias', page('noticias')],
    ['Notas e Comunicados Oficiais', page('noticias') + '#comunicados-oficiais'],
    ['Notas de Pesar', page('noticias') + '#notas-de-pesar'],
    ['Sala de Imprensa', page('noticias') + '#assessoria-comunicacao']
  ]]
];
const dropdown = ([title,key,items], slug) => `<li><details class="nav-dropdown"><summary${key===slug?' class="nav-current"':''}>${esc(title)}</summary><ul>${items.map(([label,href,style])=>`<li>${!href ? `<button class="${style}" type="button" disabled>${esc(label)}</button>` : href===page(slug) ? navLink(label,slug,slug) : link(label,href,style)}</li>`).join('')}</ul></details></li>`;
const utilityBar = slug => `<div class="utility-bar"><div class="wrap utility-inner">
  <div class="floating-search${slug==='index'||slug==='pesquisa'?'':' is-visible'}"${slug==='index'||slug==='pesquisa'?' inert':''}><div class="wrap">${searchForm('consulta-fixa')}</div></div>
  <div class="utility-actions">
    ${link('SIC.PA', official + '/sic/', 'button')}
    ${link('E-mail', 'mailto:protocolo@fasepa.pa.gov.br', 'button')}
    ${link('Ouvidoria', page('ouvidoria'), 'button')}
    ${link('GDAS', page('servidor') + '#rotina-servidor', 'button')}
    ${link('Contatos', page('fale-conosco'), 'button')}
    ${link('PAE', pae, 'button')}
    <button class="button" type="button" disabled>Mapa do site (em breve)</button>
  </div>
</div></div>`;
const header = slug => `<header class="site-header">${utilityBar(slug)}<div class="wrap header-inner"><a class="brand" href="index.html" aria-label="FASEPA, início"><img src="assets/fasepa.png" alt="FASEPA"></a>
<button class="button mobile-menu-toggle" type="button" aria-controls="menu-lateral" aria-expanded="false" hidden><span class="mobile-menu-icon" aria-hidden="true"></span>Menu</button>
<div class="mobile-menu-backdrop" aria-hidden="true"></div>
<div class="mobile-drawer" id="menu-lateral">
  <div class="mobile-drawer-top"><strong id="titulo-menu-lateral">Menu</strong><button class="button mobile-menu-close" type="button" aria-label="Fechar menu">×</button></div>
<nav class="primary-nav" aria-label="Menu principal"><ul>
${menuGroups.map(([title,key,items])=>items ? dropdown([title,key,items],slug) : `<li>${navLink(title,key,slug)}</li>`).join('')}
</ul></nav></div></div></header>`;
function navLink(title, key, slug) {
  return `<a href="${page(key)}"${key===slug?' aria-current="page"':''}>${esc(title)}</a>`;
}
const footerLinks = (items) => `<ul>${items.map(([label,href])=>`<li>${link(label,href)}</li>`).join('')}</ul>`;
const socialIcons = {
  Instagram: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.5" cy="6.7" r="1.1" fill="currentColor"/>',
  Facebook: '<path fill="currentColor" d="M14 21v-8h3l.5-3H14V8c0-1 .4-1.5 1.7-1.5H18V3.8c-.8-.2-1.8-.3-2.7-.3-2.9 0-4.8 1.8-4.8 5V10H8v3h2.5v8z"/>',
  YouTube: '<rect x="2" y="5" width="20" height="14" rx="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m10 9 6 3-6 3z" fill="currentColor"/>'
};
const socialIcon = name => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${socialIcons[name]}</svg>`;
const footer = `<footer class="site-footer"><div class="wrap footer-grid">
  <div class="footer-institution">
    <a class="footer-brand" href="${official}/" aria-label="Site oficial da FASEPA"><img src="assets/fasepa.png" alt="FASEPA"></a>
    <p><strong>Fundação de Atendimento Socioeducativo do Pará</strong></p>
    <address>Rua dos Tamoios, nº 1592 – Batista Campos<br>CEP: 66030-373</address>
    <p>Segunda a Sexta-feira das 8h às 16h</p>
  </div>
  <nav aria-label="Atendimento ao Cidadão"><h2>Atendimento ao Cidadão</h2>${footerLinks([
    ['Fale Conosco', page('fale-conosco')], ['Protocolo', page('protocolo')], ['Ouvidoria', page('ouvidoria')], ['e-SIC', official + '/sic/'], ['Perguntas Frequentes', faq]
  ])}</nav>
  <nav aria-label="Transparência Pública"><h2>${link('Transparência Pública',page('transparencia'))}</h2></nav>
  <nav aria-label="Sistemas e Redes"><h2>Sistemas e Redes</h2>${footerLinks([
    ['Portal do Servidor','https://www.portaldoservidor.pa.gov.br/'], ['PAE - Processo Administrativo Eletrônico','https://www.sistemas.pa.gov.br/pae/#/'], ['Diário Oficial','https://www.ioepa.com.br/portal/']
  ])}<div class="footer-social" aria-label="Redes sociais">
    <a href="https://www.instagram.com/fasepaoficial?knvt=MWloejN4MXNpajU4Yw==" target="_blank" rel="noopener noreferrer" aria-label="Instagram">${socialIcon('Instagram')}</a>
    <span aria-label="Facebook — link a confirmar" title="Facebook — link a confirmar">${socialIcon('Facebook')}</span>
    <span aria-label="YouTube — link a confirmar" title="YouTube — link a confirmar">${socialIcon('YouTube')}</span>
  </div></nav>
</div></footer>`;
const uasePrivacyNote = `<aside class="uase-privacy-note" aria-label="Nota de rodapé"><p class="wrap">As informações institucionais e de contato apresentadas nesta página observam o resguardo de sigilo de localização física sensível nos termos do Estatuto da Criança e do Adolescente (ECA) e do Sistema Nacional de Atendimento Socioeducativo (SINASE).</p></aside>`;
const index = [];
for (const [slug,[title,content]] of Object.entries(contents)) {
  const html = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)} | FASEPA</title><link rel="stylesheet" href="${stylesheet}"><script src="search-index.js" defer></script><script src="${siteScript}" defer></script></head>
<body class="${slug==='index'?'home':slug==='pesquisa'?'internal':'internal has-header-search'}${slug==='protocolo'?' protocol-page':''}"><a class="skip" href="#conteudo">Ir para o conteúdo</a>${header(slug)}<main id="conteudo">${content}${contactSection}${slug==='unidades' ? uasePrivacyNote : ''}</main>${footer}${searchOptions}</body></html>`;
  writeFileSync(new URL(page(slug),import.meta.url),html);
  if(slug!=='pesquisa')index.push({title,url:page(slug),content:content.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()});
}
writeFileSync(new URL('search-index.js',import.meta.url),`window.portalPages = ${JSON.stringify(index)};\n`);
