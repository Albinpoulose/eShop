

import express from 'express';
const router = express.Router();
import {registration,login} from "./api/user.js";



router.post("/register",registration)
router.get("/login",login)
// Add more routes as needed






export default router;