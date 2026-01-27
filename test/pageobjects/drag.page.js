class dragPage {

    //seletores
    get menuDrag() {
        return $('~Drag')
    }

    get arrastarPeçaol1() {
        return $('~drag-l1')
    }





    //metódos
    async abrirMenuDrag() {
        await this.menuDrag.click()
    }
    async arrastarPecaL1() {
        const destino_1 = await $('~drop-l1');
        await (await this.arrastarPeçaol1).dragAndDrop(destino_1);
    }

}
export default new dragPage();
