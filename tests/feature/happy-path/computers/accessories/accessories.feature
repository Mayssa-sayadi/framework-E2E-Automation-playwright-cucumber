@e2e @accessories
Feature: Computers / Accessories / Add to Cart 

  Background:
    Given I navigate to webShop website
    When I click on the Log in link
    When I enter valid credentials
      | email    | {userEmail} |
      | password | $Z4J2ra!U98h! |
    And I click on the Log in button
    Then I verify that I am redirected to the homepage with email '{userEmail}'

  Scenario: User cannot add the first accessory to cart without prerequisite product
    When I navigate to computers
    And I go to Accessories
    And I choose the first accessory
    And I click add to cart
    Then I should see the message warning 'This product requires the following product is added to the cart: TCP Instructor Led Training'
    And I navigate to the shopping cart
    And I should have an empty shopping cart