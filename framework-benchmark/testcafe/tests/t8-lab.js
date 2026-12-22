// Engineer-verified. Based on the TestCafe docs. One test per item, so each item gets its own result.
import { Selector } from 'testcafe';
import { START_URL } from './start-url';

const byTestId = id => Selector(`[data-testid="${id}"]`);

fixture('T8')
    .page(START_URL)
    .beforeEach(t => t.click(Selector('nav a').withText('Test lab')));

test('T8.1 late message', async t => {
    await t
        .click(byTestId('start-load'))
        .expect(byTestId('late-message').innerText).eql('Hello from the server!');
});

test('T8.2 in-page dialog', async t => {
    await t
        .click(byTestId('open-modal'))
        .click(byTestId('modal-confirm'))
        .expect(byTestId('modal-result').innerText).eql('Item deleted');
});

test('T8.3 iframe form', async t => {
    await t
        .switchToIframe(byTestId('frame'))
        .typeText(byTestId('frame-email'), 'demo@aitg.test')
        .click(byTestId('frame-submit'))
        .expect(byTestId('frame-message').innerText).contains('Thanks!')
        .switchToMainWindow();
});

test('T8.4 shadow-DOM button', async t => {
    const shadowRoot = Selector('aitg-rating').shadowRoot();

    await t
        .click(shadowRoot.find('[data-testid="rate-up"]'))
        .expect(shadowRoot.find('[data-testid="rating"]').textContent).eql('1 like');
});

test('T8.5 new-tab link', async t => {
    await t
        .click(byTestId('help-link'))
        .expect(t.eval(() => window.location.pathname)).contains('help.html')
        .expect(Selector('h1').visible).ok();
});

test('T8.6 file picker', async t => {
    await t
        .setFilesToUpload(byTestId('file-input'), ['./sample.txt'])
        .expect(byTestId('file-name').innerText).contains('sample.txt');
});
