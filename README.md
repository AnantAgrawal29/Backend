# Backend | Server-side development lab

A hands-on Node.js and Express learning repository, progressing from basic HTTP routes to database-backed web applications and an online-shop project.

<p align="center">
  <img src="docs/readme-flow.svg" width="100%" alt="HTTP REQUEST PATH: CLIENT, HTTP / AJAX → ROUTES, Express middleware → CONTROLLER, Application logic → DATA, MongoDB / SQL"/>
</p>

![Node.js: Runtime](https://img.shields.io/badge/Node.js-Runtime-339933?style=flat-square&logo=nodedotjs&logoColor=white) ![Express: Routing](https://img.shields.io/badge/Express-Routing-493176?style=flat-square&logo=express&logoColor=white) ![MongoDB: Database](https://img.shields.io/badge/MongoDB-Database-47A248?style=flat-square&logo=mongodb&logoColor=white) ![MySQL: Database](https://img.shields.io/badge/MySQL-Database-4479A1?style=flat-square&logo=mysql&logoColor=white)

## Learning tracks

| Topic | Repository examples |
| --- | --- |
| HTTP and rendering | [Intro](intro), [static and dynamic pages](static%20and%20dynamic), [file serving](file%20serving) |
| Routing and structure | [Dynamic routes and errors](dynamic%20routes%20and%20error%20handling), [MVC refactoring](mvc%20code%20refractoring) |
| Data | [MySQL](mysql%20intro), [MongoDB](mongodb%20intro) |
| Application behavior | [AJAX and asynchronous requests](ajax%20and%20asynchronous), [authentication](authentication), [CSRF exercises](csrf%20attacks) |
| Integrated project | [Online shop](online%20shop) |

## Featured project: online shop

An Express/EJS application combining product and cart routes, authentication, MongoDB-backed sessions, order and admin routes, middleware and CSRF handling. The repository includes payment-related dependencies; it is a learning project, not a production commerce service.

## Run an example

Install Node.js and npm. Each exercise is independent; navigate to the one you want.

~~~bash
git clone https://github.com/AnantAgrawal29/Backend.git
cd Backend/intro
npm install
npm start
~~~

Open `http://localhost:3000` to try the introductory form and routes.

For the shop:

~~~bash
# From the repository root
cd "online shop"
npm install
npm start
~~~

The shop requires MongoDB and valid local configuration in [config/config.js](online%20shop/config/config.js). Configure development-only values securely before running; use test credentials only. Do not commit secrets.

---

[Anant Agrawal · Portfolio](https://github.com/AnantAgrawal29)
