const db = require("../config/db");
const bcrypt = require("bcrypt");

exports.register = async (req, res) => {
  const { name, email, password, role, location } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const query = "INSERT INTO users (name,email,password,role,location) VALUES (?,?,?,?,?)";

  db.query(query, [name, email, hashedPassword, role, location], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({ message: "User registered successfully" });
  });
};

const jwt = require("jsonwebtoken")

exports.login = (req, res) => {

  const { email, password } = req.body

  const query = "SELECT * FROM users WHERE email = ?"

  db.query(query, [email], async (err, result) => {

    if (err) return res.status(500).json(err)

    if (result.length === 0) {
      return res.json({ message: "User not found" })
    }

    const user = result[0]

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return res.json({ message: "Invalid password" })
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      "secretkey",
      { expiresIn: "1h" }
    )

    res.json({
      message: "Login successful",
      token: token,
      role: user.role
    })

  })

}