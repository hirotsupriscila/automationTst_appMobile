Feature: Login

  Scenario: Login with sucess
    Given I fill email "teste@teste.com"
    And I fill password
    When I tap on Entrar
    And I wait for element in home
    Then I see the Salvar button in home

  Scenario: Login with error
    Given I fill email "error@teste.com"
    And I fill password
    When I tap on Entrar
    Then I check msg fail in login

