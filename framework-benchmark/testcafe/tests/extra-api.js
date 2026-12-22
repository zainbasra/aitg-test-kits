// Engineer-verified. Based on the TestCafe docs (built-in RequestLogger)
import { RequestLogger, Selector } from 'testcafe';
import { START_URL } from './start-url';

const products = RequestLogger(/\/api\/.*products/);

fixture('Extra').page(START_URL).requestHooks(products);

test('The product API request succeeds', async t => {
    await t
        .expect(products.contains(record => record.response !== undefined)).ok()
        .expect(products.requests[0].response.statusCode).eql(200);
});
