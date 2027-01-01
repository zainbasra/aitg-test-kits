import {Selector} from 'testcafe';
fixture('f').page(process.env.URL);
test('order',async t=>{await t.click('#go').expect(Selector('#state').innerText).eql('Order placed')});
