import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
test('document structure and JavaScript syntax',()=>{
 assert.ok(html.startsWith('<!doctype html>'));
 assert.equal((html.match(/<h1\b/g)||[]).length,1);
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(ids).size,ids.length);
 const refs=[...html.matchAll(/(?:aria-controls|aria-labelledby|aria-describedby|for)="([^"]+)"/g)].flatMap(m=>m[1].split(' '));
 for(const ref of refs)assert.ok(ids.includes(ref),'Missing ID: '+ref);
 assert.doesNotThrow(()=>new Function(script));
});
test('inventory math, filtering, validation and CSV safety',()=>{
 const code=script.slice(script.indexOf('const seed='),script.indexOf('let cards=load()'));
 const fn=new Function('sports',code+';return {seed,totals,visible,valid,csvCell}');
 const {seed,totals,visible,valid,csvCell}=fn(['Hockey','Baseball','Basketball','Football','Other']);
 assert.deepEqual(totals(seed()),{count:3,paid:12800,worth:14600});
 assert.equal(visible(seed(),'hockey','','name').length,1);
 assert.equal(visible(seed(),'','','value')[0].id,'1');
 assert.equal(visible(seed(),'','','gain')[0].id,'1');
 assert.equal(valid({...seed()[0],paid:-1}),false);
 assert.equal(csvCell('=1+1'),'"\'=1+1"');
 assert.equal(csvCell('a"b'),'"a""b"');
});
