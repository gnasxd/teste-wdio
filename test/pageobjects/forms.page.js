class FormPage {
    //seletores
get menuForm () {return $("accessibility id:Forms")}
get campoTexto () {return $("accessibility id:text-input")} 
get lableResultado () {return $("accessibility id:input-text-result")}
get dropDown () {return $("-android uiautomator:new UiSelector().resourceId(\"text_input\")")}
get opcao () {return $("-android uiautomator:new UiSelector().text(\"This app is awesome\")")}



;//métodos

 async abrirMenuForm() {
    await this.menuForm.click()
 }
    async preencherTexto(texto) {
    await this.campoTexto.addValue(texto)
 }

  async validarTexto(){
    return await this.lableResultado.getText()
  }

async selecionarOpcao(){
    //melhorer este método
    await this.dropDown.click()
    await this.opcao.click()
}

async validarOpcao(){
    return await this.dropDown.getText()
}



}


export default new FormPage()