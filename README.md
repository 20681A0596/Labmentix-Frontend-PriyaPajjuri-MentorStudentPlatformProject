# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# MentorConnect – 1-on-1 Mentorship Platform

# Project Overview

MentorConnect is a full-stack web application that connects students with experienced mentors through personalized one-to-one mentorship sessions.

The application allows students to discover mentors, request mentorship sessions, and attend online meetings. Mentors can manage their profiles, review student requests, and accept or reject mentorship bookings.

The main goal of this project is to create an interactive platform that makes mentorship accessible, organized, and convenient.

# Objectives

- Connect students with professional mentors.
- Provide a platform for one-to-one mentorship.
- Simplify mentorship session booking and scheduling.
- Allow mentors to manage student requests.
- Support online meetings between students and mentors.
- Provide secure authentication and role-based access.

# Technology Stack

Frontend

- React.js
- Vite
- HTML5
- CSS3
- JavaScript
- Axios
- React Router DOM
- Lucide React

Backend

- Java
- Spring Boot
- Spring Security
- JWT Authentication
- Spring Data JPA
- Hibernate
- REST APIs
- Maven

Database

- PostgreSQL

Communication and Meeting

- WebRTC for real-time audio/video communication.
- WebSocket signalling for exchanging connection information.
- Browser MediaDevices API for camera and microphone access.

Development Tools

- Visual Studio Code
- IntelliJ IDEA / Eclipse
- Postman
- PostgreSQL
- Git and GitHub

# Main Modules

1. Authentication Module

- Student registration.
- Mentor registration.
- Login and logout.
- JWT-based authentication.
- Role-based access.

2. Student Module

- Student dashboard.
- Browse available mentors.
- View mentor profiles.
- Request mentorship sessions.
- Cancel session requests.
- Join approved meetings.
- Manage mentorship sessions.

3. Mentor Module

- Mentor dashboard.
- Manage mentor profile.
- View incoming session requests.
- Accept or reject requests.
- View scheduled sessions.
- Start and end mentorship meetings.

4. Session Management Module

The application supports the following session statuses:

- PENDING
- APPROVED / ACCEPTED
- REJECTED
- CANCELLED
- COMPLETED

5. Video Meeting Module

- One-to-one online meetings.
- Camera on/off controls.
- Microphone mute/unmute controls.
- Join Meeting functionality.
- End Meeting functionality.


# Application Workflow

1. Students and mentors register on the platform.
2. Users log in using their credentials.
3. Students browse available mentors.
4. Students request a mentorship session.
5. Mentors receive the booking request.
6. Mentors accept or reject the request.
7. Approved sessions become available for joining.
8. Students and mentors join the online meeting.
9. After the discussion, the meeting is ended and the session is marked as completed.


# ScreenShots
![home.png](../../../../OneDrive/Desktop/home.png)

![register.png](../../../../OneDrive/Desktop/register.png)

![login.png](../../../../OneDrive/Desktop/login.png)

![availablementors.png](../../../../OneDrive/Desktop/availablementors.png)

![bookingsession.png](../../../../OneDrive/Desktop/bookingsession.png)

![mentordashboard.png](../../../../OneDrive/Desktop/mentordashboard.png)

![studentdashboard.png](../../../../OneDrive/Desktop/studentdashboard.png)

![videoroom.png](../../../../OneDrive/Desktop/videoroom.png)

![cameramicrophone.png](../../../../OneDrive/Desktop/cameramicrophone.png)

![Joiningvideocall.png](../../../../OneDrive/Desktop/Joiningvideocall.png)

![sessionactive.png](../../../../OneDrive/Desktop/sessionactive.png)

![monacoCodeedoitor.png](../../../../OneDrive/Desktop/monacoCodeedoitor.png)

![sessionchat.png](../../../../OneDrive/Desktop/sessionchat.png)

![acceptrejectsession.png](../../../../OneDrive/Desktop/acceptrejectsession.png)

![pendingsession.png](../../../../OneDrive/Desktop/pendingsession.png)

![approvedsession.png](../../../../OneDrive/Desktop/approvedsession.png)

![completedSession.png](../../../../OneDrive/Desktop/completedSession.png)
# Project Architecture

The application follows a three-tier architecture:

1. Presentation Layer – React.js frontend.
2. Business Logic Layer – Java Spring Boot backend.
3. Data Layer –PostgreSQL database.

Frontend communicates with the backend using REST APIs. The backend processes requests and interacts with MySQL using Spring Data JPA and Hibernate.

# Database – PostgreSQL

PostgreSQL is used as the relational database management system for MentorConnect.

It stores and manages application data, including:

- Student and mentor details.
- User registration and login information.
- Mentor profiles and skills.
- Mentorship session requests.
- Session booking details.
- Session statuses such as Pending, Approved, Rejected, Cancelled, and Completed.

# Database Configuration

Configure PostgreSQL in "application.properties":

spring.datasource.url=jdbc:postgresql://localhost:5432/mentorconnect
spring.datasource.username=YOUR_DB_USERNAME
spring.datasource.password=YOUR_DB_PASSWORD

spring.datasource.driver-class-name=org.postgresql.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect

Create the database:

CREATE DATABASE mentorconnect;

Database Integration

Spring Data JPA and Hibernate are used to connect the Spring Boot backend with PostgreSQL and perform database operations.

The exact tables depend on the implemented entity relationships.

Installation and Setup

Prerequisites

- Node.js and npm
- Java JDK
- Maven
- Visual Studio Code or IntelliJ IDEA

# Frontend Setup

Clone the repository:

git clone YOUR_GITHUB_REPOSITORY_URL

Navigate to the frontend folder:

cd frontend

Install dependencies:

npm install

Start the frontend:

npm run dev

Backend Setup

Navigate to the backend folder:

cd backend

Configure your MySQL database connection in:

"src/main/resources/application.properties"

Example:

spring.datasource.url=jdbc:mysql://localhost:3306/mentorconnect
spring.datasource.username=YOUR_DB_USERNAME
spring.datasource.password=YOUR_DB_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

Run the Spring Boot application:

mvn spring-boot:run

Database Setup

Create the database in MySQL:

CREATE DATABASE mentor_db;

Configure your database credentials before running the backend.

# Future Enhancements

- Online payment integration.
- Advanced mentor search and filters.
- Session reminders and notifications.
- Mentorship feedback and ratings.
- Improved video meeting experience.
- Session history and analytics.

# Learning Outcomes

Through this project, I gained practical experience in:

- React.js frontend development.
- Java Spring Boot backend development.
- REST API integration.
- JWT authentication and authorization.
- PostgreSQL database management.
- Full-stack application development.
- Session booking and management.
- Real-time communication concepts.

# Conclusion

MentorConnect provides a convenient platform for students and mentors to connect, schedule personalized sessions, and interact through online meetings.

The project demonstrates the integration of modern frontend technologies, Java backend development, and relational database management.

---

# Github and Deployment links





Project Name: MentorConnect – 1-on-1 Mentorship Platform

Frontend: React.js

Backend: Java Spring Boot

Database: PostgeSQL

Developer: Priya Pajjuri