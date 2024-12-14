# Use Cases Implemented

## Overview
This document provides an overview of the use cases that have been implemented in the project and how to evaluate them.

# URL - https://prod.d2jvzxiq9gvlqo.amplifyapp.com/
# Admin URL- https://prod.d2jvzxiq9gvlqo.amplifyapp.com/pages/adminPage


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

**URL**: https://prod.d2jvzxiq9gvlqo.amplifyapp.com

1. **Login Account** - *buyer*
    - Description: Allows buyer user to sign In using the credentials.
    - How to test:  
        1. Sign in as a buyer from the customer homepage or base page by clicking the **Profile** button.
        2. After signing in, you will be directed to the active items page.

2. **Search recently sold** - *buyer* 
    - Description: Allows buyer user to search recently sold items.
    - How to test:  
        1. Sign in as a buyer from the customer homepage or base page by clicking the **Profile** button.
        2. After signing in, you will be directed to the active items page.
        3. On the header, click the **View Recently Sold Items** button or link.
        4. On the recently sold items page, use the **Search Items** bar to search for specific items.

3. **Sort recently sold** - *buyer*
    - Description: Allows buyer user to sort recently sold items.
    - How to test:  
        1. Sign in as a buyer from the customer homepage or base page by clicking the **Profile** button.
        2. After signing in, you will be directed to the active items page.
        3. On the header, click the **View Recently Sold Items** button or link.
        4. On the recently sold items page, use the **Sort By** button to sort by published date, expiration date, highest bid. Also, you might not see the expiration date so you will have to identify using time left.
    - What if there's no Item on the page: you might have to login to AWS rds using pgadmin/dbeaver and change the item table expiration date of **max 24 hours** which item is in *complete* state, since this use case only shows past 24 hours sold items.

4. **Sort Items** - *customer*
    - Description: Allows customer user to sort recently sold items.
    - How to test:  
        1. On the Active Items customer homepage/dashboard, use the **Sort By** button to sort by Item Name, published date, expiration date, highest bid. Also, you might not see the expiration date so you will have to identify using time left.

5. **Seller Fulfill Item** - *seller*
    - Description : Allows seller to fulfill and item once it is in completed state. Also the bidder who didn't win get their funds again in thier account and winner is declared.
    - How to test : For complete items, click the fulfill option. The item will move from complete tab to archive tab.

6. **Buyer Place Bid** - *buyer*
    - Description : Allows buyer to place bid
    - How to test : 
        1. When you are on view item card, a place bid button is visible. The user can enter the amount the the bid he wishes to bid and click the place bid button. 
        2. We can see that bid is placed successfully and the buyer is added in the table showing all the buyer's bids list. 
        3. Also the amount is deducted from the buyer funds which is visible on the top right corner.

7. **Add Funds** - *buyer*
    - Description: Allows buyer to add funds to their account
    - How to test:
        1. When you are on the page: /pages/buyerProfile -> which can be visited by clicking the profile icon from the homepage on the top right and clicking on "settings"
        2. You'll see a green button on top-right of the screen called "Add Funds"
        3. When you click the button another popUp will appear which will take in your input and add the corresponding funds to the buyer's account
        4. You can check the updated balance on the screen

8. **Close Account** - *buyer*
    - Description: Allows buyer to close their account. Cannot close if the buyer has any active bids
    - How to test:
        1. When you are on the page: /pages/buyerProfile -> which can be visited by clicking the profile icon from the homepage on the top right and clicking on "settings"
        2. You'll see a red button on top-right of the screen called "Close Account". Click the button to close the buyer account

9. **Remove Inactive Item** - *seller*
    - Description: Allows seller to remove their inactive items
    - How to test:
        1. When you sign In as seller you'll be redirected to /pages/sellerPage. 
        2. If you go to Inactive Items tab there will be an option to remove that item
        3. click on the button to remove the item


10. **Review Active Bids** - *buyer*
    - Description: Allows buyer to review all the active bids they have made on different items
        1. When you are on the page: /pages/buyerProfile -> which can be visited by clicking the profile icon from the homepage on the top right and clicking on "settings"
        2. You'll see a "Active Bids" tab which will have all the required information of the items which the buyer has acitve bids on. 
        3. The item card will have a GREEN border if that buyer is the highest bidder for that item
        
11. **Search Items** - *customer* 
    - Description: Allows customer user to search Active items.
    - How to test:  
        1. On the Active items page, use the **Search Items** bar to search for specific items.

