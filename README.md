# CS465-fullstack
CS-465 Full Stack Development with MEAN

**Compare and contrast the types of frontend development you used in your full stack project, including Express HTML, JavaScript, and the single-page application (SPA).**
Travlr website uses Express routes, controllers, and Handlebars templates to build HTML pages on the server. JavaScript adds behavior to the server and browser, and it also handles requests and form data. The Angular admin app is an SPA, so a single page app. It loads only once and uses components, services, and routes to update the screen as staff view or manage trips instead of loading many separate pages.

**Why did the backend use a NoSQL MongoDB database?**
MongoDB stores Travlr data as documents, and those are used to display trip records. Mongoose provides schemas and models to organize data with Express backend. This lets the public website and also the admin SPA use the same database for trips.


**How is JSON different from Javascript and how does JSON tie together the frontend and backend development pieces?**
JavaScript is a programming language. JSON is more like a format to store structured information you will need to use later, and it can be preferable over a database for data that is lightweight and easy to store in small amounts inside the app files itself. Travlr API sends trip records as JSON, which Angular can read to display trips or send back when staff add or update trips. Express can also use it to render Handlebars pages for trips.


**Provide instances in the full stack process when you refactored code to improve functionality and efficiencies, and name the benefits that come from reusable user interface (UI) components.**
I refactored repeated parts into Handlebars partials for the header and page layout so the code could be cleaner and more lightweight. In Angular, trip cards display trip information while services keep API requests in one place for components to use. Reusable UI components reduce make the code easier to update and it can also help make it look visually cohesive due to the shared styles. Also this way you can edit the style and it will reflect in all pages that use those specific components.


**Methods for request and retrieval necessitate various types of API testing of endpoints, in addition to the difficulties of testing with added layers of security. Explain your understanding of methods, endpoints, and security in a full stack application.**
GET retrieves trip data. POST adds a trip. PUT updates a trip and DELETE removes one. An endpoint combines the API route and the method, like GET /api/trips or PUT /api/trips/:tripCode. It is important to test it so you can see if it works as intended, and Postman was what I used to check these requests. In Travlr, trip changes require a valid staff login and token, so testing for that requires checking if requests without staff access are rejected.


**How has this course helped you in reaching your professional goals? What skills have you learned, developed, or mastered in this course to help you become a more marketable candidate in your career field?**
This course helped me understand how frontend pages, APIs, servers, and databases work together in a full stack app. Before I wasn't as comfortable working with the backend side of things, but here I was able to become more confident with Express, MongoDB/Mongoose, and authentication. I never made an Angular app before so that was a learning curve too. I worked with JavaScript, which I also do for personal projects, so strengthening my JavaScript skills will always help for those. I also learned how to use APIs and work with charts, since it has been a while since I made those for a class. I try to make my components reusable in personal projects, but in the context of a full stack app, it was important to see how all these different areas communicate. This will be useful for me when I pursue full stack development.
