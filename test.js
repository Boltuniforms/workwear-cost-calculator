const {quote}=require('./pricing');
const assert=require('assert');
// Example A from the pricing page: 10 x GBP10.00 polo, small embroidered logo -> GBP150.00
let a=quote([{name:'polo',unitPrice:10,qty:10,logos:[{method:'embroidered',size:'small'}]}]);
assert.strictEqual(a.total,150); assert.strictEqual(a.perItem,15);
// Example B: 30 x GBP7.74 tee, small printed -> garments 209.10, logos 142.50, total 351.60
let b=quote([{name:'tee',unitPrice:7.74,qty:30,logos:[{method:'printed',size:'small'}]}]);
assert.strictEqual(b.garments,209.1); assert.strictEqual(b.logos,142.5); assert.strictEqual(b.total,351.6);
// Delivery under GBP150
let c=quote([{name:'cap',unitPrice:5,qty:2,logos:[{method:'embroidered',size:'small'}]}]);
assert.strictEqual(c.delivery,6.95);
console.log('all tests passed');
