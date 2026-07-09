import express from "express";
import { generateShortUrl } from "../controllers/url.controllers.js";

const Router = express.Router();

Router.post("/", generateShortUrl);

export default Router;
