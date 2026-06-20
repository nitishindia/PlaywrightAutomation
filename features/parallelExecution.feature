Feature: Ecommerce validation

  Scenario: placing the order
    Given login to Ecommerce application with "nitishs942@gmail.com" and "Kolkata@2"
    When add "ZARA COAT 3" to cart
    Then verify "ZARA COAT 3" is displayed in the cart
    When Enter valid details to place the order
    Then Verify order is present in order history


     @validation
  Scenario Outline: validating the login error
    Given login to Ecommerce2 application with "<username>" and "<password>"
    Then verify the error message displayed

    Examples: 
    | username             | password    |
    | nitishs942@gmail.com | Kolkata@2   | 
    | anshika@gmail.com    | Iamking@000 | 