// Engineer-verified. Based on the TestCafe docs
import { Selector } from 'testcafe';
import { START_URL } from './start-url';

fixture('T6').page(START_URL);

test('4 Wireless mice ($100.00) ship free', async t => {
    const byTestId = id => Selector(`[data-testid="${id}"]`);

    await t
        .click(byTestId('product-card').withText('Wireless mouse').find('[data-testid="add-to-cart"]'))
        .click(Selector('nav a').withText('Cart'))
        .typeText(byTestId('qty'), '4', { replace: true })
        .pressKey('enter')
        .expect(byTestId('subtotal').innerText).eql('$100.00')
        .expect(byTestId('shipping').innerText).eql('Free')
        .expect(byTestId('total').innerText).eql('$100.00');
});
