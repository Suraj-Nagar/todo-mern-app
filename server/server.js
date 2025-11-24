import express from 'express';
import dotenv from 'dotenv';
import connectionTodb from './config/db.js';
import todoRoute from './routes/todoRoutes.js';
import cors from 'cors';
dotenv.config();
const app = express();
app.use(express.json());

app.use(cors({
    origin:'http://localhost:5173',
    credential: true,
}));
app.use("/api/todos/",todoRoute);
const PORT =process.env.PORT||5000;
connectionTodb().then(() => {
    app.listen(PORT, () => {
        console.log(`server is running on http://localhost:${PORT}`);

    });
});
