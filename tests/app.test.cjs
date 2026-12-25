const {test}=require('node:test');
const assert=require('node:assert/strict');
const L=require('../core.js');
const a={description:'A',url:'https://example.org'},b={description:'B',url:'https://example.net'};
function storage(legacy=[a,b]){
  const values=new Map([['links',JSON.stringify(legacy)]]);
  return {getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)};
}
test('legacy list survives migration; stable IDs persist',()=>{
  const s=storage(), before=L.read(s);
  L.write(s,before,before.data);
  assert.deepEqual(L.read(s).data,before.data);
  assert.equal(s.getItem('links'),JSON.stringify([a,b]));
});
test('v1 exports merge, normalized duplicates skipped, ID collisions repaired',()=>{
  const d=L.parse([{...a,id:'a'}]);
  const m=L.merge(d,L.parse({app:'saved-links-manager',version:1,links:[a,{...b,id:'a'},b]}));
  assert.equal(m.links.length,2);
  assert.notEqual(m.links[1].id,'a');
});
test('JSON round trip retains tags, pins, notes, trash and category order',()=>{
  const d=L.parse([{...a,folder:'Docs',tags:['PLC','PLC'],note:'abc',favorite:true,pin:true,visits:2,opened:3,deleted:4}]);
  d.folders.push('Empty');
  assert.deepEqual(L.parse(JSON.parse(JSON.stringify(d))),d);
  assert.deepEqual(d.links[0].tags,['PLC']);
});
test('all rows validated before replacement',()=>{
  const s=storage(),base=L.read(s);
  for(const entry of [null,{}, {...a,description:' '},{...a,url:'javascript:alert(1)'},{...a,tags:'oops'}])
    assert.throws(()=>L.write(s,base,[a,entry],true));
  assert.equal(s.getItem(L.recovery),null);
  assert.equal(s.getItem(L.key),null);
});
test('stale tab cannot overwrite a change',()=>{
  const s=storage(),base=L.read(s);
  L.write(s,base,[b]);
  assert.throws(()=>L.write(s,base,[a]),/conflict/);
  assert.equal(L.read(s).data.links[0].description,'B');
});
test('failed write leaves the previous list accessible',()=>{
  const s=storage(),base=L.read(s);
  s.setItem=()=>{throw Error('quota')};
  assert.throws(()=>L.write(s,base,[b]),/quota/);
  assert.equal(L.read(s).data.links.length,2);
});
test('corrupt data can be replaced with recoverable original',()=>{
  const s=storage();s.setItem(L.key,'invalid');
  assert.throws(()=>L.read(s));
  L.write(s,{raw:'invalid'},[a],true);
  assert.equal(s.getItem(L.recovery),'invalid');
});
test('reject unsafe addresses and unsupported backups',()=>{
  for(const url of ['data:text/html,test','file:///a','javascript:void(0)','ftp://example.com',''])assert.throws(()=>L.url(url));
  assert.throws(()=>L.parse({version:3,links:[]}));
  assert.throws(()=>L.parse(Array(10001).fill(a)),/limit/);
});
test('HTML escapes text, preserves query strings, excludes trash',()=>{
  const html=L.html(L.parse([{...a,folder:'A&B',description:'<img>',url:a.url+'?x=1&y=2'},{...b,deleted:1}]));
  assert.match(html,/&lt;img&gt;/);assert.match(html,/A&amp;B/);assert.match(html,/x=1&amp;y=2/);assert.doesNotMatch(html,/example.net/);
});
test('editing own address permitted, duplicate including in trash rejected',()=>{
  const d=L.parse([{...a,deleted:1}]);
  L.unique(d,d.links[0]);
  assert.throws(()=>L.unique(d,{url:L.url(a.url)}),/duplicate/);
});
test('Polish insensitive search',()=>assert.equal(L.fold('Żółć ŁĄKA'),'zolc laka'));
