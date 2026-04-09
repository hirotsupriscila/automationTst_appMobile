const { I } = inject();

module.exports = {

  fields:{
    email:'~email',
    password:'~senha',
  },

  buttons:{
    enter:'~entrar'
  },

  messages:{
    lognFail:'~lognFail'
  },

  doLogin(email, password) {
    I.click(this.fields.email);
    I.clearField(this.fields.email);
    I.appendField(this.fields.email, email);    
    I.fillField(this.fields.password, password)
    //click enter
    I.tap(this.buttons.enter)
 
  },

  loginWait(time) {
    I.waitForElement(this.messages.lognFail, time)
  
   },

   checkLoginError() {
    I.seeElement(this.messages.lognFail)
  
   }
}
