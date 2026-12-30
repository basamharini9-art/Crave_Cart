import express from "express";
import cors from "cors";
import menuRoutes from "./routes/menuRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

const app = express();
app.use(cors({
  origin: (origin, callback) => {
    if (
      !origin ||
      origin === "https://crave-cart-five-gules.vercel.app" ||
      /^https:\/\/crave-cart-[a-z0-9-]+-basamharini9-art\.vercel\.app$/.test(origin)
    ) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"]
}));
app.use(express.json());

app.get("/", (req, res) => res.send("CraveCart API is running 🍔"));
app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Something went wrong on the server." });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`CraveCart API running at http://localhost:${PORT}`));
