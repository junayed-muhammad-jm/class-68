"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserServices = void 0;
const use_model_js_1 = require("./use.model.js");
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const password_1 = require("../../utils/password");
const createUser = async (req, res) => {
    const user = await use_model_js_1.User.find({ email: req.body.email });
    if (user.length > 0) {
        res.status(http_status_codes_1.default.UNAUTHORIZED).json({
            status: "error",
            message: " user already exist",
        });
    }
    const createUser = await use_model_js_1.User.insertOne({
        ...req.body,
        password: await (0, password_1.encryptPassword)(req.body.password),
    });
    return createUser;
};
exports.UserServices = {
    createUser,
};
//# sourceMappingURL=user.services.js.map