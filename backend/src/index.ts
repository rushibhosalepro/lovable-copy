import cors from "cors";
import express from "express";
import { generateProjectId } from "./utils";
const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "*",
  })
);

app.post("/projects", async (req, res) => {
  try {
    const id = generateProjectId();
    return res.status(201).json({
      id,
      link: `${process.env.BASE_URL}/${id}`,
      status: "in_progress",
    });
  } catch (error) {}
});

// sandbox
app.get("/sandbox/url", async (req, res) => {
  res.json({
    url: "",
  });
});
app.get("sandbox/dev-server", async (req, res) => {
  res.json({
    url: "",
  });
});
app.listen(process.env.SERVER_PORT, () =>
  console.log(`server listening on port ${process.env.SERVER_PORT}`)
);
