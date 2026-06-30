"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const activity_1 = require("./models/activity");
const leaderboard_1 = require("./models/leaderboard");
const team_1 = require("./models/team");
const user_1 = require("./models/user");
const workout_1 = require("./models/workout");
const app = (0, express_1.default)();
const PORT = process.env.PORT || 8000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/octofit_db';
const codespaceName = process.env.CODESPACE_NAME;
const baseUrl = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : 'http://localhost:8000';
app.use(express_1.default.json());
app.get('/', (_req, res) => {
    res.json({
        status: 'ok',
        message: 'OctoFit Tracker API is running',
        baseUrl,
        endpoints: ['/api/health', '/api/users', '/api/teams', '/api/activities', '/api/leaderboard', '/api/workouts'],
    });
});
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', baseUrl });
});
app.get('/api/users', async (_req, res) => {
    const users = await user_1.User.find({});
    res.json({ message: 'Users endpoint', baseUrl, users });
});
app.get('/api/teams', async (_req, res) => {
    const teams = await team_1.Team.find({});
    res.json({ message: 'Teams endpoint', baseUrl, teams });
});
app.get('/api/activities', async (_req, res) => {
    const activities = await activity_1.Activity.find({}).sort({ date: -1 });
    res.json({ message: 'Activities endpoint', baseUrl, activities });
});
app.get('/api/leaderboard', async (_req, res) => {
    const leaderboard = await leaderboard_1.LeaderboardEntry.find({}).sort({ rank: 1 });
    res.json({ message: 'Leaderboard endpoint', baseUrl, leaderboard });
});
app.get('/api/workouts', async (_req, res) => {
    const workouts = await workout_1.Workout.find({});
    res.json({ message: 'Workouts endpoint', baseUrl, workouts });
});
const start = async () => {
    try {
        await mongoose_1.default.connect(MONGO_URI);
        console.log('Connected to MongoDB');
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
            console.log(`API base URL: ${baseUrl}`);
        });
    }
    catch (error) {
        console.error('Failed to connect to MongoDB', error);
        process.exit(1);
    }
};
start();
