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
    loginFail:'~lognFail'
  },


   checkLoginError() {
    // I.see('Erro no login!', this.messages.loginFail); // faz o assert verificando o texto exato - Implementado apenas no android
    I.seeElement(this.messages.loginFail)
  
   },

   writeLogin(email) {
      I.retry(4).click(this.fields.email); //Ele tenta ate 4x
      I.clearField(this.fields.email);
      I.appendField(this.fields.email, email);  

    },

    writePassword(password) {
      I.appendField(this.fields.password, password);  
       
    },

    clickEntrar() {
      I.tap(this.buttons.enter)

    }
  }
