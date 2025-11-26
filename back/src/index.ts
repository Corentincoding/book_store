import express from "express";
import cors from "cors";
import { PrismaClient } from "../src/generated/prisma/client";
import dotenv from "dotenv";
import bookRouter from "./services/bookService";
import commandRouter from "./services/commandService";
import tabulatorRouter from "./services/tabulatorService";
import weatherRouter from "./services/weatherService";

dotenv.config();

const app = express();
const prisma = new PrismaClient();

app.use(cors(
  {
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }
 ));
app.use(express.json());
app.use("/books", bookRouter)
app.use("/commands", commandRouter)
app.use("/tabulator", tabulatorRouter)
app.use("/weather", weatherRouter)

app.listen(3000, () => console.log("Server running on port 3000"));
