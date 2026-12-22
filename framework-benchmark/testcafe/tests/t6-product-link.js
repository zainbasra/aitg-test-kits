// Engineer-verified. Based on the TestCafe docs
import { Selector } from 'testcafe';
import { START_URL } from './start-url';

fixture('T6').page(START_URL);

test('The Mechanical keyboard link opens its page with the $49.00 price', async t => {
    const byTestId = id => Selector(`[data-testid="${id}"]`);

    await t
        .click(byTestId('product-link').withText('Mechanical keyboard'))
        .expect(byTestId('product-name').innerText).eql('Mechanical keyboard')
        .expect(byTestId('price').innerText).eql('$49.00');
});
