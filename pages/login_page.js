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


   checkLoginError() {
    I.seeElement(this.messages.lognFail)
  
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
