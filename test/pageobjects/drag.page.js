class dragPage {

    //seletores
    get menuDrag() {
        return $('~Drag')
    }

    get arrastarPeçaol1() {
        return $('~drag-l1')
    }
    get arrastarPeçal2() {
        return $('~drag-l2')
    }
    get arrastarPeçaol3() {
        return $('~drag-l3')
    }
    get arrastarPeçac1() {
        return $('~drag-c1')
    }
    get arrastarPeçac2() {
        return $('~drag-c2')
    }
    get arrastarPeçac3() {
        return $('~drag-c3')
    }
    get arrastarPeçar1() {
        return $('~drag-r1')
    }
    get arrastarPeçar2() {
        return $('~drag-r2')
    }
    get arrastarPeçar3() {
        return $('~drag-r3')
    }




    //metódos
    async abrirMenuDrag() {
        await this.menuDrag.click()
    }
    async arrastarPecaL1() {
        const destino_1 = await $('~drop-l1');
        await (await this.arrastarPeçaol1).dragAndDrop(destino_1);
    }
    async arrastarPecaL2() {
        const destino_2 = await $('~drop-l2');
        await (await this.arrastarPeçal2).dragAndDrop(destino_2);
    }
    async arrastarPecaL3() {
        const destino_3 = await $('~drop-l3');
        await (await this.arrastarPeçaol3).dragAndDrop(destino_3);
    }
    async arrastarPecaC1() {
        const destino_4 = await $('~drop-c1');
        await (await this.arrastarPeçac1).dragAndDrop(destino_4);
    }
    async arrastarPecaC2() {
        const destino_5 = await $('~drop-c2');
        await (await this.arrastarPeçac2).dragAndDrop(destino_5);
    }
    async arrastarPecaC3() {
        const destino_6 = await $('~drop-c3');
        await (await this.arrastarPeçac3).dragAndDrop(destino_6);
    }
    async arrastarPecaR1() {
        const destino_7 = await $('~drop-r1');
        await (await this.arrastarPeçar1).dragAndDrop(destino_7);
    }
    async arrastarPecaR2() {
        const destino_8 = await $('~drop-r2');
        await (await this.arrastarPeçar2).dragAndDrop(destino_8);
    }
    async arrastarPecaR3() {
        const destino_9 = await $('~drop-r3');
        await (await this.arrastarPeçar3).dragAndDrop(destino_9);
    }
}
export default new dragPage();
