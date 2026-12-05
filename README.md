# Workwear cost calculator

A small, dependency-free calculator for estimating the cost of branded workwear in the UK: garments, embroidered or printed logos, garment volume discounts and delivery. Prices are GBP and exclude VAT.

The pricing model follows the published rules on the [Bolt Uniforms pricing page](https://www.boltuniforms.co.uk/pages/pricing) (last updated 1 December 2026):

- Garment volume discount per product: 10-24 items 5%, 25-49 10%, 50-99 15%, 100-199 20%, 200+ 30%.
- Logo price per logo, per garment, by method (embroidered or printed), size (small, medium, large) and quantity tier.
- Delivery: free on orders of GBP150 or more, GBP6.95 below that.

## Use

Open `index.html` in a browser. Enter each garment, its unit price and quantity, and choose up to two logos.

As a module:

```js
const { quote } = require('./pricing');
quote([{ name: 'polo', unitPrice: 10, qty: 10, logos: [{ method: 'embroidered', size: 'small' }] }]);
// { items: 10, garments: 95, logos: 55, delivery: 0, total: 150, perItem: 15, ... }
```

## Tests

`node test.js` checks the two worked examples from the pricing page.

## Notes

Estimates only. Garment prices vary by product, so check the product page. Bundles have fixed prices and are not modelled; see [workwear bundles for teams](https://www.boltuniforms.co.uk/collections/workwear-bundles). Published figures change, so confirm on the live pricing page.

Maintained by [Bolt Uniforms](https://www.boltuniforms.co.uk), a UK supplier of embroidered and printed workwear.

Licence: MIT.
