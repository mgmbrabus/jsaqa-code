Feature: Cinema ticket booking

  Scenario: Book a standard seat (Happy path 1)
    Given user is on cinema page "https://qamid.tmweb.ru/client/index.php"
    When user selects day 2 and first available seance
    And user selects a free standard seat and confirms booking
    Then user sees ticket title "Электронный билет"

  Scenario: Book two standard seats (Happy path 2)
    Given user is on cinema page "https://qamid.tmweb.ru/client/index.php"
    When user selects day 2 and first available seance
    And user selects two free standard seats and confirms booking
    Then user sees ticket title "Электронный билет"

  Scenario: Cannot book a taken seat (Sad path)
    Given user is on cinema page "https://qamid.tmweb.ru/client/index.php"
    When user selects day 2 and first available seance
    And user tries to select a taken seat
    Then book button remains disabled