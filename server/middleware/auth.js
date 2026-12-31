const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "No valid token provided",
      });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Token missing",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret");
    req.admin = decoded;

    next();
  } catch (err) {
    console.error("Auth error:", err.message);

    return res.status(401).json({
      message: "Session expired or invalid token",
    });
  }
};
