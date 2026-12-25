'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const cp = require('node:child_process');
const path = require('node:path');
const root = __dirname;
const baseline = 'a8a3091b4c674e68a99c26253072c57e5b3f7926';
function load(source) {
  const context = vm.createContext({});
  vm.runInContext(source, context);
  return JSON.parse(vm.runInContext('JSON.stringify({plan: PLAN, skills: SKILLS})', context));
}
const old = load(cp.execFileSync('git',['show',baseline+':plan.js'],{cwd:root,encoding:'utf8'}));
const current = load(fs.readFileSync(path.join(root,'plan.js'),'utf8'));
const keys = new Map(), owners = new Map(), slots = new Set();
for (const workout of current.plan) {
  for (const exercise of workout.exercises) {
    assert.match(exercise.exerciseKey,/^ex-[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert(!slots.has(exercise.id), 'Duplicate workout slot ID: '+exercise.id);
    slots.add(exercise.id);
    if (keys.has(exercise.name)) assert.equal(exercise.exerciseKey,keys.get(exercise.name));
    if (owners.has(exercise.exerciseKey)) assert.equal(exercise.name,owners.get(exercise.exerciseKey));
    keys.set(exercise.name,exercise.exerciseKey);
    owners.set(exercise.exerciseKey,exercise.name);
  }
}
assert.equal(slots.size,133);
assert.equal(keys.size,119);
const ascent=current.plan.find(w=>w.id==='ascent').exercises.find(e=>e.name==='Assisted Pull-Ups');
const elevate=current.plan.find(w=>w.id==='elevate').exercises.find(e=>e.name==='Assisted Pull-Ups');
assert.equal(ascent.exerciseKey,elevate.exerciseKey);
assert.notEqual(ascent.id,elevate.id);
assert.deepEqual([ascent.sets,ascent.target,elevate.sets,elevate.target],[2,'5–6',3,'6–8']);
for (const workout of current.plan) for (const exercise of workout.exercises) delete exercise.exerciseKey;
const approvedTitles={'restore-a':'RESTORE A · HIP & ANKLE','restore-b':'RESTORE B · UPPER BODY','restore-c':'RESTORE C · FLEXIBILITY & CONTROL'};
for(const w of current.plan){if(approvedTitles[w.id]){assert.equal(w.title,approvedTitles[w.id]);w.title=old.plan.find(x=>x.id===w.id).title;}}
assert.deepEqual(current,old,'Existing exercise prescriptions and skill tree must not change');
console.log('PASS: 133 unchanged workout slots; 119 stable exercise identities; shared keys and distinct contexts.');
