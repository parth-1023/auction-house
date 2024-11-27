# Use Cases Implemented

## Overview
This document provides an overview of the use cases that have been implemented in the project and how to evaluate them.

# First Iteration: Use Cases Implemented

## Implemented Use Cases

1. **Buyer Sign Up**
    - Description: Allows buyers to register in the system.
    - How to test: Enter an email and password, select the appropriate user type in the form, and ensure the credentials do not already exist in the system. If they do, you will receive an error alert with an appropriate message.
    - URL: 

2. **Seller Sign Up**
    - Description: Allows sellers to register in the system.
    - How to test: Enter an email and password, select the appropriate user type in the form, and ensure the credentials do not already exist in the system. If they do, you will receive an error alert with an appropriate message.
    - URL: 

3. **Buyer Sign In**
    - Description: Allows buyers to log in to their created account.
    - How to test: Enter the registered email and password, select the appropriate user type in the form, and click the login button. Ensure that the credentials match an existing account in the system. If they do not, you will receive an error alert with an appropriate message.
    - URL: 

3. **Seller Sign In**
    - Description: Allows sellers to log in to their created account.
    - How to test: Enter the registered email and password, select the appropriate user type in the form, and click the login button. Ensure that the credentials match an existing account in the system. If they do not, you will receive an error alert with an appropriate message.
    - URL: 

5. **Seller Add Item**
    - Description: Allows sellers to add new items to the system.
    - How to test: Click the Add Item button at the top right of the seller page, fill out the form with the required item details, and submit. The item will be added to the database, and the seller page will refresh to show the updated list of inactive items, including the newly added item in an inactive state.
    - URL: 

6. **Seller Edit Item**
    - Description: Allows sellers to edit existing items.
    - How to test: Click the Edit button next to the item you want to modify on the seller page, update the item details in the form, and submit. The item will be updated in the database, and the seller page will refresh to display the updated list of items, showing the changes made.
    - URL: 

7. **Seller Publish Item**
    - Description: Allows sellers to publish inactive items.
    - How to test: For inactive items, click the publish option. The item will move from an inactive state to an active state.
    - URL: 

8. **Seller Review Items**
    - Description: Allows sellers to review all their items.
    - How to test: On the seller page, the seller can review all their items of different types; active, inactive, failed, etc.
    - URL: 

9. **Seller Unpublish Item**
    - Description: Allows sellers to unpublish active items.
    - How to test: On the seller page, the seller can unpublish an active item where there are no active bids.
    - URL: 

10. **Seller Archive Item**
    - Description: Allows sellers to archive inactive and failed items.
    - How to test: On the seller page, the seller can archive inactive and failed items.
    - URL: 

11. **Seller Close Account**
    - Description: Allows sellers to close their account.
    - How to test: On the seller page, there is a button at the top right to close the seller account. The seller can only close the account if there are no active items in their account.
    - URL: 


# Second Iteration: Use Cases Implemented

1. **Login Account** - *buyer*
    - Description: Allows buyer user to sign In using the credentials.
    - How to test:  
        1. Sign in as a buyer from the customer homepage or base page by clicking the **Profile** button.
        2. After signing in, you will be directed to the active items page.
    - URL: 

2. **Search recently sold** - *buyer* 
    - Description: Allows buyer user to search recently sold items.
    - How to test:  
        1. Sign in as a buyer from the customer homepage or base page by clicking the **Profile** button.
        2. After signing in, you will be directed to the active items page.
        3. On the header, click the **View Recently Sold Items** button or link.
        4. On the recently sold items page, use the **Search Items** bar to search for specific items.
    - URL: 

3. **Sort recently sold** - *buyer*
    - Description: Allows buyer user to sort recently sold items.
    - How to test:  
        1. Sign in as a buyer from the customer homepage or base page by clicking the **Profile** button.
        2. After signing in, you will be directed to the active items page.
        3. On the header, click the **View Recently Sold Items** button or link.
        4. On the recently sold items page, use the **Sort By** button to sort by published date, expiration date, highest bid. Also, you might not see the expiration date so you will have to identify using time left.
    - URL: 

4. **Search Active Items** - *buyer* 
    - Description: Allows buyer user to search Active items.
    - How to test:  
        1. Sign in as a buyer from the customer homepage or base page by clicking the **Profile** button.
        2. After signing in, you will be directed to the **active items** page.
        4. On the Active items page, use the **Search Items** bar to search for specific items.
    - URL: 

5. **Sort Active Items** - *buyer*
    - Description: Allows buyer user to sort recently sold items.
    - How to test:  
        1. Sign in as a buyer from the customer homepage or base page by clicking the **Profile** button.
        2. After signing in, you will be directed to the **active items** page.
        4. On the Active items page, use the **Sort By** button to sort by published date, expiration date, highest bid. Also, you might not see the expiration date so you will have to identify using time left.
    - URL: 

6. **Search Active Items** - *customer* 
    - Description: Allows customer user to search Active items.
    - How to test:  
        1. On the Active items page, use the **Search Items** bar to search for specific items.
    - URL: 

7. **Sort Active Items** - *customer*
    - Description: Allows customer user to sort recently sold items.
    - How to test:  
        1. On the Active Items customer homepage/dashboard, use the **Sort By** button to sort by Item Name, published date, expiration date, highest bid. Also, you might not see the expiration date so you will have to identify using time left.
    - URL: 


## Summary
We have successfully implemented a total of 11 use cases as outlined above.

For more details on each use case, please refer to the respective documentation sections.
