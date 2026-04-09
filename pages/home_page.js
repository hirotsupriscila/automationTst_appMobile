const { I } = inject();

module.exports = {

  fields:{
    codigo:'~codigo',
  },

  buttons:{
    save:'~salvar'
  },

  homeWait(time) {
   I.waitForElement(this.fields.codigo, time)
   I.seeElement(this.fields.codigo)
 
  },

  checkLoginSuccess() {
    I.seeElement(this.buttons.save)
  
   }
}
