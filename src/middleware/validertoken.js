import jwt from "jsonwebtoken";

export async function validar(req, res, next) {
    const { token } = req.cookies;
    if (!token) {
        return res.status(401).json({ message: "Sin token, autorización denegada" });
    }
    jwt.verify(token, "mysecretkey", (error, decoded) => {
        if (error) {
            return res.status(401).json({ message: " token Invalido" });
        }
        req.decoded = decoded;
        next();
    });
}
