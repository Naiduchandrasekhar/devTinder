const express = require("express");

const app = express();

app.get("/testError", (req, res, next) => {
  try {
    // Simulating an error for demonstration purposes
    throw new Error("This is a test error!");
    res.send("success response");
  } catch (error) {
    res.status(500).send("An error occurred: " + error.message);
    //next(error); // Pass the error to the error-handling middleware
  }
});

app.use("/", (err, req, res, next) => {
  if(err) {
   console.error("Error occurred:");
   res.status(500).send("Something went wrong!");
  }
});

app.listen(7777, () => {
  console.log("Server is running on port 7777");
});
