@computers @desktop
Feature: computers module

Background:
    Given I navigate to webShop website
    When I click on the Log in link
    When I enter valid credentials
      | email    | {userEmail} |
      | password | $Z4J2ra!U98h! |
    And I click on the Log in button
    Then I verify that I am redirected to the homepage with email '{userEmail}'

Scenario: add the first desktop to cart
    When I navigate to computers 
    And I go to desktops
    And I add to cart the first desktop
    And I navigate to the shopping cart
    Then I should see the product 'Build your own cheap computer' in cart

