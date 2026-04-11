Feature: Login

  Scenario: Login with sucess
    Given I fill email
    And I fill password
    When I tap on Entrar
    And I wait for element
    Then I see the Salvar button

