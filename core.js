'use strict';
const Library = (() => {
  const key = 'saved-links-manager:v2', recovery = 'saved-links-manager:recovery';
  const uid = () => crypto.randomUUID?.() || Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');
  const fold = s => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('ł','l');
  function url(s) {
    if(typeof s !== 'string' || s.length > 8192) throw Error('badURL');
    let u;
    try { u = new URL(s.trim()); } catch { throw Error('badURL'); }
    if(!['http:','https:'].includes(u.protocol) || u.href.length > 8192) throw Error('badURL');
    return u.href;
  }
  function str(s='', max=4000) {
    if(typeof s !== 'string' || s.length > max) throw Error('invalid');
    return s.trim();
  }
  function names(arr=[]) {
    if(!Array.isArray(arr)) throw Error('invalid');
    return [...new Set(arr.map(x=>str(x,200)).filter(Boolean))];
  }
  function parse(data) {
    if(Array.isArray(data)) data={app:'saved-links-manager',version:1,links:data};
    if(data?.app!=='saved-links-manager'||![1,2].includes(data.version)||!Array.isArray(data.links)) throw Error('invalid');
    if(data.links.length>10000) throw Error('limit');
    const ids=new Set(), folders=new Set(names(data.folders));
    const num=x=>Number.isSafeInteger(x)&&x>0&&x<8640000000000000?x:0;
    const links=data.links.map(x=>{
      if(!x || !str(x.description)) throw Error('invalid');
      const id=typeof x.id==='string' && x.id && x.id.length<=100 && !ids.has(x.id)?x.id:uid();
      ids.add(id);
      const folder=str(x.folder,200);
      if(folder) folders.add(folder);
      return {id,url:url(x.url),description:str(x.description),folder,tags:names(x.tags),note:str(x.note),
        favorite:x.favorite===true,pin:x.pin===true,created:num(x.created),opened:num(x.opened),visits:num(x.visits),deleted:num(x.deleted)};
    });
    return {app:'saved-links-manager',version:2,folders:[...folders],links};
  }
  function merge(a,b) {
    const seen=new Set(a.links.map(x=>x.url));
    const links=[...a.links];
    for(const x of b.links) if(!seen.has(x.url)){seen.add(x.url);links.push(x);}
    return parse({...a,folders:[...a.folders,...b.folders],links});
  }
  function unique(data,item){
    if(data.links.some(x=>x.id!==item.id && x.url===item.url)) throw Error('duplicate');
  }
  function read(storage){
    const raw=storage.getItem(key), legacy=raw===null?storage.getItem('links'):null;
    return {raw,legacy,data:parse(JSON.parse(raw??legacy??'[]'))};
  }
  function write(storage,base,data,replace=false){
    if(storage.getItem(key)!==base.raw || (base.raw===null && storage.getItem('links')!==base.legacy)) throw Error('conflict');
    const validated=parse(data), raw=JSON.stringify(validated);
    if(replace && (base.raw??base.legacy)!==null) storage.setItem(recovery,base.raw??base.legacy);
    storage.setItem(key,raw);
    return {raw,legacy:null,data:validated};
  }
  const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  function html(data){
    const lines=['<!DOCTYPE NETSCAPE-Bookmark-file-1>','<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">','<TITLE>Bookmarks</TITLE>','<H1>Bookmarks</H1>','<DL><p>'];
    for(const folder of ['',...data.folders]){
      if(folder) lines.push('<DT><H3>'+esc(folder)+'</H3>','<DL><p>');
      for(const x of data.links) if(!x.deleted && x.folder===folder) lines.push('<DT><A HREF="'+esc(x.url)+'" ADD_DATE="'+Math.floor(x.created/1000)+'">'+esc(x.description)+'</A>');
      if(folder) lines.push('</DL><p>');
    }
    return lines.concat('</DL><p>').join('\n');
  }
  return {key,recovery,uid,fold,url,parse,merge,unique,read,write,html,esc};
})();
if(typeof module!=='undefined') module.exports=Library;
