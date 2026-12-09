export function errorHandler(error, _request, response, _next) {
  const requestedStatus = Number(error.status ?? error.statusCode);
  let status =
    Number.isInteger(requestedStatus) && requestedStatus >= 400 && requestedStatus < 600
      ? requestedStatus
      : 500;

  if (error.code === 11000) {
    status = 409;
  } else if (error.name === "MulterError") {
    status = error.code === "LIMIT_FILE_SIZE" ? 413 : 400;
  } else if (error.name === "ValidationError" || error.name === "CastError") {
    status = 400;
  }

  if (status === 500) {
    console.error(error);
  }

  response.status(status).json({
    error:
      status === 500
        ? "Internal server error"
        : status === 409
          ? "A record with that value already exists."
          : error.name === "MulterError" && status === 413
            ? "Image files must be 5 MB or smaller."
            : error.message,
  });
}
