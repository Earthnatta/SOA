import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());

// ขั้นตอน 2: บอก Express ว่าโฟลเดอร์ public เป็น static folder
app.use(express.static("public"));

// API endpoint
app.get("/cpi", async (req, res) => {
  const response = await fetch(
    "https://apigw1.bot.or.th/bot/public/Stat-Prices/v2/DAILY_CPI/?start_period=2023-01&end_period=2023-06",
    {
      headers: { "X-IBM-Client-Id": "8c8f489e-a183-44a1-bdad-4cfa4c995245" },
    }
  );
  const data = await response.json();
  res.json(data);
});

app.listen(3001, () => console.log("✅ Server running at http://localhost:3001"));
