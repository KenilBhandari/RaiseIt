import app from "./app.js"


const PORT = process.env.PORT || 5000


app.get("/health", (req,res) => {
  res.json({status: "backend running"})
})

app.listen(PORT, () => {
  console.log(`Server running on PORT: ${PORT}`);
})