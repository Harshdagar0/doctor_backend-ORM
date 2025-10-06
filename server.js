import swaggerOptions from "./Swagger.js";
import SwaggerUi from "swagger-ui-express";
import express from "express";
import cors from "cors";
import db from "./db.js";
import userRouter from "./Routes/userRoute.js";
import env from "dotenv";
import "./models/userModel.js"; // static import (important!)
import "./models/doctorModel.js";
import "./models/appointmentModel.js";
import doctorRoute from "./Routes/doctorRoute.js";
import adminRouter from "./Routes/adminRoute.js";

const app = express();

env.config();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


const PORT =  process.env.PORT || 3001;

app.use("/api-doc", SwaggerUi.serve, SwaggerUi.setup(swaggerOptions));

app.get("/", (req, res) => {
  res.send("connect hogya");
});

const startDb = async () => {
  try {
    await db.authenticate();
    console.log("Database connected");

    await db.sync(); // will create tables
    console.log("Tables created ✅");
  } catch (error) {
    console.error("DB Error:", error);
  }
};
startDb();

db.models.User.hasMany(db.models.Appointment, { foreignKey: "userId" });
db.models.Appointment.belongsTo(db.models.User, { foreignKey: "userId" });

db.models.Doctor.hasMany(db.models.Appointment, { foreignKey: "docId" });
db.models.Appointment.belongsTo(db.models.Doctor, { foreignKey: "docId" });

app.use("/user", userRouter);
app.use("/doctor", doctorRoute);
app.use("/admin", adminRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
