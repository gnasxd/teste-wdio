import LoginPage from '../pageobjects/login.page';

describe('Funcionalidade: Login', () => {
    beforeEach(async () => {
        await LoginPage.abrirMenuLogin()
    });

    it('Deve fazer login com sucesso', async () => {
        await LoginPage.preencherLogin('teste@teste.com', 'teste@123')
        expect(await LoginPage.mensagemAlerta()).toEqual('You are logged in!')
        await $('id=android:id/button1').click()

    });

    it('Deve falhar ao fazer login com email inválido', async () => {
        await LoginPage.preencherLogin('teste@teste', 'teste@123')
        await LoginPage.mensagemDeErro('Please enter a valid email address')


    });

    it('Deve falhar ao fazer login com senha inválida', async () => {
        await LoginPage.preencherLogin('teste@teste.com', '1234')
        await LoginPage.mensagemDeErro('Please enter at least 8 characters')
    });

});