/* =====================================================================
   ELURA · EDIT YOUR SHOP HERE
   ===================================================================== */
var ELURA = {
  whatsapp: "2348135793935",           // WhatsApp number, country code first, digits only (08135793935)
  instagram: "",                       // add your Instagram link here, e.g. "https://instagram.com/elura" (hidden while empty)
  currency: "₦",
  perInch: 0.04,                       // each extra inch adds 4% to the starting price (price = shortest length)
  filters: ["Straight", "Wavy", "Curly", "Short", "Colour"],
  products: [
    { id:"coronation", name:"The Coronation", texture:"Bone Straight",   group:"Straight", img:"the-coronation.jpg", desc:"Sleek, glossy and straight from root to tip. The one you reach for when you want to look expensive.", lengths:[12,14,16,18,20,22,24,26,28,30], price:1500000, details:[] },
    { id:"velvet",     name:"Velvet Reign",   texture:"Body Wave",       group:"Wavy",     img:"velvet-reign.jpg",   desc:"Big, soft waves with plenty of bounce. Instant glamour, every time you wear it.", lengths:[12,14,16,18,20,22,24,26,28,30], price:1000000, details:[] },
    { id:"jubilee",    name:"Golden Jubilee", texture:"Honey Curls",     group:"Curly",    img:"golden-jubilee.jpg", desc:"Soft spiral curls in honey and caramel, with a full fringe. Pure joy.", lengths:[10,12,14,16,18], price:750000, details:[] },
    { id:"regent",     name:"The Regent",     texture:"Pixie Cut",       group:"Short",    img:"the-regent.jpg",     desc:"A short, sculpted pixie with soft finger waves. Low effort, high impact.", lengths:[6,8], price:700000, details:["Raw human hair"] },
    { id:"marquise",   name:"The Marquise",   texture:"Layered Bob",     group:"Short",    img:"the-marquise.jpg",   desc:"Soft, swinging layers that frame your face and move every time you turn your head.", lengths:[10,12,14,16], price:600000, details:[] },
    { id:"countess",   name:"The Countess",   texture:"Burgundy Layers", group:"Colour",   img:"the-countess.jpg",   desc:"Our layered cut in a deep wine shade. Rich, bold and impossible to miss.", lengths:[10,12,14,16], price:350000, details:[] },
    { id:"regalia",    name:"Silk Regalia",   texture:"Silky Straight",  group:"Straight", img:"silk-regalia.jpg",   desc:"Long, liquid-smooth and deep brown. Swings when you walk and shines in every light.", lengths:[14,16,18,20,22,24,26,28,30], price:1300000, details:[] },
    { id:"baroness",   name:"The Baroness",   texture:"Chestnut Blowout", group:"Colour",  img:"the-baroness.jpg",   desc:"Big, bouncy layers in a warm chestnut with copper light. A salon blowout that lasts.", lengths:[14,16,18,20,22,24], price:900000, details:[] },
    { id:"empress",    name:"The Empress",    texture:"Burgundy Curls",  group:"Curly",    img:"the-empress.jpg",    desc:"Deep wine curls with serious volume. Wear it down, or snatch it into a high pony.", lengths:[14,16,18,20,22,24,26], price:1100000, details:[] },
    { id:"heiress",    name:"The Heiress",    texture:"Sleek Bob",       group:"Short",    img:"the-heiress.jpg",    desc:"A blunt, glossy bob that sits just above the shoulders. Clean, sharp, timeless.", lengths:[10,12,14], price:450000, details:[] }
  ],
  services: [
    { name:"Wig installation", desc:"A clean, flat, natural-looking install. Lace melted, finished and styled before you leave.", img:"svc-install.jpg" },
    { name:"Styling",          desc:"Curls, flips, layers or a fresh part. Bring a picture and we will match it.", img:"svc-styling.jpg" },
    { name:"Revamping",        desc:"Wash, treat and restyle the wig you already love so it looks new again.", img:"svc-revamp.jpg" },
    { name:"Consultation",     desc:"Not sure what will suit you? We help you choose the texture, length and colour.", img:"svc-consult.jpg" }
  ],
  hours: ["9:00 AM","10:00 AM","11:00 AM","12:00 PM","1:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM","6:00 PM"],
  faq: [
    ["How do I place an order?","Choose your style and inches, add it to your bag, then check out with your details. Your order opens in our WhatsApp ready to send, and we confirm everything with you."],
    ["Can I choose my length?","Yes. Tap any style to see the inches available and pick the one you want."],
    ["How do I pay?","Once we confirm your order on WhatsApp, we send you our payment details."],
    ["Do you deliver?","Add your address at checkout and we confirm delivery cost and timing on WhatsApp. You can also choose pickup."],
    ["Do you install and revamp wigs?","Yes. Use the booking form under Services and we will confirm your slot on WhatsApp."]
  ]
};
/* ===================================================================== */

