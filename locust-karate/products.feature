Feature: Products

  Background:
    * url baseUrl

  Scenario: the product list has the right shape
    Given path 'products'
    When method get
    Then status 200
    And match response.count == 12
    And match response.products == '#[12]'
    And match each response.products contains { id: '#number', name: '#string', price: '#number', stock: '#number' }

  Scenario Outline: category <cat> returns <count> products
    Given path 'products'
    And param cat = '<cat>'
    When method get
    Then status 200
    And match response.count == <count>
    And match each response.products contains { cat: '<cat>' }

    Examples:
      | cat       | count |
      | Keyboards | 2     |
      | Audio     | 2     |

  Scenario: an unknown product returns 404
    Given path 'products', 999
    When method get
    Then status 404
    And match response == { error: 'Product not found' }
