const asyncHandler = (requestHandler) => {
  (req, res, next) => {
    // THIS SYNTEX IS FOR PROMISE MENTHOD IN CODEBASE
    Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err));
  };
};

export { asyncHandler };

// const asyncHandler = (fn) => async (req, res, next) => {
//   try {
//     await fn(res, req, next);
//   } catch (error) {
//     res.status(err.code || 500).json({
//       // TRY AND CATCH METHOD FOR THE CODEBASE //
//       success: false,
//       message: err.message,
//     });
//   }
// };
