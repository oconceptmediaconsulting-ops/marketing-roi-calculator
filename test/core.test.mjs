import test from "node:test";import assert from "node:assert/strict";import {calculate} from "../core.mjs";
const input={spend:2500,other:500,leads:200,rate:8,value:450,margin:65};
test("correct baseline economics",()=>{const r=calculate(input);assert.equal(r.customers,16);assert.equal(r.revenue,7200);assert.equal(r.profit,1680);assert.equal(r.roi,.56);assert.equal(r.breakEven,11)});
test("zero conversions avoid division by zero",()=>assert.equal(calculate({...input,rate:0}).cac,null));
test("zero spend gives undefined ROAS",()=>assert.equal(calculate({...input,spend:0}).roas,null));
test("validates range",()=>assert.throws(()=>calculate({...input,margin:101})));
