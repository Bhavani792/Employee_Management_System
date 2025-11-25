# Employee Management System

This Employee Management System is a full-stack application built using Spring Boot and JavaScript, designed to follow clean coding practices and enterprise application structure.

The system supports end-to-end CRUD operations, interactive UI updates, and a fully layered architecture..

---

## 🚀 Features

- Add new employees  
- View all employees  
- Update employee details  
- Delete employees  
- Search employee by ID  

---

## 🛠️ Technologies Used

### **Backend**
- Java 17+
- Spring Boot
- Spring Web
- Spring Data JPA
- H2 Database

### **Frontend**
- HTML
- CSS
- Bootstrap 5
- JavaScript (Fetch API)

---

## 📁 Project Structure

```
Employee_Management_System/
├── src/
│   ├── main/
│   │   ├── java/com/ems/
│   │   │    ├── controller/
│   │   │    ├── service/
│   │   │    ├── repository/
│   │   │    ├── model/
│   │   │    └── EmployeeManagementApplication.java
│   │   └── resources/
│   │        └── application.properties
│   └── test/
├── pom.xml
├── README.md
└── .gitignore
```

---

## ⚙️ How to Run

1. Update your MySQL username and password in `application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/employee_db
spring.datasource.username=root
spring.datasource.password=your_password
spring.jpa.hibernate.ddl-auto=update

2. Run the application:
mvn spring-boot:run

3. The project will start on:
http://localhost:9090

4. API Endpoints:

| Method | Endpoint        | Description        |
| ------ | --------------- | ------------------ |
| GET    | /employees      | Get all employees  |
| GET    | /employees/{id} | Get employee by ID |
| POST   | /employees      | Add new employee   |
| PUT    | /employees/{id} | Update employee    |
| DELETE | /employees/{id} | Delete employee    |

>>> What I Learned:

- Building REST APIs using Spring Boot
- Creating layered architecture (Controller → Service → Repository)
- Using JPA + H2 for quick database operations
- Connecting frontend with backend using Fetch API
- Designing responsive UI with Bootstrap
- Testing APIs with Postman
- Hosting frontend inside Spring Boot.
