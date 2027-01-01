describe('f',()=>{it('order',b=>{b.navigateTo(process.env.URL).click('#go').assert.textEquals('#state','Order placed').end()})});
