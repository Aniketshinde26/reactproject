const winston = require('winston');
const { combine, timestamp, printf } = winston.format;

// Custom log format
const logFormat = printf(({ level, message, timestamp }) => {
  return `${timestamp} [${level}] : ${message}`;
});

// Logger configuration
const logger = winston.createLogger({
  level: 'info',  // Default log level
  format: combine(
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    logFormat
  ),
  transports: [
    // Console output (Optional, remove if you don't need console output)
    // new winston.transports.Console({
    //   format: winston.format.combine(
    //     winston.format.colorize(),
    //     logFormat
    //   ),
    // }),

    // Log to a file in the "logs" folder with a file name of app.log
    new winston.transports.File({
      filename: 'logs/app.log',  // Change this to your preferred file location
      maxsize: 1000000,  // Optional: Max file size in bytes
      maxFiles: 3,  // Optional: Keep a maximum of 3 log files (rotate)
    }),
  ],
});

module.exports = logger;
