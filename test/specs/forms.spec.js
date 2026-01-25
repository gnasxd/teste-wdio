import formsPage from '../pageobjects/forms.page';

describe('Funcionalidade: Tela de formulário', () => {

    beforeEach(async () => {
        formsPage.abrirMenuForm()
    });

    it('Deve validar se o texto foi preenchido corretamente', async () => {
        await formsPage.preencherTexto('Teste Appium')
        expect(await formsPage.validarTexto()).toEqual('Teste Appium')
        await driver.pause(5000)
    });

    it('Validar a seleção do dropdown', async () => {
        await formsPage.selecionarOpcao()
        expect(await formsPage.validarOpcao()).toEqual('This app is awesome')
        await driver.pause(5000)
    });

    it('Deve trocar o botão de on para off', async () => {
        //Trocar para On
        const botaoOnOff = await driver.$("accessibility id:switch");
        await botaoOnOff.click();
        await driver.pause(5000)
        //Trocar para Off
        await driver.action('pointer')
            .move({ duration: 0, x: 234, y: 1294 })
            .down({ button: 0 })
            .move({ duration: 1000, x: 117, y: 1280 })
            .up({ button: 0 })
            .perform();
             await driver.pause(5000)
    });
});