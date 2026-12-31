Feature: Shop

  Scenario: Order a product
    Given I log in as "demo" with "secret"
    When I buy the product
    Then "result" shows "Order placed"

  Scenario: Wrong password
    Given I log in as "demo" with "wrong"
    Then "error" shows "Wrong password"
