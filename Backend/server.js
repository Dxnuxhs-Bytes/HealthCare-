const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const dotenv = require("dotenv");
const appointmentRoutes = require("./routes/appointmentRoutes");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const frontendPath = path.join(__dirname, "..", "Frontend");
const htmlPath = path.join(frontendPath, "JS", "HTML");
const javascriptPath = path.join(frontendPath, "JS");
const imagesPath = path.join(frontendPath, "images");

// Render runs behind a reverse proxy.
app.set("trust proxy", 1);

// Limit incoming request body sizes.
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({
    extended: true,
    limit: "10kb",
    parameterLimit: 20
}));

// Bounded in-memory rate limiter for public appointment bookings.
const bookingAttempts = new Map();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const MAX_BOOKINGS_PER_WINDOW = 5;
const MAX_TRACKED_CLIENTS = 10000;
let limiterRequestsSinceCleanup = 0;

function bookingRateLimiter(req, res, next) {
    const now = Date.now();
    const clientIp = req.ip || req.socket.remoteAddress || "unknown";

    let record = bookingAttempts.get(clientIp);

    if (!record || now >= record.resetAt) {
        record = {
            count: 0,
            resetAt: now + RATE_LIMIT_WINDOW_MS
        };
    }

    record.count += 1;

    if (!bookingAttempts.has(clientIp) &&
        bookingAttempts.size >= MAX_TRACKED_CLIENTS) {
        const oldestClient = bookingAttempts.keys().next().value;

        if (oldestClient !== undefined) {
            bookingAttempts.delete(oldestClient);
        }
    }

    bookingAttempts.set(clientIp, record);

    // Periodically remove expired entries.
    limiterRequestsSinceCleanup += 1;

    if (limiterRequestsSinceCleanup >= 100) {
        limiterRequestsSinceCleanup = 0;

        for (const [ip, entry] of bookingAttempts.entries()) {
            if (now >= entry.resetAt) {
                bookingAttempts.delete(ip);
            }
        }
    }

    if (record.count > MAX_BOOKINGS_PER_WINDOW) {
        const retryAfterSeconds = Math.ceil(
            (record.resetAt - now) / 1000
        );

        res.set("Retry-After", String(retryAfterSeconds));

        return res.status(429).json({
            message: "Too many booking attempts. Please try again later."
        });
    }

    next();
}

app.get("/api/health", (req, res) => {
    const databaseConnected = mongoose.connection.readyState === 1;

    res.status(databaseConnected ? 200 : 503).json({
        server: "running",
        database: databaseConnected ? "connected" : "disconnected"
    });
});

// Apply rate limiting only to public appointment submissions.
app.post(
    "/api/appointments",
    bookingRateLimiter,
    (req, res, next) => next()
);

app.use("/api/appointments", appointmentRoutes);

app.use("/images", express.static(imagesPath));
app.use("/JS", express.static(javascriptPath));
app.use(express.static(htmlPath));

app.get("/", (req, res) => {
    res.sendFile(path.join(htmlPath, "index.html"));
});

// Return consistent, non-sensitive JSON responses for request errors.
app.use((err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            message: "Invalid request body."
        });
    }

    if (err.type === "entity.too.large") {
        return res.status(413).json({
            message: "Request body is too large."
        });
    }

    console.error("Request processing error:", err.type || "unexpected_error");

    return res.status(500).json({
        message: "Unable to process this request."
    });
});

app.use((req, res) => {
    res.status(404).json({
        message: "Route not found."
    });
});

mongoose.connection.on("disconnected", () => {
    console.log("MongoDB disconnected.");
});

mongoose.connection.on("error", (error) => {
    console.error("MongoDB connection error:", error.name || "DatabaseError");
});

async function startServer() {
    if (!process.env.MONGODB_URI) {
        console.error("Startup failed: MONGODB_URI is not configured.");
        process.exit(1);
    }

    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB connected successfully.");

        app.listen(PORT, () => {
            console.log(`Healthcare server listening on port ${PORT}.`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.name || "StartupError");
        process.exit(1);
    }
}

startServer();