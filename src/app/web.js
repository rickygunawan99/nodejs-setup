import express from "express";
import {publicApi} from "../api/public.js";

export const web = express();

web.use(publicApi)