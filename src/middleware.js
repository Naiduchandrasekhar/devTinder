const express = require("express");

const app = express();

const { adminAuth, userAuth } = require("./Middleware/auth");

app.use("/admin", adminAuth);
    
app.get("/admin/data", (req, res, next) => {
  console.log("admin executed!");
  res.send("admin response");
});

app.get("/user", userAuth, (req, res, next) => {
  console.log("user executed!");
  res.send("user response");
});

// app.get("/admin", (req, res, next) => {
//   const token = "xyz";
//   const isAdminAuthroized = token === "xyz";
//   if (isAdminAuthroized) {
//     console.log("admin executed!");
//     res.send("admin response");
//   } else {
//     res.status(403).send("Unauthorized access");
//   }
// });

// app.get("/user", (req, res, next) => {
//   const token = "xyz";
//   const isAdminAuthroized = token === "xyz";
//   if (isAdminAuthroized) {
//     console.log("user executed!");
//     res.send("user response");
//   } else {
//     res.status(403).send("Unauthorized access");
//   }
// });

app.listen(7777, () => {
  console.log("Server is running on port 7777");
});
