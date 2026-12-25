import mongoose from 'mongoose'

// What a user looks like in the database.
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },

    // unique: no two accounts can share an email
    // lowercase: "Me@Mail.com" and "me@mail.com" count as the same email
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },

    // This is the HASHED password, never the real one.
    // select: false means it is left out of query results unless we ask for it,
    // so it cannot be sent to the browser by accident.
    password: { type: String, required: true, select: false },
  },
  { timestamps: true },
)

const User = mongoose.model('User', userSchema)

export default User
