const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  roll: String,
  year: String,
  degree: String,
  project: String,
  hobbies: String,
  certificate: String,
  internship: String,
  aboutYourAim: String,
  image: String
});

const Member = mongoose.model("Member", memberSchema);

module.exports = Member;
