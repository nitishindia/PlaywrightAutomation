Feature: Ecommerce validation
  @validation
  Scenario Outline: placing the order
    Given login to Ecommerce2 application with "<username>" and "<password>"
    Then verify the error message displayed

    Examples: 
    | username             | password    |
    | nitishs942@gmail.com | Kolkata@2   | 
    | anshika@gmail.com    | Iamking@000 | 