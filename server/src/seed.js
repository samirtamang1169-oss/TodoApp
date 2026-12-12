require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Task = require("./models/Task");

const tasks = [
  {
    title: "Complete Web Development Assignment",
    description:
      "Finish the To-Do List REST API project and check that all features are working properly.",
    isCompleted: false
  },
  {
    title: "Attend Java Programming Class",
    description:
      "Learn about object-oriented programming and practice Java coding examples.",
    isCompleted: true
  },
  {
    title: "Prepare Database Project Report",
    description:
      "Write the project documentation and explain the database design and implementation.",
    isCompleted: false
  },
  {
    title: "Practice React Components",
    description:
      "Improve React skills by creating components and understanding how props and state work.",
    isCompleted: true
  },
  {
    title: "Revise Software Engineering Concepts",
    description:
      "Review important topics related to software development, testing, and project management.",
    isCompleted: false
  },
  {
    title: "Complete Operating System Practical",
    description:
      "Review Linux commands and complete the remaining operating system lab exercises.",
    isCompleted: true
  }
];

const seedTasks = async () => {
  try {
    await connectDB();

    for (const task of tasks) {
      await Task.updateOne(
        { title: task.title },
        { $set: task },
        { upsert: true }
      );
    }

    console.log("Six task records inserted or updated successfully.");
  } catch (error) {
    console.error("Error inserting tasks:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedTasks();
