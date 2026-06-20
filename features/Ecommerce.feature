Feature: Ecommerce validation

  Scenario: placing the order
    Given login to Ecommerce application with "nitishs942@gmail.com" and "Kolkata@2"
    When add "ZARA COAT 3" to cart
    Then verify "ZARA COAT 3" is displayed in the cart
    When Enter valid details to place the order
    Then Verify order is present in order history