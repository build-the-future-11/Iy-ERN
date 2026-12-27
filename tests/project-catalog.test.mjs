import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const catalog=JSON.parse(readFileSync('src/components/project-catalog/public-project-catalog.json','utf8'));
test('the explorer covers all quant proposals and preserves the program namespace',()=>{
  assert.equal(catalog.researchRecords,88);assert.equal(catalog.programRecords,48);
  assert.equal(catalog.records.length,136);assert.equal(new Set(catalog.records.map(r=>r.id)).size,136);
  for(let n=1;n<=48;n++)assert.ok(catalog.records.some(r=>r.id.startsWith(`research:qf-${String(n).padStart(2,'0')}-`)));
  assert.ok(catalog.records.some(r=>r.id==='research:budget-fwer'));
  assert.ok(catalog.records.some(r=>r.id==='portfolio:F4A-15'));
});
test('the shared catalog contains only public card fields and project destinations',()=>{
  for(const r of catalog.records){
    assert.deepEqual(Object.keys(r).sort(),['id','title','summary','status','collection','topic','href','tags'].sort());
    assert.match(r.href,/^\/(?:research\/projects|projects)\/[a-z0-9-]+$/);
  }
  assert.doesNotMatch(JSON.stringify(catalog),/mail\.google|docs\.google|app\.notion|\/Volumes\/|\/Users\/|@/);
});
