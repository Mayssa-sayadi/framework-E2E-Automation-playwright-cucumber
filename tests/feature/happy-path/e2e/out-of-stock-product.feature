@e2e @outofstock
Feature: Product search on webShop website
Background: 
    Given I navigate to webShop website

Scenario: try to add out of stock product to cart
    When search out of stock product
    And  try to add to the cart
    Then out of stock message should be displayed
    