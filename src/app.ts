import express, { Application } from "express";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth";
import cors from 'cors';
import { categoryRouter } from "./modules/category/category.router";
import { tutorProfileRouter } from "./modules/tutorProfile/tutor.router";
import { availabilityRouter } from "./modules/availability/availability.router";
import { bookingRouter } from "./modules/Booking/booking.router";
import { adminRouter } from "./modules/admin/admin.router";
import { reviewRouter } from "./modules/review/review.router";

const app: Application = express();

app.use((req, res, next) => {
  console.log("Origin:", req.headers.origin);
  next();
});



app.use(
  cors({
    origin: process.env.APP_URL || "http://localhost:3000",
    credentials: true,
  })

);

app.use(express.json());

app.all("/api/auth/*splat", toNodeHandler(auth));

app.use("/api", categoryRouter)
app.use("/profile", tutorProfileRouter)
app.use("/booking", bookingRouter)
app.use("/availability", availabilityRouter)
app.use("/admin", adminRouter)
app.use("/review", reviewRouter)

app.get("/", (req, res) => {
    res.send("SkillBridge API is running 🚀");
});

export default app;