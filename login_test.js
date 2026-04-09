Feature('login');
const {I, login_page, home_page} = inject()

Scenario('Login with sucess',  ({ }) => {
    login_page.doLogin('teste@teste.com', '123456')
    //check
    home_page.homeWait(3)
    home_page.checkLoginSuccess

});

Scenario('Login with error',  ({ }) => {
    login_page.doLogin('teste@error.com', '123456')
    //check
    login_page.loginWait(3)
    login_page.checkLoginError

});
