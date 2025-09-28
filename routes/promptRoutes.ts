import express  from "express";
import { setPrompt } from "../controllers/promptController";

const router = express.Router();

router.post("/prompt", setPrompt);