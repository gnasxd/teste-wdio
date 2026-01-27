import dragPage from "../pageobjects/drag.page";

describe('Deve abrir o menu de drag', () => {
    beforeEach(async () => {

        await dragPage.abrirMenuDrag()


    });

    it.only('Deve montar o quebra-cabeça com os restantes das peças', async () => {
        await dragPage.arrastarPecaL1()
        expect(await $('~drop-l1'))
        await dragPage.arrastarPecaL2()
        expect(await $('~drop-l2'))
        await dragPage.arrastarPecaL3()
        expect(await $('~drop-l3'))
        await dragPage.arrastarPecaC1()
        expect(await $('~drop-c1'))
        await dragPage.arrastarPecaC2()
        expect(await $('~drop-c2'))
        await dragPage.arrastarPecaC3()
        expect(await $('~drop-c3'))
        await dragPage.arrastarPecaR1()
        expect(await $('~drop-r1'))
        await dragPage.arrastarPecaR2()
        expect(await $('~drop-r2'))
        await dragPage.arrastarPecaR3()
        expect(await $('~drop-r3'))

        const mensagem = await $('android=new UiSelector().text("Congratulations")')
        await expect(mensagem).toBeDisplayed()
        driver.pause(5000)

    });
});