(function(){
  var E=ELURA,$=function(i){return document.getElementById(i)};
  function wa(t){return 'https://wa.me/'+E.whatsapp+(t?'?text='+encodeURIComponent(t):'')}
  function go(url){var a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove()}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function find(id){return E.products.filter(function(p){return p.id===id})[0]}
  function money(n){return E.currency+Number(n).toLocaleString('en-NG')}
  function priceFor(p,l){if(!p.price)return 0;var v=p.price*Math.pow(1+(E.perInch||0),l-p.lengths[0]);return Math.round(v/5000)*5000}
  function price(p,l){if(!p.price)return 'Price on request';return l?money(priceFor(p,l)):'From '+money(p.price)}
  function on(id,ev,fn){var el=$(id);if(el)el.addEventListener(ev,fn)}
  var hello='Hello Elura, I would love to know more about your hair.';
  ['closeWa','footWa','fab','faqWa'].forEach(function(i){if($(i))$(i).href=wa(hello)});
  if($('footIg')){if(E.instagram)$('footIg').href=E.instagram;else $('footIg').parentNode.hidden=true} if($('yr'))$('yr').textContent=new Date().getFullYear();

  /* page transition: a brown curtain with the crest between pages */
  var veil=$('veil');
  if(veil){
    if(veil.classList.contains('arrive')){requestAnimationFrame(function(){requestAnimationFrame(function(){veil.classList.remove('arrive');veil.classList.add('leave')})})}
    document.addEventListener('click',function(e){
      var a=e.target.closest('a[href]');if(!a||a.target==='_blank'||e.metaKey||e.ctrlKey||e.shiftKey)return;
      var href=a.getAttribute('href');var toCol=/collection\.html/.test(href)&&!document.body.classList.contains('page');var toHome=/^\.\//.test(href)&&document.body.classList.contains('page');
      if(!toCol&&!toHome)return;
      if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
      e.preventDefault();veil.classList.remove('leave','arrive');veil.classList.add('in');setTimeout(function(){location.href=a.href},720);
    });
    addEventListener('pageshow',function(ev){if(ev.persisted){veil.classList.remove('in','arrive');veil.classList.add('leave')}});
  }

  /* header */
  function hdr(){var t=$('top');if(t)t.classList.toggle('solid',scrollY>40||($('mob')&&!$('mob').hidden)||document.body.classList.contains('page'))}
  addEventListener('scroll',hdr,{passive:true});hdr();
  on('menuBtn','click',function(){var m=$('mob');m.hidden=!m.hidden;this.setAttribute('aria-expanded',!m.hidden);hdr()});
  on('mob','click',function(e){if(e.target.closest('a')){this.hidden=true;hdr()}});

  /* product cards */
  function card(p,feat){
    return '<article class="pcard rv'+(feat?' feat':'')+'" data-g="'+p.group+'" data-id="'+p.id+'">'+
      '<button class="pimg" type="button" data-qv="'+p.id+'" aria-label="View '+esc(p.name)+'"><img src="'+p.img+'" alt="'+esc(p.name)+', '+esc(p.texture)+'" loading="lazy" decoding="async"><span class="qvt">Choose length</span></button>'+
      '<div class="pmeta"><div><h3>'+p.name+'</h3><small>'+p.texture+'</small></div><span class="price">'+price(p)+'</span></div></article>';
  }
  var home=$('homeGrid');
  if(home){home.innerHTML=E.products.slice(0,4).map(function(p){return card(p)}).join('');
    var vl=$('viewAll');if(vl)vl.textContent='View all '+E.products.length+' styles';}

  /* collection page */
  var cg=$('colGrid');
  if(cg){
    var cur='All';
    $('tabs').innerHTML=['All'].concat(E.filters).map(function(t){var n=t==='All'?E.products.length:E.products.filter(function(p){return p.group===t}).length;return n?'<button role="tab" type="button" data-tab="'+t+'">'+(t==='All'?'All styles':t)+' <sup>'+n+'</sup></button>':''}).join('');
    function draw(){
      var list=E.products.filter(function(p){return cur==='All'||p.group===cur});
      cg.className='cgrid';
      cg.innerHTML=list.map(function(p){return card(p)}).join('');
      document.querySelectorAll('#tabs button').forEach(function(b){b.setAttribute('aria-selected',b.dataset.tab===cur)});
    }
    $('tabs').onclick=function(e){var b=e.target.closest('button');if(b){cur=b.dataset.tab;draw()}};
    var h=(location.hash||'').replace('#','');if(E.filters.indexOf(h)>-1)cur=h;
    draw();
  }


  /* video hero: phone gets the vertical cut, laptop the 16:9 film */
  var vb=$('vbg');
  if(vb){
    var small=matchMedia('(max-width: 900px)').matches;
    vb.poster=small?'hero-poster-mobile.jpg':'hero-poster.jpg';
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){vb.src=small?'hero-mobile.mp4':'hero-desktop.mp4';vb.muted=true;var pp=vb.play();if(pp&&pp.catch)pp.catch(function(){})}
    else if($('vplay'))$('vplay').hidden=true;
    on('vplay','click',function(){if(vb.paused){vb.play();this.setAttribute('aria-label','Pause the film');this.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor"><rect x="7" y="5" width="3.2" height="14" rx="1"/><rect x="13.8" y="5" width="3.2" height="14" rx="1"/></svg>'}else{vb.pause();this.setAttribute('aria-label','Play the film');this.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>'}});
  }

  /* runway hero */
  if($('rstage')){
    var RS=E.products,ri=0,rt,rReduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    $('rstage').innerHTML=RS.map(function(p,k){return '<div class="rslide'+(k===0?' on':'')+'"><img class="amb" src="'+p.img+'" alt=""><div class="fg"><img src="'+p.img+'" alt="'+esc(p.name)+', '+esc(p.texture)+'"'+(k>1?' loading="lazy" decoding="async"':'')+'></div></div>'}).join('');
    $('rBars').innerHTML=RS.map(function(p){return '<button type="button" aria-label="Show '+esc(p.name)+'"><i></i></button>'}).join('');
    var rShow=function(n){ri=(n+RS.length)%RS.length;var p=RS[ri];
      [].forEach.call($('rstage').children,function(d,k){d.classList.toggle('on',k===ri)});
      [].forEach.call($('rBars').children,function(b,k){b.classList.remove('on');b.classList.toggle('done',k<ri);void b.offsetWidth;if(k===ri&&!rReduce)b.classList.add('on')});
      $('rTex').textContent=p.texture;$('rName').textContent=p.name;$('rPrice').textContent=price(p);$('rShop').dataset.qv=p.id;
      $('rCount').textContent=('0'+(ri+1)).slice(-2)+' / '+('0'+RS.length).slice(-2);
      var inf=$('rInfo');inf.classList.remove('swap');void inf.offsetWidth;inf.classList.add('swap');
      clearTimeout(rt);if(!rReduce)rt=setTimeout(function(){rShow(ri+1)},6000)};
    $('rBars').onclick=function(e){var b=e.target.closest('button');if(b)rShow([].indexOf.call($('rBars').children,b))};
    setTimeout(function(){rShow(0)},rReduce?0:1900);
    $('rTex').textContent=RS[0].texture;$('rName').textContent=RS[0].name;$('rPrice').textContent=price(RS[0]);$('rShop').dataset.qv=RS[0].id;
  }

  /* quick view */
  var qvSel={};
  function openQV(id,keep){
    var p=find(id),q=$('qv');if(!p||!q)return;
    var def=p.lengths[Math.min(4,p.lengths.length-1)];qvSel={id:id,l:def};
    $('qvImg').src=p.img;$('qvImg').alt=p.name+', '+p.texture;
    $('qvTex').textContent=p.texture;$('qvName').textContent=p.name;$('qvDesc').textContent=p.desc;$('qvPrice').textContent=price(p,def);if($('qvDet')){$('qvDet').innerHTML=(p.details||[]).map(function(d){return '<li>'+esc(d)+'</li>'}).join('');$('qvDet').hidden=!(p.details&&p.details.length)}
    $('qvLen').innerHTML=p.lengths.map(function(l){return '<button type="button" data-l="'+l+'" aria-pressed="'+(l===def)+'">'+l+'"</button>'}).join('');
    $('qvSel').textContent=def+' inches';
    $('qvNow').href=wa('Hello Elura, I would like to order '+p.name+' ('+p.texture+'), '+def+' inches.');
    qvNavUpdate();if(keep)return;q.hidden=false;requestAnimationFrame(function(){q.classList.add('on')});document.documentElement.style.overflow='hidden';
    setTimeout(function(){$('qvClose').focus()},50);
  }
  function closeQV(){var q=$('qv');if(!q||q.hidden)return;q.classList.remove('on');document.documentElement.style.overflow='';setTimeout(function(){q.hidden=true},300)}
  var qvList=[],qvIdx=0;
  function qvNavUpdate(){var n=qvList.length;if(!$('qvNav'))return;$('qvNav').hidden=n<2;$('qvCount').textContent=(qvIdx+1)+' / '+n;
    var pv=find(qvList[(qvIdx-1+n)%n]),nx=find(qvList[(qvIdx+1)%n]);$('qvPrevName').textContent=pv?pv.name:'';$('qvNextName').textContent=nx?nx.name:''}
  function qvStep(d){if(qvList.length<2)return;qvIdx=(qvIdx+d+qvList.length)%qvList.length;var p=$('qvp');p.classList.remove('slideL','slideR');void p.offsetWidth;p.classList.add(d>0?'slideL':'slideR');openQV(qvList[qvIdx],true)}
  document.addEventListener('click',function(e){var b=e.target.closest('[data-qv]');if(!b)return;e.preventDefault();
    var grid=b.closest('#colGrid,#homeGrid');
    qvList=grid?[].map.call(grid.querySelectorAll('.pcard:not([hidden])'),function(c){return c.dataset.id}):E.products.map(function(p){return p.id});
    if(!grid&&$('colGrid'))qvList=[].map.call($('colGrid').querySelectorAll('.pcard'),function(c){return c.dataset.id});
    qvIdx=Math.max(0,qvList.indexOf(b.dataset.qv));openQV(b.dataset.qv)});
  on('qvPrev','click',function(){qvStep(-1)});on('qvNext','click',function(){qvStep(1)});
  addEventListener('keydown',function(e){var q=$('qv');if(!q||q.hidden)return;if(e.key==='ArrowRight')qvStep(1);if(e.key==='ArrowLeft')qvStep(-1)});
  (function(){var q=$('qv');if(!q)return;var x0=null,y0=0;q.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
    q.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)qvStep(dx<0?1:-1);x0=null},{passive:true})})();
  on('qvClose','click',closeQV);on('qvBg','click',closeQV);
  on('qvLen','click',function(e){var b=e.target.closest('button');if(!b)return;qvSel.l=+b.dataset.l;this.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});$('qvSel').textContent=qvSel.l+' inches';var p=find(qvSel.id);$('qvPrice').textContent=price(p,qvSel.l);$('qvNow').href=wa('Hello Elura, I would like to order '+p.name+' ('+p.texture+'), '+qvSel.l+' inches.')});
  on('qvAdd','click',function(){addToBag(qvSel.id,qvSel.l);closeQV()});

  /* bag + checkout */
  var bag=[],view='bag',lastMsg='';try{bag=JSON.parse(localStorage.getItem('elura-bag')||'[]').filter(function(i){return find(i.id)})}catch(x){}
  var cust={name:'',phone:'',email:'',method:'Delivery',address:'',city:'',state:'',country:'Nigeria',note:''};
  try{Object.assign(cust,JSON.parse(localStorage.getItem('elura-cust')||'{}'))}catch(x){}

  /* countries + states for checkout */
  var REGIONS={
    'Nigeria':['Abia','Adamawa','Akwa Ibom','Anambra','Bauchi','Bayelsa','Benue','Borno','Cross River','Delta','Ebonyi','Edo','Ekiti','Enugu','FCT (Abuja)','Gombe','Imo','Jigawa','Kaduna','Kano','Katsina','Kebbi','Kogi','Kwara','Lagos','Nasarawa','Niger','Ogun','Ondo','Osun','Oyo','Plateau','Rivers','Sokoto','Taraba','Yobe','Zamfara'],
    'Ghana':['Ahafo','Ashanti','Bono','Bono East','Central','Eastern','Greater Accra','North East','Northern','Oti','Savannah','Upper East','Upper West','Volta','Western','Western North'],
    'United Kingdom':['England','Northern Ireland','Scotland','Wales'],
    'United States':['Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware','District of Columbia','Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana','Maine','Maryland','Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada','New Hampshire','New Jersey','New Mexico','New York','North Carolina','North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina','South Dakota','Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia','Wisconsin','Wyoming'],
    'Canada':['Alberta','British Columbia','Manitoba','New Brunswick','Newfoundland and Labrador','Northwest Territories','Nova Scotia','Nunavut','Ontario','Prince Edward Island','Quebec','Saskatchewan','Yukon'],
    'South Africa':['Eastern Cape','Free State','Gauteng','KwaZulu-Natal','Limpopo','Mpumalanga','North West','Northern Cape','Western Cape']
  };
  var POPULAR=['Nigeria','Ghana','United Kingdom','United States','Canada','South Africa'];
  var CODES='AD AE AF AG AL AM AO AR AT AU AZ BA BB BD BE BF BG BH BI BJ BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CL CM CN CO CR CU CV CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FR GA GB GD GE GH GM GN GQ GR GT GW GY HK HN HR HT HU ID IE IL IN IQ IR IS IT JM JO JP KE KG KH KM KN KR KW KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MK ML MM MN MR MT MU MV MW MX MY MZ NA NE NG NI NL NO NP NZ OM PA PE PG PH PK PL PT PY QA RO RS RU RW SA SC SD SE SG SI SK SL SN SO SR SS ST SV SY SZ TD TG TH TJ TL TM TN TR TT TW TZ UA UG US UY UZ VC VE VN YE ZA ZM ZW'.split(' ');
  var ALL=(function(){var dn=null;try{dn=new Intl.DisplayNames(['en'],{type:'region'})}catch(x){}
    return CODES.map(function(c){var n=dn?dn.of(c):c;return n==='United States'||n==='United Kingdom'?n:n}).filter(function(n){return POPULAR.indexOf(n)<0}).sort()})();
  function countryOptions(sel){
    return '<optgroup label="Popular">'+POPULAR.map(function(c){return '<option'+(c===sel?' selected':'')+'>'+c+'</option>'}).join('')+'</optgroup>'+
      '<optgroup label="All countries">'+ALL.map(function(c){return '<option'+(c===sel?' selected':'')+'>'+esc(c)+'</option>'}).join('')+'</optgroup>';
  }
  function stateControl(){
    var list=REGIONS[cust.country];
    if(list)return '<select data-f="state" autocomplete="address-level1"><option value="">Select '+(cust.country==='Ghana'?'region':cust.country==='Canada'||cust.country==='South Africa'?'province':cust.country==='United Kingdom'?'nation':'state')+'</option>'+list.map(function(r){return '<option'+(r===cust.state?' selected':'')+'>'+r+'</option>'}).join('')+'</select>';
    return '<input data-f="state" autocomplete="address-level1" placeholder="State, region or province" value="'+esc(cust.state)+'">';
  }
  function save(){try{localStorage.setItem('elura-bag',JSON.stringify(bag));localStorage.setItem('elura-cust',JSON.stringify(cust))}catch(x){}}
  function count(){var n=bag.reduce(function(s,i){return s+i.q},0);if($('cnt')){$('cnt').textContent=n;$('cnt').hidden=!n}}
  function toast(t,act){var el=$('toast');el.innerHTML='<span>'+esc(t)+'</span>'+(act?'<button type="button" id="tView">View bag</button>':'');el.classList.add('on');if(act)$('tView').onclick=openBag;clearTimeout(toast.t);toast.t=setTimeout(function(){el.classList.remove('on')},3000)}
  function line(i){var p=find(i.id);return p.name+' ('+p.texture+'), '+i.l+' inches x'+i.q+(p.price?' · '+money(priceFor(p,i.l)*i.q):' · price on request')}
  function totals(){var t=0,unpriced=0;bag.forEach(function(i){var p=find(i.id);if(p.price)t+=priceFor(p,i.l)*i.q;else unpriced++});return {t:t,u:unpriced}}
  function addToBag(id,l){var ex=bag.filter(function(i){return i.id===id&&i.l===l})[0];if(ex)ex.q++;else bag.push({id:id,l:l,q:1});if(view==='done')view='bag';save();count();toast(find(id).name+', '+l+' inches, added',true)}
  function render(){
    count();document.querySelectorAll('#stepper [data-s]').forEach(function(s){s.classList.toggle('on',s.dataset.s===view)});
    var B=$('dBody'),F=$('dFoot');B.oninput=null;
    if(view==='bag'){
      $('dTitle').textContent='Your bag';
      B.innerHTML=bag.length?bag.map(function(i,k){var p=find(i.id);return '<div class="it"><div class="im"><img src="'+p.img+'" alt=""></div><div><b>'+p.name+'</b><small>'+p.texture+' &middot; '+i.l+' inches</small><br><small class="ip">'+price(p,i.l)+'</small><br><span class="qty"><button type="button" data-k="'+k+'" data-d="-1" aria-label="One less">&minus;</button><span>'+i.q+'</span><button type="button" data-k="'+k+'" data-d="1" aria-label="One more">+</button></span></div><button class="rm" type="button" data-rm="'+k+'">Remove</button></div>'}).join('')+
        (function(){var T=totals();return '<div class="sum"><div><span>Items</span><span>'+bag.reduce(function(s,i){return s+i.q},0)+'</span></div><div class="tot"><span>Subtotal</span><span>'+money(T.t)+(T.u?' + '+T.u+' on request':'')+'</span></div><div><span>Delivery</span><span>Confirmed on WhatsApp</span></div></div>'})()
        :'<div class="empty"><b>Your bag is empty</b>Choose your crown from the collection.</div>';
      F.innerHTML=bag.length?'<button class="btn dark" type="button" id="toCo">Continue to checkout</button>':'<a class="btn out" href="collection.html" id="shopNow">Shop the collection</a>';
      if(bag.length)$('toCo').onclick=function(){view='co';render()};
    } else if(view==='co'){
      $('dTitle').textContent='Checkout';
      B.innerHTML='<div class="co">'+
        '<div class="sum" style="border-bottom:1px solid var(--line)">'+bag.map(function(i){return '<div><span>'+esc(line(i))+'</span></div>'}).join('')+(function(){var T=totals();return '<div class="tot"><span>Subtotal</span><span>'+money(T.t)+(T.u?' + '+T.u+' on request':'')+'</span></div>'})()+'</div>'+
        '<label>Full name *<input data-f="name" autocomplete="name" value="'+esc(cust.name)+'"></label>'+
        '<div class="two"><label>WhatsApp number *<input data-f="phone" type="tel" autocomplete="tel" value="'+esc(cust.phone)+'"></label><label>Email<input data-f="email" type="email" autocomplete="email" value="'+esc(cust.email)+'"></label></div>'+
        '<div><label style="margin-bottom:10px">How would you like to receive it?</label><div class="seg" id="method">'+['Delivery','Pickup'].map(function(m){return '<button type="button" aria-pressed="'+(cust.method===m)+'">'+m+'</button>'}).join('')+'</div></div>'+
        '<div id="addr"'+(cust.method==='Pickup'?' hidden':'')+' style="display:grid;gap:20px"><label>Delivery address *<input data-f="address" autocomplete="street-address" placeholder="House number and street" value="'+esc(cust.address)+'"></label>'+
        '<div class="two"><label>Country *<select data-f="country" autocomplete="country-name">'+countryOptions(cust.country)+'</select></label><label id="stateWrap">State *'+stateControl()+'</label></div>'+
        '<label>City or town *<input data-f="city" autocomplete="address-level2" value="'+esc(cust.city)+'"></label></div>'+
        '<label>Order note<textarea data-f="note" placeholder="Colour, density, a date you need it by...">'+esc(cust.note)+'</textarea></label>'+
        '<p class="msg" id="coMsg">Price, payment and delivery are confirmed with you on WhatsApp.</p></div>';
      F.innerHTML='<button class="btn dark" type="button" id="place">Place order on WhatsApp</button><button class="back" type="button" id="back">Back to bag</button>';
      $('back').onclick=function(){view='bag';render()};
      $('method').onclick=function(e){var b=e.target.closest('button');if(!b)return;cust.method=b.textContent;save();this.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});$('addr').hidden=cust.method==='Pickup'};
      B.oninput=function(e){var f=e.target.dataset.f;if(!f)return;cust[f]=e.target.value;e.target.classList.remove('err');
        if(f==='country'){cust.state='';var w=$('stateWrap');w.innerHTML=(REGIONS[cust.country]?(cust.country==='Ghana'?'Region':cust.country==='Canada'||cust.country==='South Africa'?'Province':cust.country==='United Kingdom'?'Nation':'State'):'State or region')+' *'+stateControl()}
        save()};
      $('place').onclick=place;
    } else {
      $('dTitle').textContent='Almost done';
      B.innerHTML='<div class="done"><img src="logo-mark.png" alt="" style="width:70px;margin:0 auto"><b>Your order is ready to send</b><p>WhatsApp has opened with your order. Tap send and we will confirm everything with you.</p><a class="btn out" id="again" target="_blank" rel="noopener">Open WhatsApp again</a></div>';
      F.innerHTML='<button class="btn dark" type="button" id="fin">Done, clear my bag</button>';
      $('again').href=wa(lastMsg);
      $('fin').onclick=function(){bag=[];save();view='bag';render();closeBag()};
    }
  }
  function place(){
    var need=['name','phone'].concat(cust.method==='Delivery'?['address','country','state','city']:[]),miss=[];
    need.forEach(function(f){var el=document.querySelector('[data-f="'+f+'"]');if(!String(cust[f]||'').trim()){miss.push(f);el.classList.add('err')}});
    if(miss.length){$('coMsg').textContent='Please fill in the fields marked with *.';$('coMsg').className='msg bad';document.querySelector('.err').focus();return}
    var T=totals();var msg='Hello Elura, I would like to place an order.\n\nORDER\n'+bag.map(function(i,k){return (k+1)+'. '+line(i)}).join('\n')+'\nSubtotal: '+money(T.t)+(T.u?' (+ '+T.u+' item(s) priced on request)':'')+'\n(Delivery to be confirmed)'+
      '\n\nMY DETAILS\nName: '+cust.name+'\nWhatsApp: '+cust.phone+(cust.email?'\nEmail: '+cust.email:'')+'\nMethod: '+cust.method+
      (cust.method==='Delivery'?'\nAddress: '+cust.address+', '+cust.city+', '+cust.state+', '+cust.country:'')+(cust.note?'\nNote: '+cust.note:'');
    lastMsg=msg;go(wa(msg));view='done';render();
  }
  function openBag(){if(view!=='done')view='bag';render();$('drawer').classList.add('on');$('scrim').classList.add('on');$('drawer').setAttribute('aria-hidden','false');$('toast').classList.remove('on')}
  function closeBag(){$('drawer').classList.remove('on');$('scrim').classList.remove('on');$('drawer').setAttribute('aria-hidden','true')}
  on('bagBtn','click',openBag);on('closeBag','click',closeBag);on('scrim','click',closeBag);
  addEventListener('keydown',function(e){if(e.key==='Escape'){closeBag();closeQV()}});
  on('dBody','click',function(e){
    var d=e.target.closest('[data-d]');if(d){var i=bag[+d.dataset.k];i.q=Math.max(1,i.q+ +d.dataset.d);save();render();return}
    var r=e.target.closest('[data-rm]');if(r){bag.splice(+r.dataset.rm,1);save();render()}
  });
  count();

  /* services + booking (home page only) */
  if($('svcs')){
    $('svcs').innerHTML=E.services.map(function(s,k){return '<a class="srow" href="#book" data-svc="'+esc(s.name)+'" data-k="'+k+'"><div><h3>'+s.name+'</h3><p>'+s.desc+'</p></div><span class="sgo">Book</span><span class="sthumb"><img src="'+s.img+'" alt="'+esc(s.name)+'" loading="lazy" decoding="async"></span><span class="snum">0'+(k+1)+' / 0'+E.services.length+'</span></a>'}).join('');
    if($('svcPic')){$('svcPic').innerHTML=E.services.map(function(s,k){return '<img src="'+s.img+'" alt="" loading="lazy" decoding="async"'+(k===0?' class="on"':'')+'>'}).join('');$('svcPic').dataset.cap=E.services[0].name;
      var setS=function(k){[].forEach.call($('svcs').children,function(r,i){r.classList.toggle('on',i===k)});[].forEach.call($('svcPic').children,function(im,i){im.classList.toggle('on',i===k)});$('svcPic').dataset.cap=E.services[k].name};

      $('svcs').addEventListener('focusin',function(e){var r=e.target.closest('.srow');if(r)setS(+r.dataset.k)});}
  }
  if($('bService')){
    $('bService').innerHTML=E.services.map(function(s){return '<option>'+esc(s.name)+'</option>'}).join('');
    $('bTime').innerHTML=E.hours.map(function(h){return '<option>'+h+'</option>'}).join('');
    document.addEventListener('click',function(e){var a=e.target.closest('[data-svc]');if(a)$('bService').value=a.dataset.svc});
    $('bDate').min=new Date().toISOString().slice(0,10);
    $('bookForm').oninput=function(e){e.target.classList.remove('err')};
    $('bookForm').onsubmit=function(e){
      e.preventDefault();var miss=[];
      ['bName','bPhone','bDate'].forEach(function(f){var el=$(f);if(!el.value.trim()){el.classList.add('err');miss.push(el)}});
      if(miss.length){$('bMsg').textContent='Please add your name, phone number and a preferred date.';$('bMsg').className='msg bad';miss[0].focus();return}
      $('bMsg').textContent='Opening WhatsApp with your request.';$('bMsg').className='msg';
      var nice=new Date($('bDate').value+'T12:00').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
      go(wa('Hello Elura, I would like to book an appointment.\n\nService: '+$('bService').value+'\nDate: '+nice+'\nTime: '+$('bTime').value+'\nName: '+$('bName').value.trim()+'\nPhone: '+$('bPhone').value.trim()+($('bNote').value.trim()?'\nNotes: '+$('bNote').value.trim():'')));
    };
  }
  if($('faqList'))$('faqList').innerHTML=E.faq.map(function(f,i){return '<details'+(i===0?' open':'')+'><summary>'+f[0]+'<i></i></summary><p>'+f[1]+'</p></details>'}).join('');
  if($('fShop'))$('fShop').innerHTML=E.filters.map(function(t){return '<li><a href="collection.html#'+t+'">'+t+'</a></li>'}).join('');
  if($('fSvc'))$('fSvc').innerHTML=E.services.map(function(s){return '<li><a href="./#book">'+s.name+'</a></li>'}).join('');

  /* reveal (below the first screen only) + texture parallax */
  if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.remove('pre');en.target.classList.add('play');io.unobserve(en.target)}})},{rootMargin:'0px 0px -12% 0px'});
    var watch=function(){document.querySelectorAll('.rv:not(.play):not(.pre)').forEach(function(el){if(el.getBoundingClientRect().top>innerHeight){el.classList.add('pre');io.observe(el)}else el.classList.add('play')})};
    watch();if(cg)$('tabs').addEventListener('click',function(){setTimeout(watch,0)});
    var tq=$('tqImg');if(tq)addEventListener('scroll',function(){var r=tq.parentNode.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){tq.style.transform='translateY('+((r.top+r.height/2-innerHeight/2)*-.06)+'px)'}},{passive:true});
  } else document.querySelectorAll('.rv').forEach(function(el){el.classList.add('play')});
})();
