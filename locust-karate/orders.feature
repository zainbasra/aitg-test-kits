Feature: Orders

  Background:
    * url baseUrl
    * path 'orders'

  Scenario: an order under $100 pays $7 shipping
    Given request { items: [{ id: 6, qty: 3 }] }
    When method post
    Then status 201
    And match response == { id: '#regex API-\\d+', subtotal: 75, discount: 0, shipping: 7, total: 82 }

  # This is the scenario that catches the planted bug.
  Scenario: an order of exactly $100 ships free
    Given request { items: [{ id: 6, qty: 4 }] }
    When method post
    Then status 201
    And match response contains { subtotal: 100, shipping: 0, total: 100 }

  Scenario: a coupon lowers the total
    Given request { items: [{ id: 4, qty: 1 }], coupon: 'SAVE10' }
    When method post
    Then status 201
    And match response contains { subtotal: 59, discount: 5.9, shipping: 7, total: 60.1 }

  Scenario Outline: a bad order is refused: <reason>
    Given request <body>
    When method post
    Then status <code>
    And match response.error contains '<message>'

    Examples:
      | reason         | body!                                           | code | message             |
      | no items       | { items: [] }                                   | 400  | items is required   |
      | zero quantity  | { items: [{ id: 6, qty: 0 }] }                  | 400  | qty must be         |
      | not enough     | { items: [{ id: 2, qty: 1 }] }                  | 409  | Not enough stock    |
      | bad coupon     | { items: [{ id: 6, qty: 1 }], coupon: 'NOPE' }  | 400  | Coupon is not valid |
