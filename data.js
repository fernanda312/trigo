/* TRIGO — dados do site. O admin.html guarda alterações no navegador (localStorage). */
window.SITE_DEFAULT = {
  adminPass: "admin123",
  brand: {
    name: "TRIGO", logoText: "Trigo", logoImg: "",
    tagline: "Padaria artesanal · fermentação lenta",
    whatsapp: "84 000 0000", email: "ola@trigo.co.mz",
    address: "Rua das Flores 48", city: "Baixa",
    hours: "Todos os dias · 07:30–17:00", taxa: 150,
    instagram: "https://instagram.com"
  },
  hero: {
    img: "__A0__", video: "__A1__", poster: "__A0__",
    title: "Trigo", sub: "Fermentação lenta, forno de pedra.",
    cta: "Ver o menu", ctaLink: "#menu"
  },
  intro: {
    kicker: "Desde a madrugada",
    title: "Farinha, água,\nsal e tempo.",
    text: "A massa descansa dezoito horas antes de ver o forno. É esse tempo — e não nenhum truque — que faz a côdea cantar e o miolo ficar leve.",
    img: "__A2__", img2: "__A3__",
    cta: "Encomendar", ctaLink: "#menu"
  },
  sections: {
    capsTitle: "Saiu do forno", capsSub: "O que está quente agora, na prateleira.",
    shopTitle: "Menu", shopSub: "Feito hoje. Quando acaba, só amanhã — encomende e guardamos o seu.",
    craftTitle: "As mãos", craftText: "Somos quatro padeiros e uma massa-mãe com nome próprio. Amassamos à mão, formamos um a um e coze­mos em forno de pedra, em fornadas pequenas ao longo do dia.",
    craftImg: "__A4__", craftImg2: "__A5__",
    craftVideo: "__A1__", craftPoster: "__A6__",
    galleryTitle: "A prateleira", visitTitle: "Visite-nos",
    visitText: "Café, um croissant ainda morno e a montra cheia. Venha cedo — o pão de centeio não espera.",
    footerText: "Trigo — padaria artesanal. Pão a sério, sem pressas."
  },
  capsulas: [
    { id:"c1", name:"Croissant da casa", sub:"Folhado 27 camadas", cat:"folhados", img:"__A6__",
      text:"Manteiga boa, dobra sobre dobra, e o estalo certo quando se parte ao meio." },
    { id:"c2", name:"Pão de massa-mãe", sub:"Fermentação de 18 horas", cat:"paes", img:"__A7__",
      text:"Côdea escura e crocante, miolo aberto e um toque ácido no fim. O nosso pão de todos os dias." },
    { id:"c3", name:"Caracol de canela", sub:"Com cobertura", cat:"folhados", img:"__A8__",
      text:"Canela, açúcar mascavado e cobertura a escorrer. Melhor ainda morno, com café." },
    { id:"c4", name:"Bolo de chocolate", sub:"Fatia generosa", cat:"bolos", img:"__A9__",
      text:"Chocolate escuro, frutos vermelhos e nenhuma moderação. Uma fatia chega — quase sempre." }
  ],
  categories: [
    { id:"paes", name:"Pães" },
    { id:"folhados", name:"Folhados e doces" },
    { id:"bolos", name:"Bolos" },
    { id:"cafe", name:"Café e manhã" }
  ],
  products: [
    { id:"p1", name:"Pão de massa-mãe", cat:"paes", price:280, oldPrice:0, badge:"Assinatura", stock:24, img:"__A7__", desc:"Fermentação lenta de 18 horas, côdea escura, miolo aberto. 800 g." },
    { id:"p2", name:"Baguete rústica", cat:"paes", price:120, oldPrice:0, badge:"", stock:40, img:"__A10__", desc:"Crocante por fora, macia por dentro. Sai do forno três vezes ao dia." },
    { id:"p3", name:"Pão de centeio", cat:"paes", price:320, oldPrice:0, badge:"", stock:14, img:"__A11__", desc:"Denso, escuro e cheio de sabor. Aguenta dias e melhora com manteiga." },
    { id:"p4", name:"Pão da janela", cat:"paes", price:260, oldPrice:300, badge:"", stock:18, img:"__A12__", desc:"O pão que arrefece na janela da padaria. Trigo, sal marinho e tempo." },
    { id:"p5", name:"Baguete de sementes", cat:"paes", price:150, oldPrice:0, badge:"", stock:32, img:"__A13__", desc:"Côdea dourada com sementes tostadas. Para sandes ou só com azeite." },
    { id:"p6", name:"Saco de baguetes", cat:"paes", price:420, oldPrice:0, badge:"Para a família", stock:10, img:"__A14__", desc:"Quatro baguetes num saco de papel, como antigamente. Chega para o almoço todo." },
    { id:"p7", name:"Croissant de manteiga", cat:"folhados", price:180, oldPrice:0, badge:"Assinatura", stock:36, img:"__A6__", desc:"Vinte e sete camadas de massa e manteiga. Parte-se com um estalo." },
    { id:"p8", name:"Rolo de canela", cat:"folhados", price:170, oldPrice:0, badge:"", stock:28, img:"__A15__", desc:"Espiral macia de canela e açúcar mascavado, servido morno." },
    { id:"p9", name:"Caracol de frutos vermelhos", cat:"folhados", price:210, oldPrice:0, badge:"Novo", stock:16, img:"__A16__", desc:"Folhado em espiral com compota de frutos vermelhos feita na casa." },
    { id:"p10", name:"Tabuleiro de canela", cat:"folhados", price:890, oldPrice:980, badge:"Encomenda", stock:6, img:"__A17__", desc:"Doze rolos de canela com cobertura, para levar e partilhar — ou não." },
    { id:"p11", name:"Danish de frutos", cat:"folhados", price:230, oldPrice:0, badge:"", stock:20, img:"__A18__", desc:"Massa folhada, creme de baunilha e fruta da estação por cima." },
    { id:"p12", name:"Caracol com cobertura", cat:"folhados", price:195, oldPrice:0, badge:"", stock:22, img:"__A8__", desc:"O nosso caracol clássico, com cobertura a escorrer pelos lados." },
    { id:"p13", name:"Fatia de chocolate", cat:"bolos", price:240, oldPrice:0, badge:"", stock:18, img:"__A19__", desc:"Camadas de chocolate escuro e ganache. Café ao lado, por favor." },
    { id:"p14", name:"Chocolate e frutos vermelhos", cat:"bolos", price:290, oldPrice:0, badge:"Assinatura", stock:12, img:"__A9__", desc:"Bolo húmido de chocolate com frutos vermelhos frescos." },
    { id:"p15", name:"Bolo de banana e cacau", cat:"bolos", price:520, oldPrice:0, badge:"Inteiro", stock:8, img:"__A20__", desc:"Bolo inteiro para levar: banana madura, cacau e nozes. Serve oito." },
    { id:"p16", name:"Quadrado de chocolate", cat:"bolos", price:200, oldPrice:230, badge:"", stock:20, img:"__A21__", desc:"Denso como um brownie, macio como um bolo. Com um copo de leite, perfeito." },
    { id:"p17", name:"Croissant e café", cat:"cafe", price:320, oldPrice:0, badge:"Manhã", stock:30, img:"__A22__", desc:"O par perfeito: croissant morno e café com leite, à mesa do sol." },
    { id:"p18", name:"Mesa da manhã", cat:"cafe", price:450, oldPrice:0, badge:"", stock:14, img:"__A23__", desc:"Croissant, compota, manteiga e cappuccino. Sem pressa nenhuma." },
    { id:"p19", name:"Pequeno-almoço completo", cat:"cafe", price:590, oldPrice:650, badge:"", stock:12, img:"__A24__", desc:"Folhado, sumo de laranja, café e compota da casa. Comece bem." },
    { id:"p20", name:"Latte e croissant", cat:"cafe", price:340, oldPrice:0, badge:"", stock:26, img:"__A25__", desc:"Latte cremoso e croissant dourado, na mesa redonda junto à janela." },
    { id:"p21", name:"Dois croissants e café", cat:"cafe", price:480, oldPrice:0, badge:"Para dois", stock:16, img:"__A26__", desc:"Dois croissants estaladiços e café acabado de fazer. Traga companhia." },
    { id:"p22", name:"Cappuccino da casa", cat:"cafe", price:160, oldPrice:0, badge:"", stock:50, img:"__A27__", desc:"Espuma aveludada e um desenho que muda todos os dias." }
  ],
  gallery: [
    { img:"__A28__", legenda:"Prateleira da manhã" },
    { img:"__A29__", legenda:"A nossa chefe" },
    { img:"__A30__", legenda:"Baguetes" },
    { img:"__A31__", legenda:"O miolo" },
    { img:"__A32__", legenda:"Fornada nova" },
    { img:"__A33__", legenda:"Ao balcão" },
    { img:"__A34__", legenda:"A loja antiga" },
    { img:"__A35__", legenda:"A partir" },
    { img:"__A36__", legenda:"Tábuas" },
    { img:"__A37__", legenda:"A montra" }
  ]
};
window.SITE_KEY = "trigo_data_v1";
window.SITE_ORDERS_KEY = "trigo_orders_v1";
window.SITE_CHAT_KEY = "trigo_chat_v1";
function siteDiff(v, def){
  if(JSON.stringify(v) === JSON.stringify(def)) return undefined;
  if(v && def && typeof v === "object" && typeof def === "object"){
    var out = Array.isArray(v) ? {__arr: v.length} : {}, any = false;
    Object.keys(v).forEach(function(k){
      var d = siteDiff(v[k], def[k]);
      if(d !== undefined){ out[k] = d; any = true; }
    });
    if(Array.isArray(v) && v.length !== (def.length || 0)) any = true;
    return any ? out : undefined;
  }
  return v;
}
function siteApply(base, diff){
  if(diff === undefined) return base;
  if(diff && typeof diff === "object" && !Array.isArray(diff) && ("__arr" in diff || (base && typeof base === "object"))){
    var out = ("__arr" in diff) ? (Array.isArray(base) ? base.slice() : []) : Object.assign({}, base);
    if("__arr" in diff) out.length = diff.__arr;
    Object.keys(diff).forEach(function(k){ if(k !== "__arr") out[k] = siteApply(out[k], diff[k]); });
    return out;
  }
  return diff;
}
window.SITE_LOAD = function(){
  var def = JSON.parse(JSON.stringify(window.SITE_DEFAULT));
  try{
    var raw = localStorage.getItem(window.SITE_KEY);
    if(raw){ var d = JSON.parse(raw); if(d && typeof d === "object") return siteApply(def, d); }
  }catch(e){}
  return def;
};
window.SITE_SAVE = function(d){
  var diff = siteDiff(d, window.SITE_DEFAULT);
  if(diff === undefined) localStorage.removeItem(window.SITE_KEY);
  else localStorage.setItem(window.SITE_KEY, JSON.stringify(diff));
};
window.SITE_ORDERS = function(){
  try{ return JSON.parse(localStorage.getItem(window.SITE_ORDERS_KEY)) || []; }catch(e){ return []; }
};
window.SITE_ORDERS_SAVE = function(o){ localStorage.setItem(window.SITE_ORDERS_KEY, JSON.stringify(o)); };
window.SITE_CHAT = function(){
  try{ return JSON.parse(localStorage.getItem(window.SITE_CHAT_KEY)) || []; }catch(e){ return []; }
};
window.SITE_CHAT_SAVE = function(c){ localStorage.setItem(window.SITE_CHAT_KEY, JSON.stringify(c)); };
