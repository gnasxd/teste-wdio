import dragPage from "../pageobjects/drag.page";

describe('Deve abrir o menu de drag', () => {
    beforeEach(async () => {

        await dragPage.abrirMenuDrag()


    });

    it.only('Deve montar o quebra-cabeça com os restantes das peças', async () => {
        await dragPage.arrastarPecaL1()
        expect(await $('~drop-l1'))
        const peca_2 = await $('~drag-l2');
        const destino_2 = await $('~drop-l2');
        await peca_2.dragAndDrop(destino_2);
        const peca_3 = await $('~drag-l3');
        const destino_3 = await $('~drop-l3');
        await peca_3.dragAndDrop(destino_3);
        const peca_4 = await $('~drag-c1');
        const destino_1 = await $('~drop-c1');
        await peca_4.dragAndDrop(destino_1);
        const peca_5 = await $('~drag-c2');
        const destino_5 = await $('~drop-c2');
        await peca_5.dragAndDrop(destino_5);
        const peca_6 = await $('~drag-c3');
        const destino_6 = await $('~drop-c3');
        await peca_6.dragAndDrop(destino_6);
        const peca_7 = await $('~drag-r1'); 
        const destino_7 = await $('~drop-r1');
        await peca_7.dragAndDrop(destino_7);
        const peca_8 = await $('~drag-r2'); 
        const destino_8 = await $('~drop-r2');
        await peca_8.dragAndDrop(destino_8);
        const peca_9 = await $('~drag-r3'); 
        const destino_9 = await $('~drop-r3');
        await peca_9.dragAndDrop(destino_9);
        driver.pause(5000)

        const mensagem = await $('android=new UiSelector().text("Congratulations")')
        await expect(mensagem).toBeDisplayed()

    });
});