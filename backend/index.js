require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

app.use(
    cors({
        origin: [
            "http://localhost:5173",
            "http://localhost:3000"
        ],
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

app.use(express.json());
const PORT = process.env.PORT || 8090;
const ConnectDB = require("./db/db");
ConnectDB();

const quizRoute = require("./routes/quizRoutes");
const userRoute = require("./routes/userRoutes");
const loginRoute = require("./routes/loginRoutes");
const publicQuizRoute = require("./routes/publicQuizRoutes");
const quizSetRoute = require("./routes/quizSetRoutes");
app.use("/quiz", quizRoute);
app.use("/user", userRoute);
app.use("/login", loginRoute);
app.use("/public-quiz", publicQuizRoute);
app.use("/quiz-set", quizSetRoute);
app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
});