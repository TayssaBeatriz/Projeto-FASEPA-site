import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const versioned = file => `${file}?v=${createHash('sha256').update(readFileSync(new URL(file,import.meta.url))).digest('hex').slice(0,10)}`;
const stylesheet = versioned('styles.css');
const siteScript = versioned('site.js');

const official = 'https://fasepa.pa.gov.br';
const pae = 'https://pae-consulta-publica.sistemas.pa.gov.br/';
const transparent = official + '/portal-da-transparencia/';
const staff = official + '/portal-do-servidor/';
const school = official + '/escola-da-socioeducacao/';
const structure = official + '/estrutura-organizacional/';
const faq = transparent + 'perguntas-frequentes/';
const concursos = transparent + 'concursos-publicos-e-processos-seletivos/';
const carta = official + '/wp-content/uploads/2023/09/Carta-FASEPA.pdf';
const newsPortal = official + '/c/noticias/';
const ascom = structure + 'diretoria/';
const page = slug => slug + '.html';
const esc = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const link = (label, href, className = '') =>
  `<a${className ? ` class="${className}"` : ''} href="${esc(href)}"${href.startsWith('https:') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(label)}</a>`;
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
const card = ([title, description, href, symbol, gallery, banner]) => {
  if (gallery) return `<article class="card unit-card"><a class="unit-card-link" href="${esc(href)}" aria-labelledby="unidades-atalho"><h3 id="unidades-atalho">${esc(title)}</h3><p>${esc(description)}</p>${gallery}</a></article>`;
  return `<article class="card${symbol ? ' shortcut-card' : ''}${banner ? ' family-card' : href ? ' action-card' : ''}"><h3>${symbol ? icon(symbol) : ''}${href ? link(title, href) : esc(title)}</h3>${description ? `<p>${esc(description)}</p>` : ''}</article>`;
};
const unitPhotos = [
  ['unidade-ilustrativa-1.jpg', 'Corredor coberto com plantas'],
  ['unidade-ilustrativa-2.jpg', 'Sala de aula com carteiras'],
  ['unidade-ilustrativa-3.jpg', 'Biblioteca com mesas de estudo'],
  ['unidade-ilustrativa-4.jpg', 'Pátio arborizado com bancos']
];
const unitGallery = `<ul class="unit-gallery" aria-label="Imagens ilustrativas">${unitPhotos.map(([file, alt]) => `<li><img src="assets/${file}" alt="${esc(alt)}" width="600" height="400" loading="lazy" decoding="async"></li>`).join('')}</ul>`;
const grid = (items, size = 3) => `<div class="cards cols-${size}">${items.map(card).join('')}</div>`;
const body = value => `<p>${esc(value)}</p>`;
const section = (title, content, options = {}) => `<section${options.id ? ` id="${options.id}"` : ''} class="section${options.soft ? ' soft' : ''}${options.className ? ` ${options.className}` : ''}"><div class="wrap"><h2>${esc(title)}</h2>${content}</div></section>`;
const intro = (title, description, extra = '') => `<section class="intro"><div class="wrap"><h1>${esc(title)}</h1>${body(description)}${extra}</div></section>`;
const contactLinks = [
  ['Ouvidoria', 'Encaminhe manifestações sobre os serviços da Fundação.', page('ouvidoria'), 'speech'],
  ['SIC – Acesso à informação', 'Consulte os canais de acesso à informação pública.', transparent, 'info'],
  ['Protocolo', 'Veja como enviar documentos e acompanhar solicitações.', page('protocolo'), 'protocol']
];
const services = [
  ['Unidades de atendimento', 'Encontre informações sobre a rede socioeducativa do Pará.', page('unidades')],
  ['Protocolo', 'Consulte orientações e processos administrativos.', page('protocolo')],
  ['Escola da Socioeducação', 'Conheça a ESEPA, suas formações e seu acervo.', page('esepa')],
  ['Notícias', 'Acompanhe as publicações institucionais.', page('noticias')]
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
  <input id="${id}" name="q" type="search" list="sugestoes-pesquisa" required placeholder="Buscar: ${esc(searchSuggestions[0])}">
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
  <div class="news-masthead"><div class="wrap"><h1>Notícias da FASEPA</h1><p>Publicações sobre socioeducação, formação e serviços.</p></div></div>
  <nav class="news-nav" aria-label="Seções do portal de notícias"><div class="wrap">
    ${[['Destaques','#manchetes'],['Mais notícias','#destaques-noticias'],['Educação e formação','#educacao-formacao'],['Servidores e socioeducação','#servidores-socioeducacao']].map(([title, href])=>link(title, href)).join('')}
  </div></nav>
  <section class="section news-front" id="manchetes"><div class="wrap editorial-grid">
    <section class="editorial-main"><h2>Manchete</h2>${editorialStory(0, 'lead')}</section>
    <section class="editorial-side"><h2>Em destaque</h2>${editorialStory(2, 'spotlight')}${editorialStory(3)}</section>
    <section class="editorial-recent"><h2>Últimas publicações</h2>${[1,2,3,4,5].map(i=>editorialStory(i)).join('')}</section>
  </div></section>
  ${section('Mais notícias',newsCarousel + `<p class="section-end">${link('Abrir arquivo de notícias',newsPortal,'button secondary')}</p>`,{className:'news-strip',id:'destaques-noticias'})}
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
const partnerSection = section('Colaboradores da instituição',
  carousel('parceiros-carrossel', 'Instituições parceiras da FASEPA', partnerSlides, 'Instituições anteriores', 'Próximas instituições', true),
  {className:'news-strip partner-strip',id:'colaboradores'});
const processCall = `<div class="process"><div>${body('Use o número de protocolo para acompanhar seu processo.')}</div>${link('Consultar no PAE (abre nova aba)', pae, 'button')}</div>`;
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
  ['cidadaos', 'Requerimento para cidadãos e familiares', 'Saiba como encaminhar uma solicitação ou pedir acesso a informações.', ['Abrir canal de solicitação', official + '/sic/'], ['Documentos', carta]],
  ['empresas', 'Requerimento para empresas e fornecedores', 'Use o contato do Protocolo para confirmar o encaminhamento do pedido.', ['Consultar o Protocolo', 'mailto:protocolo@fasepa.pa.gov.br'], ['Documentos', page('transparencia') + '#orcamento']]
];
const protocolRequestPanel = `<div class="request-panel" data-request-panel>
  <div class="request-filters" role="group" aria-label="Filtrar requerimentos por público" hidden>
    ${[['todos','Todos'],['servidores','Servidores'],['ex-servidores','Ex-servidores'],['cidadaos','Cidadãos e familiares'],['empresas','Empresas e fornecedores']].map(([key,label])=>`<button class="button" type="button" data-request-filter="${key}" aria-pressed="${key==='todos'}">${label}</button>`).join('')}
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
const newsSection = section('Notícias', newsCarousel + `<p class="section-end">${link('Todas as notícias', page('noticias'), 'button secondary')}</p>`,{className:'news-strip',id:'destaques-noticias'});
const contactSection = section('Fale conosco', grid(contactLinks), {soft:true});
const orgBranches = [
  ['Gabinete e apoio à Presidência', [
    ['Chefia de Gabinete', ascom],
    ['Assessoria de Comunicação e Imprensa', ascom],
    ['Ouvidoria', page('ouvidoria')],
    ['Gerência de Protocolo', page('protocolo')]
  ]],
  ['Diretoria Administrativa e Financeira', [
    ['Coordenadoria Administrativa'],
    ['Coordenadoria Financeira'],
    ['Coordenadoria de Orçamento'],
    ['Coordenadoria de Gestão de Pessoas']
  ]],
  ['Desenvolvimento da Política Socioeducativa', [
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
  <p class="uase-flow-source">Fluxo ilustrativo. Os encaminhamentos podem variar conforme o caso. ${link('Consultar informações oficiais da FASEPA', official + '/unidades-de-atendimento-socioeducativo-no-para/')}</p>
  <span class="sr-only" role="status" data-panel-status></span>
</div>`;
const departmentContacts = [
  { id: 'gestor-fasepa', name: 'A Fasepa', phone: '(91) 3110-1100', email: 'protocolo@fasepa.pa.gov.br', overview: true },
  { id: 'gestor-presidencia', name: 'Presidência', manager: 'Carlos Alberto de Andrade Rodrigues Junior', role: 'Presidente' },
  { id: 'gestor-daf', name: 'Diretoria Administrativa e Financeira', manager: 'Darley Antônio Martins Barros', role: 'Diretor administrativo e financeiro' },
  { id: 'gestor-atendimento', name: 'Diretoria de Atendimento Socioeducativo', manager: 'Andrei Miranda da Silva', role: 'Diretor de atendimento socioeducativo' },
  { id: 'gestor-gabinete', name: 'Chefia de Gabinete', manager: 'Suelen Patrícia Rocha Corrêa', role: 'Chefe de Gabinete', phone: '(91) 3210-3308', email: 'protocolofasepa@hotmail.com' },
  { id: 'gestor-ascom', name: 'Assessoria de Comunicação e Imprensa', phone: '(91) 98121-3493', email: 'ascom.fasepa@gmail.com' },
  { id: 'gestor-protocolo', name: 'Protocolo', email: 'protocolo@fasepa.pa.gov.br' },
  { id: 'gestor-ddps', name: 'Diretoria de Desenvolvimento da Política Socioeducativa (DDPS)' },
  { id: 'uase-semiliberdade', name: 'Semiliberdade', overview: true },
  { id: 'uase-internacao-provisoria', name: 'Internação Provisória', overview: true },
  { id: 'uase-internacao', name: 'Internação', overview: true }
];
const departmentGroups = [
  ['A Fasepa', ['gestor-fasepa']],
  ['Presidência', ['gestor-presidencia', 'gestor-gabinete', 'gestor-ascom', 'gestor-protocolo']],
  ['Diretoria Administrativa e Financeira – DAF', ['gestor-daf']],
  ['Diretoria de Desenvolvimento da Política Socioeducativa – DDPS', ['gestor-ddps']],
  ['Unidade de Atendimento Socioeducativo – UASE', ['uase-semiliberdade', 'uase-internacao-provisoria', 'uase-internacao', 'gestor-atendimento']]
];
const departmentOption = id => {
  const {name} = departmentContacts.find(contact => contact.id === id);
  return `<li><a href="#${id}" data-panel-choice="${id}">${esc(name)}</a></li>`;
};
const departmentDirectory = `<p>Selecione um setor para consultar a ficha do gestor e os canais de atendimento.</p>
<div class="department-directory" data-panel-switcher>
  <nav class="department-menu" aria-label="Setores da FASEPA">
    <ul class="department-groups">${departmentGroups.map(([title, ids], index) => `<li>
      <details class="department-group" name="setores-fasepa"${index === 0 ? ' open' : ''}>
        <summary class="button">${esc(title)}</summary>
        <ul>${ids.map(departmentOption).join('')}</ul>
      </details>
    </li>`).join('')}</ul>
  </nav>
  <div class="department-panels">
    ${departmentContacts.map(({id, name, manager, role, phone, email, photo, overview}) => `<section class="card department-profile" id="${id}" aria-labelledby="${id}-titulo" data-switch-panel>
      <h3 id="${id}-titulo">${esc(name)}</h3>
      <div class="department-profile-body">
        <div class="department-photo">${photo ? `<img src="${esc(photo)}" alt="${esc(manager ? 'Retrato de ' + manager : 'Foto do gestor')}">` : `<span>${icon('user')}Foto do gestor</span>`}</div>
        <div>
          <dl>
            <div><dt>Nome</dt><dd>${esc(manager ?? (overview ? '—' : 'A confirmar'))}</dd></div>
            <div><dt>Cargo</dt><dd>${esc(role ?? (overview ? '—' : 'A confirmar'))}</dd></div>
            <div><dt>Setor</dt><dd>${esc(name)}</dd></div>
            <div><dt>Telefone</dt><dd>${phone ? link(phone, 'tel:+55' + phone.replace(/\D/g, '')) : 'Não informado'}</dd></div>
            <div><dt>E-mail</dt><dd>${email ? link(email, 'mailto:' + email) : 'Não informado'}</dd></div>
          </dl>
          ${id.startsWith('uase-') ? `<p class="department-general">${link('Consultar unidades de atendimento', page('unidades'))}</p>` : phone || email ? '' : `<p class="department-general">${link('Contato geral da FASEPA', page('fale-conosco'))}</p>`}
        </div>
      </div>
    </section>`).join('')}
  </div>
  <span class="sr-only" role="status" data-panel-status></span>
</div>`;
const contents = {
  index: ['Início', `<section class="hero"><div class="wrap hero-inner"><h1><img src="assets/fasepa.png" alt="FASEPA — Fundação de Atendimento Socioeducativo do Pará"></h1>${searchForm()}</div></section>` +
    section('Sobre a FASEPA', `<div class="split"><div>${body('A FASEPA atua no atendimento socioeducativo no Pará. Conheça a Fundação, sua estrutura e a rede de unidades de atendimento.')}${link('Conheça a Fundação', page('fundacao'), 'button secondary')}</div><div class="emblem" aria-hidden="true"></div></div>`) +
    section('Atalhos', grid([
      ['Servidor','Acesse serviços e orientações de trabalho.',page('servidor'),'user'],
      ['Contatos','Encontre os canais de atendimento da FASEPA.',page('fale-conosco'),'phone'],
      ['Formulários','Localize modelos para suas solicitações.',transparent,'forms'],
      ['Portarias','Consulte as portarias publicadas pela Fundação.',transparent+'atos-administrativos/','orders'],
      ['Concursos e PSS','Acompanhe concursos e processos seletivos.',transparent,'jobs'],
      ['Ouvidoria','Saiba como enviar uma manifestação.',page('ouvidoria'),'speech'],
      ['SIC','Consulte como solicitar informações públicas.',transparent,'info'],
      ['Protocolo','Saiba como registrar e acompanhar processos.',page('protocolo'),'protocol']
    ])) + section('Para famílias e visitantes', body('Encontre informações e serviços para familiares e visitantes.') + grid([
      ['Guia da família e do visitante','Confira as orientações de atendimento e visita.',page('unidades')+'#familias',null,null,true],
      ['Encontre uma unidade','Localize as unidades de atendimento no Pará.',page('unidades'),null,unitGallery]
    ],2),{id:'familias-visitantes'}) + section('Consulte seu processo', processCall,{id:'consulte-seu-processo',soft:true}) + newsSection + partnerSection + contactSection],
  fundacao: ['A Fundação', intro('A Fundação', 'Conheça a Fundação de Atendimento Socioeducativo do Pará e os serviços que ela oferece.',link('Estrutura organizacional',page('estrutura'),'button')) +
    section('Sobre a FASEPA', `<div class="split"><div>${body('A Fundação atua no atendimento socioeducativo e na articulação de políticas públicas em todo o Pará.')}${link('Informações institucionais',official+'/a-fasepa/','button secondary')}</div><div class="emblem" aria-hidden="true"></div></div>`) +
    section('Legislação e referências',grid([['ECA','Estatuto da Criança e do Adolescente',transparent+'legislacao-e-atos-normativos/'],['SINASE','Sistema Nacional de Atendimento Socioeducativo',transparent+'legislacao-e-atos-normativos/'],['Memória da socioeducação','Publicações e recursos da escola.',page('esepa')+'#acervo']]),{soft:true}) +
    section('Unidades de Atendimento',grid([['Rede de unidades','Consulte as modalidades e a rede no Pará.',page('unidades')],['Estrutura organizacional','Conheça as áreas e setores da Fundação.',page('estrutura')]],2)) +
    section('Dicionário de siglas',`<dl class="glossary"><dt>FASEPA</dt><dd>Fundação de Atendimento Socioeducativo do Pará</dd><dt>ESEPA</dt><dd>Escola Estadual da Socioeducação</dd><dt>UASE</dt><dd>Unidade de Atendimento Socioeducativo</dd><dt>SINASE</dt><dd>Sistema Nacional de Atendimento Socioeducativo</dd><dt>PSS</dt><dd>Processo Seletivo Simplificado</dd><dt>SIC</dt><dd>Serviço de Informação ao Cidadão</dd></dl>`,{id:'siglas',soft:true}) + newsSection],
  estrutura: ['Estrutura organizacional', intro('Estrutura organizacional','Conheça as áreas, diretorias e setores da FASEPA.',link('Setores e contatos','#setores-gestores','button secondary')) +
    section('Organograma', organogram, {id:'organograma'}) +
    section('Setores, gestores e contatos', departmentDirectory, {id:'setores-gestores',soft:true}) + contactSection],
  unidades: ['Unidades de Atendimento Socioeducativo', intro('Unidades de Atendimento Socioeducativo','Conheça a rede estadual de atendimento e encontre informações para famílias e visitantes.') +
    section('O que é uma UASE?',body('As Unidades de Atendimento Socioeducativo integram a rede estadual de atendimento socioeducativo no Pará.')+`<p>${link('Consultar o mapa oficial das unidades',structure,'button')}</p>`) +
    section('Como funciona o atendimento',uaseOrganogram,{id:'como-funciona-atendimento',soft:true}) +
    section('Guia da família e do visitante',body('Consulte a unidade responsável para confirmar os horários, documentos e orientações de visita.') + grid([['Consultar informações e contatos','Acesse o mapa e a lista de unidades.',structure],['Página de uma UASE','Veja onde encontrar orientações e informações de atendimento.',page('unidade')]],2),{id:'familias'}) +
    section('Documentos e orientações',grid([['Legislação e atos normativos','Consulte as portarias e orientações institucionais.',transparent+'legislacao-e-atos-normativos/'],['Fale conosco','Tire dúvidas com a Fundação.',page('fale-conosco')]],2),{soft:true})+newsSection],
  unidade: ['Página de uma UASE',intro('Unidade socioeducativa','Informações de atendimento e contato de uma Unidade de Atendimento Socioeducativo.',link('Voltar para a rede de unidades',page('unidades'),'button secondary')) +
    section('Informações da unidade',grid([['Modalidade','Consulte a ficha da unidade na rede oficial.'],['Município','Localize a unidade no mapa oficial.',structure],['Contato e horário','Confirme as informações com a unidade responsável.',structure]])) +
    section('Opções úteis',grid([['Guia da família e do visitante','Orientações de visita e atendimento.',page('unidades')+'#familias'],['Ações e atividades','Veja publicações sobre o atendimento.',page('noticias')],['Ouvidoria','Consulte os canais de manifestação.',page('ouvidoria')]]),{soft:true}) + newsSection + contactSection],
  esepa: ['Escola da Socioeducação',intro('Escola Estadual da Socioeducação – ESEPA','Formação, pesquisa e memória para profissionais da socioeducação no Pará.') +
    `<nav class="section-nav wrap" aria-label="Seções da ESEPA">${[['Sobre a ESEPA','#escola'],['Formação e cursos','#formacao'],['Pesquisas e estágios','#pesquisa'],['Acervo e memória','#acervo']].map(([t,h])=>link(t,h)).join('')}</nav>` +
    section('Sobre a ESEPA e Governança',grid([
      ['Missão','Formar profissionais da rede socioeducativa estadual e municipal e promover a produção de conhecimento sobre o atendimento em meio aberto e fechado.'],
      ['Visão','Fortalecer a formação continuada e a qualidade do atendimento socioeducativo na Amazônia paraense.'],
      ['Papel no SINASE','A Escola atua em consonância com as diretrizes do CONANDA e com os referenciais da ENDICA.',official+'/termos-escola-socioeducacao/'],
      ['Decreto Estadual nº 4.421/2025','Consulte o ato de criação da ESEPA e as disposições sobre o Comitê Gestor.','https://bancodeleis.alepa.pa.gov.br/arquivos/lei4421_2025_39685.pdf'],
      ['Regimento Interno','Consulte a estrutura, as atribuições e a organização da Escola.',official+'/wp-content/uploads/2026/02/Regimento-Interno-Escola-da-Socioeducacao.pdf'],
      ['Comitê Gestor Interinstitucional','O Comitê acompanha e avalia as propostas de formação. Solicite a composição atual e a portaria de nomeação ao atendimento institucional.','#contatos-esepa']
    ])+`<div class="card" id="contatos-esepa"><h3>Sede Administrativa da FASEPA</h3><address>Rua dos Tamoios, nº 1592, Batista Campos, Belém – PA, CEP 66030-373<br>${link('(91) 3110-1100','tel:+559131101100')} · ${link('protocolo@fasepa.pa.gov.br','mailto:protocolo@fasepa.pa.gov.br')}</address></div>`,{id:'escola',soft:true}) +
    section('Formação Continuada e Cursos',body('Núcleo de Formação e Diversidade (NUFOP)')+
      `<div class="card esepa-highlight"><h3>Diagnóstico de necessidades formativas</h3><p>O diagnóstico ajuda a identificar temas prioritários para as próximas formações. O link do formulário ainda precisa ser confirmado.</p>${link('Consultar disponibilidade do formulário','#contatos-esepa','button secondary')}</div>`+
      grid([
        ['Agenda e inscrições','Acompanhe a divulgação oficial de cursos e consulte o formulário eletrônico de cada turma quando as inscrições estiverem abertas.',school],
        ['Materiais didáticos e apostilas','Consulte a Escola sobre os materiais disponíveis para sua formação.','#contatos-esepa'],
        ['Emissão e validação de certificados','Consulte a Escola com o nome do curso e a turma para identificar o canal de certificação.','#contatos-esepa'],
        ['Cadastro de facilitadores e formadores','Servidores interessados podem consultar a Escola sobre a disponibilidade de cadastro.','#contatos-esepa']
      ],2),{id:'formacao'}) +
    section('Pesquisas Científicas e Estágios',body('Núcleo de Estudos, Pesquisas e Estágios (NPE)')+
      `<h3>Como solicitar autorização de pesquisa</h3><p>Veja a sequência de orientação e confirme os requisitos com o NPE antes de enviar a solicitação.</p>${processFlow([
        ['Consulte o NPE','Confirme a portaria aplicável e a lista de documentos.'],
        ['Prepare a solicitação','Organize o projeto e os documentos conforme a orientação recebida.'],
        ['Protocole o requerimento','Use o canal indicado para encaminhar a solicitação à FASEPA.'],
        ['Aguarde a autorização','Confirme a decisão antes de iniciar atividades de pesquisa na instituição.']
      ])}` + grid([
        ['Portaria orientadora e requerimento de pesquisa','Solicite as versões oficiais da portaria e do formulário ao atendimento institucional.','#contatos-esepa'],
        ['Estágio curricular obrigatório','Para estágio não remunerado, a instituição de ensino deve consultar o NPE sobre diretrizes, documentação e portaria de regulamentação.','#contatos-esepa']
      ],2),{id:'pesquisa',soft:true}) +
    section('Acervo e Memória da Socioeducação',body('Núcleo de Publicação, Documentação e Memória')+
      grid([
        ['Artigos científicos e publicações','Consulte a Escola sobre a disponibilidade de produções científicas sobre socioeducação no Pará.','#contatos-esepa'],
        ['Relatórios e documentos históricos','Consulte o relatório de gestão da Fundação e os registros institucionais disponíveis.',managementReport]
      ],2)+`<h3>Links úteis</h3><ul class="esepa-resources">
        ${[['Escola Nacional da Socioeducação (ENS)','https://ens.cursos.endica.unb.br/'],['CONANDA','https://www.gov.br/mdh/pt-br/acesso-a-informacao/participacao-social/conselho-nacional-dos-direitos-da-crianca-e-do-adolescente-conanda/conanda'],['ENAP','https://www.gov.br/pt-br/orgaos/fundacao-escola-nacional-de-administracao-publica'],['EGPA','https://www.egpa.pa.gov.br/'],['TJ-PA','https://www.tjpa.jus.br/']].map(([title,href])=>`<li>${link(title,href)}</li>`).join('')}
      </ul>`,{id:'acervo'}) + newsSection + contactSection],
  noticias: ['Notícias',newsDesk +
    section('Assessoria de Comunicação',link('Fale com a Assessoria de Comunicação',ascom,'button'),{id:'assessoria-comunicacao'}) + contactSection],
  servidor: ['Servidor',intro('Servidor','Serviços, orientações e documentos para servidores da FASEPA.') +
    section('Serviços ao servidor',grid([
      ['Contracheque e Cédula C','Consulte seus comprovantes de rendimentos.'],
      ['PAE','Acesse orientações sobre processos eletrônicos.'],
      ['Webmail','Acesse os recursos de e-mail institucional.'],
      ['Formulários','Encontre modelos para solicitações internas.'],
      ['Portarias','Consulte atos e normas de interesse do servidor.'],
      ['Papel timbrado e modelos','Localize modelos de documentos institucionais.'],
      ['GDAS','Consulte orientações sobre avaliação de desempenho.'],
      ['Remoção','Consulte orientações sobre pedidos de remoção.'],
      ['Diárias e passagens','Veja orientações sobre deslocamentos a serviço.'],
      ['Plantões das unidades','Consulte informações sobre escalas nas unidades.'],
      ['Saúde e Telessaúde IASEP','Encontre canais de atendimento em saúde.']
    ].map(([title,description])=>[title,description,staff]),4)) +
    section('Rotina do servidor',grid([['GDAS','Consulte as regras e os processos de avaliação.',staff],['Diárias e passagens','Veja as orientações de trabalho.',staff],['Plantões','Consulte as informações das unidades.',staff]]),{id:'rotina-servidor',soft:true}) +
    section('Documentos e normas',grid([['Documentos e normas','Consulte as publicações e orientações de trabalho.',staff],['Políticas e apoio','Acesse os recursos institucionais de apoio ao servidor.',staff]],2)) +contactSection],
  transparencia: ['Portal da Transparência',intro('Portal da Transparência','Consulte os dados públicos sobre governança, orçamento, contratações e gestão de pessoas.') +
    section('Prestação de contas, gestão e governança',grid([
      ['Relatório de desempenho de gestão','Consulte os relatórios institucionais.',transparent],['Prestação de contas','Prestações anuais e auditorias externas.',transparent+'prestacao-de-contas-anuais-e-auditorias-externas/'],['Balanço geral','Demonstrações contábeis.',transparent],['Estrutura organizacional','Áreas e setores da Fundação.',page('estrutura')],['Gestão de pessoas','Informações sobre pessoal.',transparent]
    ],3),{id:'governanca'}) +
    section('Orçamento, finanças, licitações e patrimônio',grid([
      ['Receitas','Consulte os registros das receitas públicas.'],
      ['LOA, LDO e PPA','Acesse as leis e os planos do orçamento público.'],
      ['Despesas','Acompanhe os gastos e a execução da despesa.'],
      ['Relatório de Gestão Fiscal','Consulte os demonstrativos de gestão fiscal.'],
      ['RREO','Acesse o relatório resumido da execução orçamentária.'],
      ['Licitações','Consulte informações sobre processos de licitação.'],
      ['Contratos','Acesse os contratos publicados.',transparent+'contratos/'],
      ['Convênios','Consulte os acordos e convênios da Fundação.',transparent+'convenios/'],
      ['Plano Anual de Contratações','Veja o planejamento de compras e serviços.'],
      ['Patrimônio','Consulte as informações sobre bens públicos.']
    ].map(([title,description,href=transparent])=>[title,description,href]),4),{id:'orcamento',soft:true}) +
    section('Acesso à informação',grid([['Perguntas frequentes','Entenda como consultar dados públicos.',faq],['SIC','Conheça os canais para solicitar informações.',transparent]],2)) +contactSection],
  ouvidoria: ['Ouvidoria',intro('Ouvidoria','Envie manifestações sobre os serviços da FASEPA ou consulte os canais de atendimento.') +
    section('Como podemos ajudar?',grid([['Reclamação, denúncia, elogio ou sugestão','Consulte o canal de manifestação do Estado.',staff],['Informação pública','Solicite acesso a informações públicas da Fundação.',transparent],['Contatos da FASEPA','Encontre os canais institucionais.',page('fale-conosco')]])) +
    section('Passo a passo', ombudsmanFlow + link('Acessar orientações sobre o SIGO',staff,'button'), {id:'passo-a-passo-ouvidoria',soft:true}) +
    section('Requerimentos e documentos',grid([['Perguntas frequentes','Consulte dúvidas sobre manifestações e atendimento.','#faq-ouvidoria'],['Protocolo','Veja como encaminhar uma solicitação administrativa.',page('protocolo')]],2)) + ombudsmanFaq + contactSection],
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
    ['Quem somos', page('fundacao')],
    ['Estrutura organizacional', page('estrutura')],
    ['Unidades de Atendimento (UASEs)', page('unidades')],
    ['Municípios e Regiões', official + '/a-fasepa/'],
    ['Escola da Socioeducação', page('esepa')],
    ['Artigos, Pesquisas e Produções Técnicas', page('esepa') + '#acervo'],
    ['Indicadores e Experiências', official + '/wp-content/uploads/2026/03/Relatorio-de-Gestao-2025-Versao-Atualizada-1.pdf#page=147'],
    ['Dicionário de Siglas', page('fundacao') + '#siglas']
  ]],
  ['Serviços', '', services.map(([title,,href])=>[title,href])],
  ['Servidor', 'servidor', [
    ['Portal do Servidor', page('servidor')],
    ['Rotina do Servidor', page('servidor') + '#rotina-servidor'],
    ['Formulários', transparent],
    ['Portarias', transparent + 'atos-administrativos/'],
    ['Legislação e Normas', transparent + 'legislacao-e-atos-normativos/'],
    ['Webmail', null, 'button']
  ]],
  ['Concursos e PSS', '', [
    ['Editais em andamento', concursos],
    ['Resultados por ano e categoria (Concurso e PSS)', concursos],
    ['Requisitos e Orientações de ingresso', concursos]
  ]],
  ['Transparência', 'transparencia', [
    ['Portal da Transparência', page('transparencia')],
    ['Prestação de Contas, Gestão e Governança', page('transparencia') + '#governanca'],
    ['Orçamento, Finanças, Licitações e Patrimônio', page('transparencia') + '#orcamento'],
    ['Guias de Leitura e Linguagem Simples', faq]
  ]],
  ['Ouvidoria', 'ouvidoria', [
    ['Canais de Ouvidoria', page('ouvidoria')],
    ['Carta de Serviços', carta],
    ['Perguntas Frequentes (FAQ)', faq]
  ]]
];
const dropdown = ([title,key,items], slug) => `<li><details class="nav-dropdown${items.length > 6 ? ' nav-dropdown-wide' : ''}"><summary${key===slug?' class="nav-current"':''}>${esc(title)}</summary><ul>${items.map(([label,href,style])=>`<li>${!href ? `<button class="${style}" type="button" disabled>${esc(label)}</button>` : href===page(slug) ? navLink(label,slug,slug) : link(label,href,style)}</li>`).join('')}</ul></details></li>`;
const header = slug => `<header class="site-header"><div class="wrap header-inner"><a class="brand" href="index.html" aria-label="FASEPA, início"><img src="assets/fasepa.png" alt="FASEPA"></a>
<button class="button mobile-menu-toggle" type="button" aria-controls="menu-lateral" aria-expanded="false" hidden><span class="mobile-menu-icon" aria-hidden="true"></span>Menu</button>
<div class="mobile-menu-backdrop" aria-hidden="true"></div>
<div class="mobile-drawer" id="menu-lateral">
  <div class="mobile-drawer-top"><strong id="titulo-menu-lateral">Menu</strong><button class="button mobile-menu-close" type="button" aria-label="Fechar menu">×</button></div>
<nav class="primary-nav" aria-label="Menu principal"><ul>
<li>${navLink('Início','index',slug)}</li>
${menuGroups.map(group=>dropdown(group,slug)).join('')}
<li>${navLink('Fale Conosco','fale-conosco',slug)}</li>
</ul></nav></div></div><div class="floating-search${slug==='index'||slug==='pesquisa'?'':' is-visible'}"${slug==='index'||slug==='pesquisa'?' inert':''}><div class="wrap">${searchForm('consulta-fixa')}</div></div></header>`;
function navLink(title, key, slug) {
  return `<a href="${page(key)}"${key===slug?' aria-current="page"':''}>${esc(title)}</a>`;
}
const footer = `<footer class="site-footer"><div class="wrap"><a href="index.html"><img src="assets/fasepa.png" alt="FASEPA, início"></a><p>Fundação de Atendimento Socioeducativo do Pará</p><p>${link('Fale conosco', page('fale-conosco'))}</p></div></footer>`;
const index = [];
for (const [slug,[title,content]] of Object.entries(contents)) {
  const html = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)} | FASEPA</title><link rel="stylesheet" href="${stylesheet}"><script src="search-index.js" defer></script><script src="${siteScript}" defer></script></head>
<body class="${slug==='index'?'home':slug==='pesquisa'?'internal':'internal has-header-search'}${slug==='protocolo'?' protocol-page':''}"><a class="skip" href="#conteudo">Ir para o conteúdo</a>${header(slug)}<main id="conteudo">${content}</main>${footer}${searchOptions}</body></html>`;
  writeFileSync(new URL(page(slug),import.meta.url),html);
  if(slug!=='pesquisa')index.push({title,url:page(slug),content:content.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()});
}
writeFileSync(new URL('search-index.js',import.meta.url),`window.portalPages = ${JSON.stringify(index)};\n`);
