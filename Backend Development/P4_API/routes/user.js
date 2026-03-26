import express from "express";
import { login, register } from "../controllers/user.js";
const router = express.Router();
//user Register
// @api dsc:- user register
// @api method :- post
// @api endPoint :- /api/user/register
router.post("/register", register);
//user login
// @api dsc:- user login
// @api method :- post
// @api endPoint :- /api/user/login
router.post("/login", login);
export default router;
