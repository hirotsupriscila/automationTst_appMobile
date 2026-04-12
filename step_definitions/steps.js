const { I, login_page, home_page, generic_page } = inject();

Given('I fill email {string}', (email) => {
// usa o método da page object
  login_page.writeLogin(email); 

});

Given('I fill password', () => {
  // método da page object para preencher o campo de senha
  login_page.writePassword('123456');

});

When('I tap on Entrar', () => {
  // método da page object para clicar no botão Entrar
  login_page.clickEntrar();

});

Then('I wait for element in home', () => {
  // aguardar até que o botão "Salvar" esteja visível
  generic_page.waitForElement('~salvar', 2)

});

Then('I see the Salvar button in home', () => {
  // validação na home_page
  generic_page.seeElement('~salvar')

});

Then('I check msg fail in login', () => {
  // validação erro no login
  generic_page.waitApp(1)
  login_page.checkLoginError()

});


