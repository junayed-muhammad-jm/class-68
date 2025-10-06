"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validationCheck = void 0;
const validationCheck = (scheme) => {
    return async (req, res, next) => {
        console.log("from validation");
        next();
        // try {
        //   await scheme.parseAsync(req.body);
        //   next();
        // } catch (error: any) {
        //   const newArr = JSON.parse(error).map((errorItem: any) => {
        //     return {
        //       path: errorItem.path[0],
        //       message: errorItem.message,
        //     };
        //   });
        //   console.log(newArr);
        //   next({
        //     type: "ZodError",
        //     error: newArr,
        //   });
        // }
    };
};
exports.validationCheck = validationCheck;
//# sourceMappingURL=validaitonCheck.js.map