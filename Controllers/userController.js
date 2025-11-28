const express=require("express")


exports.getUsers = async (req, res, next) => {
  try {
    const users = [
      { id: 1, name: "Akash", position: "Engineer" }
    ];
    res.json(users);
  } catch (error) {
    next(error);
  }
};
