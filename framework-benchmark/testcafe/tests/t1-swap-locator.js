// Extra check, not part of the scored benchmark: the same Task 1 test, but the Add to cart button is found by its visible text.
import { Selector } from 'testcafe';
import { START_URL } from './start-url';

fixture('T1 with the button text').page(START_URL);

test('Log in, buy the Mechanical keyboard, get an order number', async t => {
    const byTestId = id => Selector(`[data-testid="${id}"]`);

    await t
        .click(Selector('nav a').withExactText('Log in'))
        .typeText(byTestId('email'), 'demo@aitg.test')
        .typeText(byTestId('password'), 'Demo123!')
        .click(byTestId('login-button'))
        .expect(byTestId('user-name').innerText).eql('Demo User');

    await t
        .click(byTestId('product-card').withText('Mechanical keyboard').find('button').withExactText('Add to cart'))
        .click(Selector('nav a').withText('Cart'))
        .expect(byTestId('cart-row').innerText).contains('Mechanical keyboard')
        .expect(byTestId('total').innerText).eql('$56.00')
        .click(byTestId('checkout'));

    await t
        .typeText(byTestId('name'), 'Demo User')
        .typeText(byTestId('email'), 'demo@aitg.test')
        .typeText(byTestId('phone'), '5551234567')
        .typeText(byTestId('address'), '1 Test Street')
        .typeText(byTestId('zip'), '12345')
        .click(byTestId('country'))
        .click(byTestId('country').find('option').withText('United States'))
        .click(byTestId('terms'))
        .click(byTestId('place-order'));

    await t
        .expect(byTestId('confirmation-title').innerText).eql('Thank you, your order is placed')
        .expect(byTestId('order-id').innerText).match(/\S+/);
});
