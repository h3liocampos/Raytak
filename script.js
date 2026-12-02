const P=[
["Manchões","Manchão Agro","images/manchao-agro.webp","Manchão da linha Agro, voltado a pneus agrícolas.","Reparo de pneus agrícolas."],
["Manchões","Manchão Diagonal","images/manchao-diagonal.webp","Manchão para reparo de pneus de construção diagonal.","Reparo de pneus diagonais."],
["Manchões","Manchão Radial","images/manchao-radial.webp","Manchão para reparo de pneus radiais, linha Center.","Reparo de pneus radiais."],
["Manchões","Manchão Super","images/manchao-super.webp","Manchão da linha Super para consertos em pneus.","Reparo de pneus."],
["Envelopes","Envelope interno","images/envelope-interno.webp","Envelope interno para o processo de recapagem.","Recapagem e reforma de pneus."],
["Envelopes","Envelope externo","images/envelope-externo.webp","Envelope externo para o processo de recapagem.","Recapagem e reforma de pneus."],
["Envelopes","Envelope conjugado","images/envelope-conjugado.webp","Envelope conjugado para recapagem de pneus.","Recapagem e reforma de pneus."],
["Camelback","Camelback","images/camelback.webp","Camelback em rolo para recapagem de pneus.","Recapagem de pneus."],
["Ligações e protetores","Linha Conserto","images/linha-conserto.webp","Item da linha de conserto RAYTAK, fornecido em caixa.","Conserto de pneus."],
["Ligações e protetores","Linha Protetor","images/linha-protetor.webp","Protetor da linha RAYTAK para o processo de reforma.","Reforma de pneus."],
["Acessórios e insumos","Cordão de drenagem","images/cordao-pra-drenagem.webp","Cordão para drenagem, fornecido em caixa.","Drenagem no processo de reforma."],
["Acessórios e insumos","Solvente","images/solvente.webp","Solvente RAYTAK em embalagem de 20 litros. Produto inflamável.","Preparação no processo de reforma."],
["Acessórios e insumos","Bico e tampa","images/bico-e-tampa.webp","Borracha de vedação e bico, fornecidos em caixa.","Vedação no processo de reforma."]];
const cats=[...new Set(P.map(p=>p[0]))];let cur="Todos";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
function renderP(){$("#plist").innerHTML=P.filter(p=>cur=="Todos"||p[0]==cur).map(p=>`<article class="pcard"><div class="ph"><img src="${p[2]}" alt="${p[1]} RAYTAK" width="245" height="245" loading="lazy"></div><div class="body"><h3>${p[1]}</h3><p>${p[3]}</p><dl><dt>Aplicação: </dt><dd>${p[4]}</dd><br><dt>Dados técnicos: </dt><dd>sob consulta à equipe comercial.</dd></dl><a class="btn" href="#contato" data-q="${p[1]}">Solicitar orçamento</a></div></article>`).join("");
$$("#filters button").forEach(b=>b.setAttribute("aria-pressed",b.textContent==cur))}
$("#filters").innerHTML=["Todos",...cats].map(c=>`<button type="button">${c}</button>`).join("");
$("#filters").onclick=e=>{if(e.target.tagName=="BUTTON"){cur=e.target.textContent;renderP()}};
$("#homecats").innerHTML=cats.map(c=>{const f=P.find(p=>p[0]==c);return `<a class="pcard" href="#produtos" data-cat="${c}" style="text-decoration:none"><div class="ph"><img src="${f[2]}" alt="${f[1]} RAYTAK" width="245" height="245" loading="lazy"></div><div class="body"><h3>${c}</h3><p>${P.filter(p=>p[0]==c).length} itens no catálogo</p></div></a>`}).join("");
$("#homecats").onclick=e=>{const a=e.target.closest("[data-cat]");if(a)cur=a.dataset.cat;renderP()};
document.addEventListener("click",e=>{const a=e.target.closest("[data-q]");if(a){$("#msg").value="Olá! Gostaria de solicitar orçamento do produto: "+a.dataset.q+"."}});
function route(){let h=location.hash.slice(1)||"inicio";if(!$("#"+h)||!$("#"+h).classList.contains("page"))h="inicio";
$$(".page").forEach(s=>s.classList.toggle("on",s.id==h));
$$("nav a:not(.btn)").forEach(a=>a.getAttribute("href")=="#"+h?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
const s=$("#"+h);document.title=s.dataset.title;$('meta[name="description"]').content=s.dataset.desc;
$("#nav").classList.remove("open");$(".menu").setAttribute("aria-expanded","false");window.scrollTo(0,0);if(h=="produtos")renderP()}
addEventListener("hashchange",route);route();
$(".menu").onclick=function(){const o=$("#nav").classList.toggle("open");this.setAttribute("aria-expanded",o)};
$("#cf").onsubmit=e=>{e.preventDefault();let ok=true;
const chk=(id,fn,msg)=>{const el=$("#"+id),bad=!fn(el.value.trim());el.setAttribute("aria-invalid",bad);$("#e-"+id).textContent=bad?msg:"";if(bad)ok=false};
chk("nome",v=>v.length>2,"Informe seu nome completo.");
chk("email",v=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v),"Informe um e-mail válido, como nome@empresa.com.br.");
chk("tel",v=>v.replace(/\D/g,"").length>=10,"Informe telefone com DDD.");
chk("msg",v=>v.length>=10,"Escreva uma mensagem com pelo menos 10 caracteres.");
const o=$("#ok");if(ok){const v=i=>$("#"+i).value.trim();const body="Nome: "+v("nome")+"\nEmpresa: "+v("empresa-f")+"\nE-mail: "+v("email")+"\nTelefone: "+v("tel")+"\n\n"+v("msg");location.href="mailto:raytak@raytak.com.br?subject="+encodeURIComponent($("#assunto").value+" - site")+"&body="+encodeURIComponent(body);o.textContent="Abrimos seu aplicativo de e-mail com a mensagem pronta. Se ele não abrir, escreva para raytak@raytak.com.br ou ligue (65) 3611-6870.";o.classList.add("show")}else{o.classList.remove("show");$("[aria-invalid=true]").focus()}};
