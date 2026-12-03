import { NextFunction, Response } from "express";
import { ExtendedRequest } from "./validateJWT";

export const DEFAULT_ADMIN_EMAIL = "zedalmanaa30@gmail.com";

// يُستخدم بعد validateJWT: يسمح فقط لإيميل الأدمن بالمرور
const validateAdmin = (req: ExtendedRequest, res: Response, next: NextFunction) => {
    const adminEmail = (process.env.ADMIN_EMAIL || DEFAULT_ADMIN_EMAIL).trim().toLowerCase();
    const userEmail = String(req.user?.email ?? "").trim().toLowerCase();

    if (!userEmail || userEmail !== adminEmail) {
        res.status(403).send("غير مصرح لك بالدخول إلى هذه الصفحة");
        return;
    }
    next();
};

export default validateAdmin;