12. **Review Past Purchases** - *buyer*
    - Description: Allows buyer to review all the Past Purchases they have made on different items
        1. When you are on the page: /pages/buyerProfile -> which can be visited by clicking the profile icon from the homepage on the top right and clicking on "settings"
        2. You'll see a "Past Purchases" tab which will have all the required information of the items which the buyer has been a winner on. 
        3. The item card will have a GREEN border.

13. **View Item** - *buyer*
    - Description: Allows a buyer to review the item that he selected from active items page
        1. When you are on the page: /pages/buyer -> which can be visited by signing in s a buyer
        2. You'll see a list of active items, when you click on a item we are directed to this page
        3. Here you are presented with expanded view of that item.
        4. A buyer can also place a bid through the interface presented on this page.

14. **View Item** - *customer*
    - Description: Allows a customer to review the item that he selected from active items page
        1. When you are on the homepage -> which can be visited by anyone
        2. You'll see a list of active items, when you click on a item we are directed to this page
        3. Here you are presented with expanded view of that item.
        4. Here the customer can only see limited things if he wants to place a bid or see the bid history he has to sign up as a buyer.

EXTRA. **Search Active Items** - *buyer - EXTRA FEATURE* 
    - Description: Allows buyer user to search Active items.
    - How to test:  
        1. Sign in as a buyer from the customer homepage or base page by clicking the **Profile** button.
        2. After signing in, you will be directed to the **active items** page.
        4. On the Active items page, use the **Search Items** bar to search for specific items.

EXTRA. **Sort Active Items** - *buyer - EXTRA FEATURE* 
    - Description: Allows buyer user to sort recently sold items.
    - How to test:  
        1. Sign in as a buyer from the customer homepage or base page by clicking the **Profile** button.
        2. After signing in, you will be directed to the **active items** page.
        4. On the Active items page, use the **Sort By** button to sort by published date, expiration date, highest bid. Also, you might not see the expiration date so you will have to identify using time left.

# Final Iteration

**URL**:https://prod.d2jvzxiq9gvlqo.amplifyapp.com

1. **Freeze Item** - *admin*
    - Description: Allows a admin to freeze an item, making it unavailable for further bids or purchases temporarily.
    - How to test:  
        1. Log in as a admin and navigate to the Freeze Items tab.
        2. Select the item you wish to freeze and click the Freeze button.
        3. The item will be frozen and it will be visible on the seller's frozen item tab.
        4. Seller and request unfreeze item from there

2. **Unfreeze Item** - *admin*
    - Description: Allows a admin to unfreeze an item, making it available again for further bids or purchases .
    - How to test:  
        1. Log in as a admin and navigate to the unfreeze Items tab.
        2. Select the item you wish to unfreeze and click the Unfreeze button.
        3. The item will be unfreezed and it will be visible on the seller's tab depending on the state.

3. **Generate auction report** - *admin*
     - Description: Generates a comprehensive report of completed auctions which includs commission calculations for auction items.
     - How to test:
        1. Log in as an admin and navigate to the Auction Report .
        2. Click the Generate Auction Report button to fetch the latest report.

4. **Request Unfreeze Item** - *seller*
    - Description: Allows a seller to request unfreeze for an item.
    - How to test:
        1. Login as a seller and navigate to Frozen Items tab to view a frozen item.
        2. Click on the request unfreeze button. Later, it will update the item description as the item is requested to unfreeze.

5. **Add Buy Now** - *seller, buyer*
    - Description: Allows a buyer to buy an item directly.Also, Allows a seller to add an item with either directly buy now auction item.
    - How to test:
        *Seller*:
            1. Once you login as a seller, click on the add item button. 
            2. Seller will have a buy now option in add item form.
            3. Seller can also edit, remove, publish,etc for the buy now item.
        *Buyer*:
            1. Login as a buyer and once you click on an item 
            2. A buyer can directly buy a "Buy Now" item

6. **Freeze Items** - *admin*
    - Description: Allows a admin to freeze an Item
    - How to test:
        1. Once you navigate to [admin URL](https://prod.d2jvzxiq9gvlqo.amplifyapp.com/pages/adminPage).
        2. You will have an option to freeze items in freeze item tab.

7. **UnFreeze Items** - *admin*
    - Description: Allows a admin to freeze an Item
    - How to test:
        1. Once you navigate to [admin URL](https://prod.d2jvzxiq9gvlqo.amplifyapp.com/pages/adminPage).
        2. You will have an option to unfreeze items in unfreeze item tab.

8. **Generate a Forensic Report** - *admin*
    - Description: Generates a comprehensive report of top sellers and buyers with respect to most sold items.
    - How to test:
        1. Log in as an admin and navigate to the Forensic Report .
        2. Click the Generate Forensic Report button to fetch the latest report.
