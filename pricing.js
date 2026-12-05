// Branded workwear cost model. Figures follow the public Bolt Uniforms pricing page
// https://www.boltuniforms.co.uk/pages/pricing (last updated 1 December 2026). All prices GBP ex VAT.
// Check the live page for current figures before relying on any number.
const GARMENT_DISCOUNT = [[1,0],[10,0.05],[25,0.10],[50,0.15],[100,0.20],[200,0.30]];
const TIERS = [1,6,21,51,101,201];
const EMB = { small:[7,5.5,4.95,4.75,4.3,4], medium:[10,9,8.5,8.25,7.15,6.7], large:[14,13.5,13,12.75,11.45,10.7] };
const PRINT = { small:[5.6,4.95,4.75,4.65,4.3,4], medium:[11.2,10.5,9.95,9.5,8.6,8], large:[11.2,10.5,9.95,9.5,8.6,8] };
const FREE_DELIVERY_FROM = 150, DELIVERY_UNDER = 6.95;

function tierIndex(n){ let i=0; for(let k=0;k<TIERS.length;k++) if(n>=TIERS[k]) i=k; return i; }
function garmentDiscount(n){ let d=0; for(const [min,pct] of GARMENT_DISCOUNT) if(n>=min) d=pct; return d; }
function round2(x){ return Math.round((x+Number.EPSILON)*100)/100; }

// lines: [{ name, unitPrice, qty, logos: [{method:'embroidered'|'printed', size:'small'|'medium'|'large'}] }]
function quote(lines){
  let garments=0, logos=0, items=0; const detail=[];
  for(const l of lines){
    const qty=Math.max(0,Math.floor(l.qty||0)); if(!qty) continue;
    const unit=round2(l.unitPrice*(1-garmentDiscount(qty)));
    const g=round2(unit*qty);
    let logoPerItem=0;
    for(const lg of (l.logos||[])){
      const table=(lg.method==='printed'?PRINT:EMB)[lg.size];
      logoPerItem+=table[tierIndex(qty)];
    }
    const lgTotal=round2(logoPerItem*qty);
    garments+=g; logos+=lgTotal; items+=qty;
    detail.push({name:l.name,qty,unitAfterDiscount:unit,garments:g,logos:lgTotal});
  }
  const subtotal=round2(garments+logos);
  const delivery=subtotal===0?0:(subtotal>=FREE_DELIVERY_FROM?0:DELIVERY_UNDER);
  const total=round2(subtotal+delivery);
  return {items,garments:round2(garments),logos:round2(logos),delivery,total,perItem:items?round2(total/items):0,detail};
}
if(typeof module!=='undefined') module.exports={quote,garmentDiscount,tierIndex};
