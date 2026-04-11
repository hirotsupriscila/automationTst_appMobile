const { I, login_page, home_page, generic_page } = inject();

Given('I fill email', () => {
// usa o método da page object
  login_page.writeLogin('teste@teste.com'); 

});

Given('I fill password', () => {
  // método da page object para preencher o campo de senha
  login_page.writePassword('123456');

});

When('I tap on Entrar', () => {
  // método da page object para clicar no botão Entrar
  login_page.clickEntrar();

});

Then('I wait for element', () => {
  // aguardar até que o botão "Salvar" esteja visível
  generic_page.waitForElement('~salvar', 2)

});

Then('I see the Salvar button', () => {
  // validação na home_page
  generic_page.seeElement('~salvar')

});
