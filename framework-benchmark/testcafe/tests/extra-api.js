// Extra check, corrected on December 31, 2026. Based on the TestCafe docs (built-in RequestLogger)
import { RequestLogger, Selector } from 'testcafe';
import { START_URL } from './start-url';

const products = RequestLogger(/\/api\/.*products/);

fixture('Extra').page(START_URL).requestHooks(products);

test('The product API request succeeds', async t => {
    // Two separate steps: first wait for the response, then read it.
    // The first version read requests[0] in the same chain, before a request was logged.
    await t.expect(products.contains(record => record.response !== undefined)).ok();
    await t.expect(products.requests[0].response.statusCode).eql(200);
});
