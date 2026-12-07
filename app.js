(function(){
  var chave = window.PERFIL || "li", p = window.PERFIS[chave], base = window.BASE || "";
  document.body.dataset.perfil = chave;
  document.title = p.nome;
  var app = document.getElementById("app");
  function el(tag, props, filhos){
    var e = Object.assign(document.createElement(tag), props || {});
    (filhos || []).forEach(function(f){ e.append(f); });
    return e;
  }
  function item(i, loja){
    var cod = el("button", {className:"cod", type:"button", textContent:"copiar " + i[1]});
    cod.onclick = function(){
      var falhou = function(){ cod.textContent = i[1]; };
      try { navigator.clipboard.writeText(i[1]).then(function(){
        cod.textContent = "código copiado ✓";
        setTimeout(function(){ cod.textContent = "copiar " + i[1]; }, 1800);
      }, falhou); } catch(e) { falhou(); }
    };
    return el("article", {className:"item"}, [
      el("img", {src: base + "img/" + i[3], alt: i[0], loading:"lazy"}),
      el("div", {className:"info"}, [
        el("b", {textContent: i[0]}), cod,
        el("a", {className:"comprar", href: i[2], target:"_blank", rel:"sponsored noopener", textContent:"Ver na " + (loja || "Shopee")})
      ])
    ]);
  }
  function capa(post){
    return el("a", {className:"capa", href:"#" + post.id}, [
      el("img", {src: base + "img/" + post.capa, alt:"Capa do post " + post.titulo}),
      el("span", {textContent: post.titulo}, [el("small", {textContent: post.itens.length + " itens"})])
    ]);
  }
  var aviso = function(){ return el("p", {className:"aviso", textContent:"Links de afiliado: posso receber uma comissão pela sua compra, sem custo extra pra você."}); };
  function inicio(){
    var lista = el("div", {className:"grade"});
    var busca = el("input", {type:"search", placeholder:"Buscar por nome ou código"});
    busca.setAttribute("aria-label", "Buscar por nome ou código");
    function limpa(s){ return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ-]/g, ""); }
    function desenha(){
      var q = limpa(busca.value.trim());
      if (!q) return lista.replaceChildren.apply(lista, p.posts.map(capa));
      var achou = [];
      p.posts.forEach(function(post){ post.itens.forEach(function(i){
        if (limpa(i[0] + " " + i[1]).indexOf(q) > -1) achou.push(item(i, post.loja));
      }); });
      lista.replaceChildren.apply(lista, achou.length ? achou : [el("p", {textContent:"Nada encontrado."})]);
    }
    busca.oninput = desenha; desenha();
    app.replaceChildren(el("h1", {textContent: p.nome}), el("p", {className:"frase", textContent: p.frase}));
    if (p.posts.length) app.append(busca, lista, aviso());
  }
  function rota(){
    var post = p.posts.find(function(x){ return "#" + x.id === location.hash; });
    if (!post) inicio();
    else app.replaceChildren(
      el("a", {className:"voltar", href:"#inicio", textContent:"← todas as capas"}),
      el("h2", {textContent: post.titulo}),
      el("div", {className:"grade"}, post.itens.map(function(i){ return item(i, post.loja); })), aviso());
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", rota); rota();
})();
