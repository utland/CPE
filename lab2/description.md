## Requirements
### Functional
+ REQ1: The system should provide an opportunity for the User to register/logIn

+ REQ2: The system should display all available products and categories

+ REQ3: The system should provide an opportunity to manage user's cart, adding new products

+ REQ4: The system should form an order based on products, locating at the cart

+ REQ5: The system should display the history of user's orders

+ REQ6: The system should allow to leave reviews for a product

+ REQ7: The system should provide an opportunity to change the current order status

+ REQ8: The system should allow for management(create/update/delete) of products, suppliers, categories

+ REQ9: The system should allow to execute payment by different ways 
### Non-Functional
+ The system should have attractive design and convenient UI

+ The system should implement fast loading of product's page using pagination
## Use Cases
+ UC1: Register

+ UC2: Log In

+ UC3: Log In via login/password

+ UC4: Log In via google account

+ UC5: View a product

+ UC6: Add to cart

+ UC7: Leave a review

+ UC8: Place products

+ UC9: Manage categories

+ UC10: Manage suppliers

+ UC11: Place an order

+ UC12: Modify an order status

+ UC13: Select payment method

+ UC14: Pay upon receipt

+ UC15: Pay on the website

+ UC16: View the order's history

+ UC17: Cancel an order
## Requirements <-> Use Cases
| REQ/UC | UC1 | UC2 | UC3 | UC4 | UC5 | UC6 | UC7 | UC8 | UC9 | UC10 | UC11 | UC12 | UC13 | UC14 | UC15 | UC16 | UC17 |
| -------- | --- | --- | --- | --- | --- | --- | --- | --- | --- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| REQ1 |x |x |x |x | | | | | | | | | | | | | |
| REQ2 | | | | |x |x |x | | | | | | | | | | |
| REQ3 | | | | | |x | | | | |x |x |x |x |x |x |x |
| REQ4 | | | | | | | | | | |x |x |x |x |x |x |x |
| REQ5 | | | | | | | | | | | | | | | |x | |
| REQ6 | | | | | | |x | | | | | | | | | | |
| REQ7 | | | | | | | | | | | |x | | | | |x |
| REQ8 | | | | |x |x |x |x |x |x |x |x | | | | |x |
| REQ9 | | | | | | | | | | | |x |x |x |x | | |