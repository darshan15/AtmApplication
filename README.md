Simple ATM Application
This project is a fully web-based ATM (Automated Teller Machine) simulation built with a Java backend 
and a simple HTML, CSS, and JavaScript frontend. It provides core ATM functionalities through a clean 
user interface and is supported by a robust REST API.

Features:
User Authentication: Secure customer authentication using an account number and a 4-digit PIN.

Account Balance Inquiry: View the current account balance in real-time.

Cash Deposit: Simulate depositing cash into an account.

Cash Withdrawal: Simulate withdrawing cash, with validation against the account balance and a daily limit.

Daily Limit Tracking: Enforces a daily withdrawal limit that resets automatically each day.

Multi-Account Support: The system is designed to handle multiple distinct user accounts.

RESTful API: A well-defined HTTP REST API layer to support all frontend operations.

API Documentation: Automatically generated and interactive API documentation via Swagger UI.

Persistent Data Store: Utilizes an in-memory H2 database for data persistence during the application's lifecycle.

Tech Stack

Backend:
Java 17: Core programming language.
Spring Boot: Framework for creating stand-alone, production-grade applications.
Spring Web: For building the REST API.
Spring Data JPA: For simplifying database interactions.
H2 Database: In-memory relational database.
Maven: Dependency management and build tool.

Frontend:
HTML5: The structure of the web interface.
CSS3: Styling for the user interface.
JavaScript (ES6): For frontend logic, interactivity, and API communication.

API Documentation:
SpringDoc (Swagger/OpenAPI): For generating interactive API documentation.

Getting Started:
Follow these instructions to get the project compiled and running on your local machine.

Prerequisites
Before you begin, ensure you have the following installed:

Java Development Kit (JDK): Version 17 or later.
Apache Maven: A recent version of the Maven build tool.

Compilation and Execution Steps
Download the Project:
Obtain the project source code and place it in a directory on your computer.

Open a Terminal:
Navigate to the root directory of the project (the folder containing the pom.xml file).

Compile and Run the Application:
Execute the following Maven command. This command will compile the Java source code, download all necessary 
dependencies, and start the embedded web server.

mvn spring-boot:run

Once the application starts successfully, you will see log output in your terminal, ending with a message similar to this:
... Started AtmApplication in X.XXX seconds ...

The application is now running and accessible.

How to Use the Application:
1. Access the ATM Web Interface
   Open your web browser and navigate to: http://localhost:8080

You will be greeted with the ATM login screen.

2. Use Sample Accounts
   The application is pre-loaded with two sample accounts for testing:

Account 1:
Account Number: 123456789
PIN: 1234

Account 2:
Account Number: 987654321
PIN: 4321

Enter the credentials for either account to log in and perform transactions.

3. View the Database Records (H2 Console)
   You can directly inspect the state of the in-memory database while the application is running.

Navigate to: http://localhost:8080/h2-console

On the login page, use the following credentials:

JDBC URL: jdbc:h2:mem:atmdb
User Name: heb
Password: password

Click Connect. You can now run SQL queries, such as SELECT * FROM ACCOUNT;, to view the data.

4. Explore the REST API (Swagger UI)
   The project includes interactive API documentation that allows you to view and test all the backend endpoints.

Navigate to: http://localhost:8080/swagger-ui.html

This interface provides a detailed specification of the API and allows you to send test requests directly from your browser.# AtmApplication
