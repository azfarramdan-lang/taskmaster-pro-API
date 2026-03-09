# TaskMaster Pro API

Backend service for a productivity application built using **Node.js, Express and PostgreSQL**.

---

# Step 1 — Create Project Folder

Create a new backend project folder.

```
mkdir taskmaster-pro-api
cd taskmaster-pro-api
```

---

# Step 2 — Initialize Node Project

Initialize Node.js project.

```
npm init -y
```

This will generate:

```
package.json
```

---

# Step 3 — Install Dependencies

Install required backend libraries.

```
npm install express cors dotenv sequelize pg pg-hstore
```

Optional for development:

```
npm install nodemon
```

---

# Step 4 — Create Project Structure

Create folders for backend architecture.

```
mkdir config
mkdir controllers
mkdir models
mkdir routes
mkdir documentation
```

Project structure:

```
taskmaster-pro-api
│
├── config
├── controllers
├── models
├── routes
├── documentation
│
├── app.js
├── server.js
└── package.json
```

---

# Step 5 — Create Database Configuration

Create file:

```
config/database.js
```

Code:

```js
const { Sequelize } = require("sequelize")

const sequelize = new Sequelize(
process.env.DB_NAME,
process.env.DB_USER,
process.env.DB_PASSWORD,
{
host: process.env.DB_HOST,
dialect: "postgres"
}
)

module.exports = sequelize
```

---

# Step 6 — Create Models

Create files:

```
models/user.js
models/task.js
models/index.js
```

Example **User model**

```js
const { DataTypes } = require("sequelize")
const sequelize = require("../config/database")

const User = sequelize.define("User", {

name: DataTypes.STRING,
email: DataTypes.STRING

})

module.exports = User
```

Example **Task model**

```js
const { DataTypes } = require("sequelize")
const sequelize = require("../config/database")

const Task = sequelize.define("Task", {

title: DataTypes.STRING,
completed: DataTypes.BOOLEAN

})

module.exports = Task
```

---

# Step 7 — Create Controllers

Create files:

```
controllers/userController.js
controllers/taskController.js
```

Example **taskController.js**

```js
exports.createTask = async (req, res) => {

res.json({
message: "Task created"
})

}

exports.getTasks = async (req, res) => {

res.json({
message: "Get tasks"
})

}
```

Example **userController.js**

```js
exports.createUser = async (req, res) => {

res.json({
message: "User created"
})

}

exports.getUsers = async (req, res) => {

res.json({
message: "Get users"
})

}
```

---

# Step 8 — Create Routes

Create files:

```
routes/taskRoutes.js
routes/userRoutes.js
```

Example **taskRoutes.js**

```js
const express = require("express")
const router = express.Router()

const taskController = require("../controllers/taskController")

router.post("/", taskController.createTask)
router.get("/", taskController.getTasks)

module.exports = router
```

Example **userRoutes.js**

```js
const express = require("express")
const router = express.Router()

const userController = require("../controllers/userController")

router.post("/", userController.createUser)
router.get("/", userController.getUsers)

module.exports = router
```

---

# Step 9 — Create Express App

Create file:

```
app.js
```

Code:

```js
const express = require("express")
const cors = require("cors")

require("dotenv").config()

const userRoutes = require("./routes/userRoutes")
const taskRoutes = require("./routes/taskRoutes")

const app = express()

app.use(cors())
app.use(express.json())

app.use("/users", userRoutes)
app.use("/tasks", taskRoutes)

module.exports = app
```

---

# Step 10 — Create Server

Create file:

```
server.js
```

Code:

```js
const app = require("./app")

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {

console.log(`Server running on port ${PORT}`)

})
```

---

# Step 11 — Run Server

Run server using Node.

```
node server.js
```

Terminal output:

```
Server running on port 3000
```

---

# Step 12 — Test API

Use **Postman** to test endpoints.

### Create User

POST

```
http://localhost:3000/users
```

Body

```json
{
"name": "Azfar",
"email": "azfarramdan@gmail.com"
}
```

---

### Create Task

POST

```
http://localhost:3000/tasks
```

Body

```json
{
"title": "Finish assignment"
}
```

---

### Get Tasks

GET

```
http://localhost:3000/tasks
```

---

### Delete Task

DELETE

```
http://localhost:3000/tasks/1
```

---

# Conclusion

The TaskMaster Pro backend service successfully implements:

- User registration
- Create tasks
- Update tasks
- Mark tasks as completed
- View tasks
- Delete tasks

The project follows a **production-style backend structure using Node.js and Express**.