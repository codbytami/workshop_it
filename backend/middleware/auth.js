import jwt from "jsonwebtoken";

export const JWT_SECRET = "cheie_secreta_vlog_it_2026";

export const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Neautorizat. Lipsește token-ul." });
  }

  try {
    const token = authHeader.split(" ")[1];
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token invalid sau expirat." });
  }
};