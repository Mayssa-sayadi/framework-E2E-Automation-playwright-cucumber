@footer
Feature: Footer validation on webShop website

   Background:
    Given I navigate to webShop website
  
    Scenario: Verify all footer links exist
    Then I verify the Information links in footer exists
    Then I verify the Customer service links in footer exists
    Then I verify the My account links in footer exists
    Then I verify the Follow Us links in footer exists
   
    