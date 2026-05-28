const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {

  try {

    const authHeader = req.headers.authorization;

    if (!authHeader) {

      return res.status(401).json({
        message: "No token"
      });
    }

    // ✅ Extract token
    const token = authHeader.split(" ")[1];

    // ✅ Verify
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "secret"
    );

    req.admin = decoded;

    next();

  } catch (err) {

    console.log(err);

    return res.status(401).json({
      message: "Session expired"
    });
  }
};