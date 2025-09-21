
// const jwt = require("jsonwebtoken");

// const verifyAdminToken = (req, res, next) => {
//   const authHeader = req.headers["authorization"];
//   const token = authHeader.split(" ")[1];
//   if (!token) {
//     return res.status(401).json({ message: "No token provided" });
//   }
//   jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
//     if (err) {
//       console.error("Token verification failed:", err);
//       return res.status(403).json({ message: "Failed to authenticate token" });
//     }
//     req.adminId = decoded.id;
//     next();
//   });
// };

// module.exports = verifyAdminToken;