'use strict';
const L=Library, $=id=>document.getElementById(id);
const paths={
 all:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 links:'M6 4Q6 3 8 3H16Q18 3 18 5V21L12 17 6 21Z',
 star:'m12 2 3 6.5 7 1-5 5 1.2 7-6.2-3.4-6.2 3.4 1.2-7-5-5 7-1Z',
 pin:'m15 3 6 6-2 1-5 4-1 5-8-8 5-1 4-5Z M9 15l-6 6',
 recent:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2',
 trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
 folder:'M3 6q0-2 2-2h5l3 3h6q2 0 2 2v9q0 2-2 2H5q-2 0-2-2Z',
 tag:'M3 3h9l10 10-9 9L3 12ZM8 8h.1',
 plus:'M12 5v14M5 12h14',close:'M5 5l14 14M19 5 5 19',menu:'M3 5h18M3 12h18M3 19h18',
 search:'M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 1 1 15 0M16 16l5 5',
 settings:'M3 7h5m5 0h8M3 17h9m5 0h4M13 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M17 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0',
 moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 list:'M8 5h13M8 12h13M8 19h13M3 5h.2M3 12h.2M3 19h.2',
 compact:'M3 4h18M3 9h18M3 14h18M3 19h18',
 more:'M5 12h.2m6.8 0h.2m6.8 0h.2',upload:'M12 16V3m-5 5 5-5 5 5M3 15v6h18v-6',
 copy:'M9 9h12v12H9zM5 15H3V3h12v2',edit:'M4 16 17 3l4 4L8 20l-5 1ZM14 6l4 4',
 back:'M4 10h10a6 6 0 0 1 0 12M4 10l6-6M4 10l6 6'
};
const icon=k=>k?'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(k==='more'?4:1.8)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>':'';
const words={
 library:'Biblioteka|Library',all:'Wszystkie linki|All links',star:'Ulubione|Favorites',pin:'Przypięte|Pinned',recent:'Ostatnio otwierane|Recently opened',trash:'Kosz|Trash',folders:'Kategorie|Categories',tags:'Tagi|Tags',settings:'Ustawienia|Settings',
 add:'Dodaj link|Add link',short:'Szukaj…|Search…',search:'Szukaj po nazwie, adresie lub tagu…|Search titles, URLs or tags…',menu:'Menu|Menu',close:'Zamknij|Close',theme:'Zmień motyw|Switch theme',lang:'English|Polski',grid:'Kafelki|Grid',list:'Lista|List',compact:'Widok zwarty|Compact',sort:'Sortowanie|Sort by',newest:'Najnowsze|Newest first',oldest:'Najstarsze|Oldest first',alpha:'Alfabetycznie|Alphabetical',visits:'Najczęściej otwierane|Most visited',manual:'Własna kolejność|Custom order',
 select:'Zaznacz|Select',done:'Gotowe|Done',selectAll:'Zaznacz wszystkie|Select all',move:'Przenieś|Move',restore:'Przywróć|Restore',remove:'Usuń na stałe|Delete forever',delete:'Do kosza|Move to trash',sure:'Tej operacji nie można cofnąć.|This cannot be undone.',emptyTrash:'Kosz jest pusty|Trash is empty',
 welcome:'Zapisz pierwszy link|Save your first link',intro:'Dodaj adres strony lub zaimportuj zakładki z przeglądarki. Linki zostają w tej przeglądarce.|Add a website or import your bookmarks. Your links stay in this browser.',none:'Brak wyników|No matching links',clear:'Wyczyść wyszukiwanie|Clear search',blank:'Tu jeszcze nie ma linków|No links here yet',import:'Importuj|Import',bookmarks:'Importuj zakładki|Import bookmarks',newFolder:'Nowa kategoria|New category',folder:'Kategoria|Category',uncat:'Bez kategorii|Uncategorized',rename:'Zmień nazwę|Rename',delFolder:'Usuń kategorię i zachowaj linki|Delete category and keep links',name:'Nazwa|Name',exists:'Ta nazwa już istnieje.|This name already exists.',cancel:'Anuluj|Cancel',save:'Zapisz|Save',edit:'Edytuj link|Edit link',url:'Adres strony|Website address',title:'Tytuł|Title',note:'Notatka|Note',tagHint:'Tagi oddzielone przecinkami|Comma-separated tags',clean:'Usuń parametry śledzące|Remove tracking parameters',copy:'Kopiuj adres|Copy address',copied:'Skopiowano adres|Address copied',more:'Więcej opcji|More options',show:'Pokaż więcej|Show more',undo:'Cofnij|Undo',saved:'Zapisano|Saved',deleted:'Przeniesiono do kosza|Moved to trash',
 local:'Dane są przechowywane tylko w tej przeglądarce. Wyczyszczenie danych witryny może je usunąć.|Data stays in this browser. Clearing site data can remove it.',icons:'Pobieraj ikony z Google (wysyła nazwy domen)|Get icons from Google (shares domain names)',backup:'Pobierz pełną kopię JSON|Download full JSON backup',html:'Eksportuj zakładki HTML|Export HTML bookmarks',recover:'Pobierz kopię sprzed importu|Download pre-import copy',legacy:'Pobierz oryginalną listę|Download original list',last:'Ostatni eksport JSON|Last JSON export',never:'brak|never',remind:'Od ostatniego eksportu minął miesiąc. Zapisz kopię JSON.|A month since your last export. Save a JSON backup.',importHelp:'JSON zawiera wszystkie dane linków i kosz. HTML zawiera aktywne adresy, tytuły i kategorie.|JSON includes all link data and trash. HTML includes active addresses, titles and categories.',
 merge:'Scal bez duplikatów|Merge, skipping duplicates',replace:'Zastąp całą bibliotekę wraz z koszem|Replace entire library including trash',confirm:'Potwierdzam zastąpienie danych|Confirm replacement',found:'W pliku|In file',skipped:'Pominięte adresy|Skipped addresses',duplicates:'Duplikaty przy scalaniu (w tym kosz)|Duplicates on merge (including trash)',mode:'Tryb importu|Import mode',invalid:'Nieprawidłowe dane lub format pliku.|Invalid data or file format.',limit:'Limit wynosi 10 000 linków i 20 MB na plik.|Limit of 10,000 links and 20 MB per file.',badURL:'Wprowadź poprawny adres HTTP lub HTTPS.|Enter a valid HTTP or HTTPS address.',duplicate:'Ten adres jest już w bibliotece lub koszu.|Address already in library or trash.',conflict:'Dane zmieniły się w innej karcie. Sprawdź najnowszą wersję przed zapisem.|Another tab changed the data. Review the latest version before saving.',failed:'Błąd zapisu. Sprawdź dostępne miejsce i uprawnienia przeglądarki.|Save failed. Check space and browser permissions.',broken:'Błąd odczytu. Pobierz oryginał w ustawieniach i przywróć poprawny plik JSON.|Cannot read library. Download the original in Settings and restore a valid JSON backup.',unavailable:'Pamięć przeglądarki jest niedostępna.|Browser storage unavailable.',drag:'Przeciągnij linki w tej samej grupie przypięcia.|Drag links within the same pin group.',up:'Przesuń wyżej|Move up',down:'Przesuń niżej|Move down',external:'Lista odświeżona po zmianie w innej karcie.|Library refreshed after a change in another tab.',clicks:'Otwarcia|Opens',first:'Dodano|Added',reset:'Pokaż wszystkie|Show all',toggle:'Zwiń lub rozwiń panel|Toggle sidebar',expand:'Rozwiń panel|Expand sidebar'
};
const prefKey='saved-links-manager:prefs';
let pref={},state,broken=false,disabled=false,page='all',filter='',selected=new Set(),selecting=false,limit=72,shown=[],toastTimer,dragId;
try{
  pref={theme:localStorage.getItem('theme'),icons:localStorage.getItem('saved-links-manager:icons')==='true',...JSON.parse(localStorage.getItem(prefKey)||'{}')};
}catch{}
pref.lang??=navigator.language.startsWith('pl')?'pl':'en';
pref.theme??=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
pref.view??='grid';pref.sort??='newest';
const t=k=>words[k]?.split('|')[pref.lang==='pl'?0:1]||k;
const data=()=>state.data;
function prefs(){try{localStorage.setItem(prefKey,JSON.stringify(pref))}catch{notify(t('failed'))}}
function node(tag,cls='',text=''){
  const n=document.createElement(tag);n.className=cls;n.textContent=text;return n;
}
function setup(b,key,i,fn,visible=true){
  b.title=t(key);b.setAttribute('aria-label',t(key));b.innerHTML=icon(i);
  if(visible)b.append(node('span','',t(key)));
  b.onclick=fn;return b;
}
function btn(key,i,fn,cls='',visible=true){
  const b=node('button',cls);b.type='button';return setup(b,key,i,fn,visible);
}
function notify(text,action){
  const el=$('toast');el.textContent=text;el.hidden=false;clearTimeout(toastTimer);
  if(action)el.append(btn('undo','back',()=>{el.hidden=true;action()}));
  toastTimer=setTimeout(()=>el.hidden=true,action?7000:3600);
}
function fail(msg){if($('modal').open)$('error').textContent=msg;else notify(msg)}
function load(){
  disabled=broken=false;
  try{state=L.read(localStorage)}
  catch{
    state={data:L.parse([])};
    try{state.raw=localStorage.getItem(L.key);state.legacy=state.raw===null?localStorage.getItem('links'):null;broken=true}
    catch{disabled=true}
  }
  $('warning').textContent=disabled?t('unavailable'):broken?t('broken'):'';
}
function change(fn,replace=false){
  if(disabled || (broken && !replace)){fail(t(disabled?'unavailable':'broken'));return false}
  try{
    const next=structuredClone(data());fn(next);
    state=L.write(localStorage,state,next,replace);broken=false;$('warning').textContent='';
    paint();return true;
  }catch(e){if(e.message==='conflict'){load();paint()}fail(t(Object.hasOwn(words,e.message)?e.message:'failed'));return false}
}
function toggleSide(){
  if(matchMedia('(max-width:1050px)').matches) document.body.classList.toggle('open');
  else {pref.collapsed=!pref.collapsed;prefs();document.body.classList.toggle('collapsed',pref.collapsed)}
}
function init(){
  document.documentElement.lang=pref.lang;
  document.documentElement.classList.toggle('dark',pref.theme==='dark');
  document.body.classList.toggle('collapsed',!!pref.collapsed);
  setup($('menu'),'toggle','menu',toggleSide,false);
  setup($('closeSide'),'toggle','menu',toggleSide,false);
  $('shade').onclick=toggleSide;
  setup($('close'),'close','close',close,false);
  setup($('lang'),'lang',null,()=>{pref.lang=pref.lang==='pl'?'en':'pl';prefs();init()},false);
  $('lang').textContent=pref.lang==='pl'?'EN':'PL';
  setup($('theme'),'theme',pref.theme==='dark'?'sun':'moon',()=>{pref.theme=pref.theme==='dark'?'light':'dark';prefs();init()},false);
  setup($('add'),'add','plus',()=>editor());
  setup($('settings'),'settings','settings',settings);
  setup($('more'),'show',null,()=>{limit+=72;render()});
  $('glass').innerHTML=icon('search');
  $('query').placeholder=t(innerWidth<760?'short':'search');$('query').setAttribute('aria-label',t('search'));
  $('sort').setAttribute('aria-label',t('sort'));
  $('sort').replaceChildren(...['newest','oldest','alpha','visits','recent','manual'].map(k=>new Option(t(k),k)));
  $('sort').value=pref.sort;
  $('sort').onchange=()=>{pref.sort=$('sort').value;prefs();if(pref.sort==='manual')notify(t('drag'));render()};
  $('views').replaceChildren(...['grid','list','compact'].map(k=>{
    const b=btn(k,k==='grid'?'all':k,()=>{pref.view=k;prefs();init()},pref.view===k?'active':'',false);
    b.setAttribute('aria-pressed',String(pref.view===k));return b;
  }));
  paint();
}
function go(k,value=''){
  page=k;filter=value;limit=72;selected.clear();selecting=false;$('query').value='';
  document.body.classList.remove('open');paint();window.scrollTo(0,0);
}
function paint(){
  const nav=$('nav'), live=data().links.filter(x=>!x.deleted);
  nav.replaceChildren(node('div','sectionLabel',t('library')));
  function entry(k,i,n,v=''){
    const b=btn(k,i,()=>go(k,v),page===k&&filter===v?'active':'');
    if(v){b.querySelector('span').textContent=v;b.title=v;b.setAttribute('aria-label',v)}
    b.append(node('b','',String(n)));return b;
  }
  nav.append(entry('all','links',live.length),entry('star','star',live.filter(x=>x.favorite).length),entry('pin','pin',live.filter(x=>x.pin).length),entry('recent','recent',live.filter(x=>x.opened).length),entry('trash','trash',data().links.length-live.length));
  const label=node('div','sectionLabel',t('folders'));if(data().folders.length)label.append(btn('newFolder','plus',()=>category(),'',false));nav.append(label);
  if(!data().folders.length)nav.append(btn('newFolder','plus',()=>category()));
  const folders=new Map(),tags=new Map();
  for(const x of live){
    folders.set(x.folder,(folders.get(x.folder)||0)+1);
    for(const tag of x.tags) tags.set(tag,(tags.get(tag)||0)+1);
  }
  for(const f of data().folders){
    const row=node('div','row');row.append(entry('folder','folder',folders.get(f)||0,f),btn('more','more',()=>category(f),'',false));nav.append(row);
  }
  
  if(folders.has(''))nav.append(entry('uncat','folder',folders.get('')));
  if(tags.size)nav.append(node('div','sectionLabel',t('tags')));
  for(const [tag,n] of tags)nav.append(entry('tag','tag',n,tag));
  $('title').textContent=filter||t(page);
  $('sort').disabled=['recent','trash'].includes(page);
  $('sort').hidden=$('sort').disabled;
  render();
}
function render(){
  const q=L.fold($('query').value.trim()), bin=page==='trash';
  const matches=x=>bin?x.deleted:!x.deleted&&({all:true,star:x.favorite,pin:x.pin,recent:x.opened,folder:x.folder===filter,uncat:!x.folder,tag:x.tags.includes(filter)})[page];
  shown=data().links.filter(x=>matches(x)&&(!q||L.fold([x.url,x.description,x.folder,x.note,...x.tags].join(' ')).includes(q)));
  const sort=bin?'deleted':page==='recent'?'recent':pref.sort;
  const cmp={newest:(a,b)=>b.created-a.created,oldest:(a,b)=>a.created-b.created,alpha:(a,b)=>a.description.localeCompare(b.description,pref.lang),visits:(a,b)=>b.visits-a.visits,recent:(a,b)=>b.opened-a.opened,deleted:(a,b)=>b.deleted-a.deleted,manual:()=>0};
  shown.sort((a,b)=>(!bin && page!=='recent' && b.pin-a.pin)||cmp[sort](a,b));
  $('count').textContent=shown.length;
  setup($('select'),selecting?'done':'select',null,()=>{selecting=!selecting;selected.clear();render()});
  $('select').hidden=!shown.length&&!selecting;
  const bulk=$('bulk');bulk.replaceChildren();
  if(selecting){
    const ids=[...selected];
    bulk.append(btn('selectAll',null,()=>{selected=new Set(shown.map(x=>x.id));render()}),node('b','',String(ids.length)));
    if(ids.length)bulk.append(bin?btn('restore','back',()=>moveTrash(ids,false)):btn('move','folder',()=>move(ids)),btn(bin?'remove':'delete','trash',()=>bin?destroy(ids):moveTrash(ids,true),'danger'));
  }
  const root=$('results');root.className=pref.view;root.replaceChildren();
  $('more').hidden=shown.length<=limit;
  if(!shown.length){
    const box=node('div','empty'), img=node('img');img.src='empty.svg';img.alt='';
    const start=!q&&page==='all'&&!data().links.some(x=>!x.deleted);
    box.append(img,node('h2','',t(q?'none':bin?'emptyTrash':start?'welcome':'blank')));
    if(start){
      const row=node('div','row');row.append(btn('add','plus',()=>editor(),'primary'),btn('bookmarks','upload',pick,'outline'));
      box.append(node('p','',t('intro')),row);
    }else box.append(btn(q?'clear':'reset',null,()=>go(q?page:'all',q?filter:''),'outline'));
    root.append(box);return;
  }
  const frag=document.createDocumentFragment();
  for(const x of shown.slice(0,limit)){
    const card=node('article',selected.has(x.id)?'selected':''),a=node('a'),host=new URL(x.url).hostname.replace(/^www\./,'');
    const logo=node('span','logo c'+(host.charCodeAt(0)%4),host[0].toUpperCase());
    if(pref.icons&&!selecting){
      const img=node('img');img.loading='lazy';img.alt='';img.referrerPolicy='no-referrer';
      img.onerror=()=>logo.textContent=host[0].toUpperCase();
      img.src='https://www.google.com/s2/favicons?sz=64&domain='+encodeURIComponent(host);logo.replaceChildren(img);
    }
    const label=node('div','truncate');
    function highlighted(tag,s,cls){
      const el=node(tag,cls,s),i=q?L.fold(s).indexOf(q):-1;
      if(i>=0)el.replaceChildren(s.slice(0,i),node('mark','',s.slice(i,i+q.length)),s.slice(i+q.length));
      return el;
    }
    label.append(highlighted('strong',x.description,''),highlighted('span',q&&L.fold(x.url).includes(q)?x.url:host,'domain'));
    a.append(logo,label);a.title=x.description+' — '+x.url;
    if(selecting){
      const box=node('input');box.type='checkbox';box.checked=selected.has(x.id);box.setAttribute('aria-label',x.description);
      box.onchange=()=>{box.checked?selected.add(x.id):selected.delete(x.id);render()};
      a.onclick=()=>box.click();logo.replaceChildren(box);box.onclick=e=>e.stopPropagation();
    }else{
      a.href=x.url;a.target='_blank';a.rel='noopener noreferrer';
      a.onclick=a.onauxclick=e=>{
        if(e.button>1||bin)return;
        change(d=>{const y=d.links.find(y=>y.id===x.id);y.visits++;y.opened=Date.now()});
      };
    }
    card.append(a);
    if(x.note&&pref.view==='grid')card.append(highlighted('p',x.note,'note'));
    const meta=node('div','meta');
    for(const v of [x.folder,...x.tags.slice(0,3)])if(v){
      const folder=!meta.childElementCount&&x.folder;
      const b=btn('folder',null,()=>go(folder?'folder':'tag',v),'pill');
      b.textContent=(folder?'':'#')+v;b.title=v;b.setAttribute('aria-label',v);meta.append(b);
    }
    if(meta.childElementCount&&!bin)card.append(meta);
    const actions=node('div','cardActions');
    if(bin) actions.append(btn('restore','back',()=>moveTrash([x.id],false),'',false),btn('remove','trash',()=>destroy([x.id]),'danger',false));
    else{
      for(const [k,field] of [['pin','pin'],['star','favorite']]){
        const b=btn(k,k,()=>change(d=>{const y=d.links.find(y=>y.id===x.id);y[field]=!y[field]}),k+(x[field]?' on':''),false);
        b.setAttribute('aria-pressed',String(x[field]));actions.append(b);
      }
      actions.append(btn('more','more',()=>options(x),'',false));
    }
    if(!selecting)card.append(actions);
    if(sort==='manual'&&!selecting){
      card.draggable=true;a.draggable=false;
      card.ondragstart=e=>{dragId=x.id;e.dataTransfer.setData('text/plain',x.url)};
      card.ondragend=()=>{dragId=null;document.querySelectorAll('.drop').forEach(n=>n.classList.remove('drop'))};
      card.ondragover=e=>{if(dragId&&dragId!==x.id){e.preventDefault();card.classList.add('drop')}};
      card.ondragleave=()=>card.classList.remove('drop');
      card.ondrop=e=>{e.preventDefault();card.classList.remove('drop');reorder(dragId,x.id);dragId=null};
    }
    frag.append(card);
  }
  root.append(frag);
}
function reorder(from,to){
  if(!from||from===to)return;
  change(d=>{
    const i=d.links.findIndex(x=>x.id===from),j=d.links.findIndex(x=>x.id===to);
    if(i<0||j<0||d.links[i].pin!==d.links[j].pin)throw Error('drag');
    d.links.splice(j,0,...d.links.splice(i,1));
  });
}
function close(){$('modal').close()}
function dialog(key,fields,save,submit='save'){
  document.body.classList.remove('open');
  $('heading').textContent=t(key);$('fields').replaceChildren(...fields);$('error').textContent='';
  $('buttons').replaceChildren();$('form').onsubmit=e=>{e.preventDefault();if(save&&save())close()};
  if(save){
    const ok=btn(submit,null,null,'primary');ok.type='submit';$('buttons').append(btn('cancel',null,close),ok);
  }
  if(!$('modal').open)$('modal').showModal();
  $('fields').querySelector('input,select,button')?.focus();
}
function field(key,value='',type='text',max=200){
  const label=node('label','',t(key)),el=node(type==='textarea'?'textarea':type==='select'?'select':'input');
  if(el.tagName==='INPUT')el.type=type;
  if(type==='checkbox')el.checked=value;else if(type!=='select'){el.value=value;el.maxLength=max}
  label.append(el);return [label,el];
}
function folderSelect(value){
  const pair=field('folder','','select');
  pair[1].append(new Option(t('uncat'),''),...data().folders.map(f=>new Option(f,f)));pair[1].value=value;return pair;
}
function editor(x){
  const [ul,u]=field('url',x?.url,'text',8192),[tl,title]=field('title',x?.description,'text',4000),
  [fl,f]=folderSelect(x?.folder??(page==='folder'?filter:'')),[gl,g]=field('tagHint',x?x.tags.join(', '):page==='tag'?filter:'','text',10000),
  [nl,n]=field('note',x?.note,'textarea',4000);
  u.required=true;u.placeholder='https://example.com';u.inputMode='url';
  let suggested='';
  function address(){
    let value=u.value.trim();
    if(!/^[a-z][\w+.-]*:/i.test(value)&&value)value='https://'+value;
    return L.url(value);
  }
  const clean=btn('clean',null,()=>{
    const a=new URL(address());for(const k of [...a.searchParams.keys()])if(/^(utm_|fbclid$|gclid$)/i.test(k))a.searchParams.delete(k);
    u.value=a.href;u.oninput();
  },'outline');
  u.oninput=()=>{
    clean.hidden=true;
    try{
      const a=new URL(address());clean.hidden=![...a.searchParams.keys()].some(k=>/^(utm_|fbclid$|gclid$)/i.test(k));
      if(!title.value||title.value===suggested)title.value=suggested=a.hostname.replace(/^www\./,'');
    }catch{}
  };
  if(x)u.oninput();
  const addFolder=btn('newFolder','plus',()=>{
    const pair=field('newFolder');fl.after(pair[0]);pair[1].focus();addFolder.hidden=true;f.disabled=true;newFolder=pair[1];
  });
  let newFolder;
  dialog(x?'edit':'add',[ul,clean,tl,fl,addFolder,gl,nl],()=>{
    let url;try{url=address()}catch{fail(t('badURL'));return false}
    const item={url,description:title.value.trim()||new URL(url).hostname,folder:newFolder?.value.trim()||f.value,tags:g.value.split(','),note:n.value};
    const duplicate=data().links.find(y=>y.id!==x?.id&&y.url===url);
    if(duplicate){
      fail(t('duplicate'));
      $('error').append(btn(duplicate.deleted?'restore':'edit',null,()=>{
        if(duplicate.deleted){close();moveTrash([duplicate.id],false)}
        else editor(duplicate);
      },'outline'));
      return false;
    }
    const ok=change(d=>{
      L.unique(d,{...item,id:x?.id});
      if(x){
        const y=d.links.find(y=>y.id===x.id);
        if(!y||['description','url','folder','tags','note','deleted'].some(k=>JSON.stringify(y[k])!==JSON.stringify(x[k])))throw Error('conflict');
        Object.assign(y,item);
      }else d.links.push({...item,created:Date.now()});
    });
    if(ok){if(!x)go(item.folder?'folder':'all',item.folder);notify(t('saved'))}
    return ok;
  },x?'save':'add');
}
function category(old){
  const [label,input]=field('name',old);input.required=true;
  const fields=[label];
  if(old)fields.push(btn('delFolder','trash',()=>{if(update(''))close()},'danger'));
  function update(v){
    if(!v&&!old)return false;
    const ok=change(d=>{
      if(v!==old&&d.folders.includes(v))throw Error('exists');
      if(old&&!d.folders.includes(old))throw Error('conflict');
      if(old){d.folders=d.folders.filter(f=>f!==old);for(const x of d.links)if(x.folder===old)x.folder=v}
      if(v)d.folders.push(v);
    });
    if(ok)go(v?'folder':'all',v);return ok;
  }
  dialog(old?'rename':'newFolder',fields,()=>!!input.value.trim()&&update(input.value.trim()));
}
function options(x){
  const fields=[node('strong','',x.description),node('p','hint',x.url),node('p','hint',t('clicks')+' · '+x.visits+(x.created?'  •  '+t('first')+' · '+new Date(x.created).toLocaleDateString(pref.lang):'')),
    btn('edit','edit',()=>editor(x),'outline'),btn('copy','copy',async()=>{try{await navigator.clipboard.writeText(x.url);close();notify(t('copied'))}catch{fail(x.url)}},'outline')];
  if(pref.sort==='manual'&&page!=='recent'){
    const group=shown.filter(y=>y.pin===x.pin),i=group.indexOf(x);
    for(const step of [-1,1])if(group[i+step])fields.push(btn(step<0?'up':'down',null,()=>{close();reorder(x.id,group[i+step].id)},'outline'));
  }
  fields.push(btn('delete','trash',()=>{close();moveTrash([x.id],true)},'danger'));
  dialog('more',fields);
}
function resetSelection(){selected.clear();selecting=false;render()}
function move(ids){
  const [label,f]=folderSelect('');
  dialog('move',[label],()=>{
    const ok=change(d=>{for(const x of d.links)if(ids.includes(x.id))x.folder=f.value});
    if(ok)resetSelection();return ok;
  });
}
function moveTrash(ids,del,stamp){
  const now=Date.now(), targets=new Set(ids);
  const active=new Set(data().links.filter(y=>!y.deleted).map(y=>y.url));
  if(change(d=>{
    for(const x of d.links)if(targets.has(x.id)&&(!stamp||x.deleted===stamp)){
      if(!del && !x.deleted)continue;
      if(!del&&active.has(x.url))throw Error('duplicate');
      if(!del)active.add(x.url);
      x.deleted=del?now:0;
    }
  })){
    resetSelection();
    if(del)notify(t('deleted'),()=>moveTrash(ids,false,now));
  }
}
function destroy(ids){
  dialog('remove',[node('p','',ids.length+' · '+t('sure'))],()=>{
    const ok=change(d=>{d.links=d.links.filter(x=>!x.deleted||!ids.includes(x.id))});
    if(ok)resetSelection();return ok;
  },'remove');
}
function download(text,name,ext='json'){
  const a=node('a');a.href=URL.createObjectURL(new Blob([text],{type:ext==='html'?'text/html':'application/json'}));
  a.download=name+'-'+new Date().toISOString().slice(0,10)+'.'+ext;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
function pick(){$('file').value='';$('file').click()}
function settings(){
  const [label,check]=field('icons',pref.icons,'checkbox');
  check.onchange=()=>{pref.icons=check.checked;prefs();render()};
  const fields=[node('p','hint',t('local')),label,node('p','hint',t('importHelp')),btn('import','upload',pick,'outline')];
  if(!broken&&!disabled)fields.push(btn('backup',null,()=>{
    download(JSON.stringify(data()),'saved-links');pref.last=Date.now();prefs();settings();
  },'primary'),node('p','hint',t('last')+' · '+(pref.last?new Date(pref.last).toLocaleString(pref.lang):t('never'))),
    btn('html',null,()=>download(L.html(data()),'bookmarks','html'),'outline'));
  if(!disabled){
    for(const [key,name] of [[L.recovery,'recover'],['links','legacy']]){
      const raw=localStorage.getItem(key);
      if(raw!==null)fields.push(btn(name,null,()=>download(raw,name),'outline'));
    }
    if(broken&&state.raw!==null)fields.push(btn('backup',null,()=>download(state.raw,'unreadable'),'outline'));
  }
  dialog('settings',fields);
}
function bookmarks(text){
  const template=document.createElement('template');template.innerHTML=text;
  const links=[];let skipped=0;
  for(const a of template.content.querySelectorAll('a[href]')){
    let url;try{url=L.url(a.getAttribute('href'))}catch{skipped++;continue}
    const dl=a.closest('dl'),head=dl?.previousElementSibling;
    const folder=head?.tagName==='H3'?head.textContent.trim().slice(0,200):'';
    links.push({url,description:a.textContent.trim().slice(0,4000)||new URL(url).hostname,folder,created:Number(a.getAttribute('add_date'))*1000});
  }
  if(!links.length)throw Error('invalid');
  return [L.parse(links),skipped];
}
$('file').onchange=async()=>{
  const file=$('file').files[0];if(!file)return;
  const base=state;
  try{
    if(file.size>20*1024*1024)throw Error('limit');
    const text=await file.text();
    const [incoming,skipped]=/\.html?$/i.test(file.name)||text.trimStart().startsWith('<')?bookmarks(text):[L.parse(JSON.parse(text)),0];
    const seen=new Set(data().links.map(x=>x.url));
    let duplicates=0;
    for(const x of incoming.links)if(seen.has(x.url))duplicates++;else seen.add(x.url);
    const [label,mode]=field('mode','','select'),[confirm,check]=field('confirm',false,'checkbox');
    if(!broken)mode.add(new Option(t('merge'),'merge'));
    mode.add(new Option(t('replace'),'replace'));
    mode.onchange=()=>{confirm.hidden=mode.value!=='replace';check.required=!confirm.hidden;check.checked=false};
    mode.onchange();
    dialog('import',[node('strong','',file.name),node('p','',t('found')+' · '+incoming.links.length),node('p','hint',t('skipped')+' · '+skipped+' / '+t('duplicates')+' · '+duplicates),label,confirm],()=>{
      if(base!==state){fail(t('conflict'));return false}
      const replace=mode.value==='replace';
      const ok=change(d=>Object.assign(d,replace?incoming:L.merge(d,incoming)),replace);
      if(ok){go('all');notify(t('saved'))}return ok;
    },'import');
  }catch(e){fail(t(['limit','badURL'].includes(e.message)?e.message:'invalid'))}
};
let timer;
$('query').oninput=()=>{clearTimeout(timer);timer=setTimeout(()=>{limit=72;selected.clear();render()},110)};
document.addEventListener('keydown',e=>{
  if($('modal').open)return;
  const q=$('query');
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();q.focus();q.select()}
  if(e.key==='Escape'){document.body.classList.remove('open');if(selecting)resetSelection()}
  const anchors=[...document.querySelectorAll('article>a[href]')],i=anchors.indexOf(document.activeElement);
  if(document.activeElement!==q&&i<0)return;
  if(e.key==='Enter'&&i<0){clearTimeout(timer);render();document.querySelector('article>a[href]')?.click()}
  if(['ArrowDown','ArrowUp'].includes(e.key)){
    e.preventDefault();(anchors[i+(e.key==='ArrowDown'?1:-1)]||q).focus();
  }
});
window.addEventListener('storage',e=>{
  if(e.key!==L.key&&e.key!==null&&!(e.key==='links'&&state.raw===null))return;
  load();selected.clear();paint();fail(t('external'));
});
load();init();
if(pref.last&&Date.now()-pref.last>30*86400000)notify(t('remind'));
