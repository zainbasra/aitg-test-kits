// Engineer-verified. Based on the TestCafe docs
import { Selector } from 'testcafe';
import { START_URL } from './start-url';

fixture('T2').page(START_URL);

test('Postcode 1234 shows an error and places no order', async t => {
    const byTestId = id => Selector(`[data-testid="${id}"]`);

    await t
        .click(Selector('nav a').withExactText('Log in'))
        .typeText(byTestId('email'), 'demo@aitg.test')
        .typeText(byTestId('password'), 'Demo123!')
        .click(byTestId('login-button'))
        .expect(byTestId('user-name').innerText).eql('Demo User')
        .click(byTestId('product-card').withText('Mechanical keyboard').find('[data-testid="add-to-cart"]'))
        .click(Selector('nav a').withText('Cart'))
        .click(byTestId('checkout'));

    await t
        .typeText(byTestId('name'), 'Demo User')
        .typeText(byTestId('email'), 'demo@aitg.test')
        .typeText(byTestId('phone'), '5551234567')
        .typeText(byTestId('address'), '1 Test Street')
        .typeText(byTestId('zip'), '1234')
        .click(byTestId('country'))
        .click(byTestId('country').find('option').withText('United States'))
        .click(byTestId('terms'))
        .click(byTestId('place-order'));

    // Check 1: the message
    await t.expect(byTestId('zip-error').innerText).eql('Postcode must be 5 digits');
    // Check 2: no order is placed
    await t
        .expect(t.eval(() => window.location.pathname)).contains('/checkout.html')
        .click(Selector('nav a').withText('Orders'))
        .expect(byTestId('no-orders').innerText).eql('No orders yet.');
});
