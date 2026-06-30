"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const user_1 = require("../models/user");
const team_1 = require("../models/team");
const activity_1 = require("../models/activity");
const leaderboard_1 = require("../models/leaderboard");
const workout_1 = require("../models/workout");
// Seed the octofit_db database with test data
async function seed() {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/octofit_db';
    await mongoose_1.default.connect(mongoUri);
    console.log('Connected to MongoDB for seeding');
    await Promise.all([
        user_1.User.deleteMany({}),
        team_1.Team.deleteMany({}),
        activity_1.Activity.deleteMany({}),
        leaderboard_1.LeaderboardEntry.deleteMany({}),
        workout_1.Workout.deleteMany({}),
    ]);
    const users = await user_1.User.insertMany([
        { name: 'Ava Chen', email: 'ava@example.com', age: 29, fitnessGoal: 'Build endurance', level: 'Intermediate' },
        { name: 'Luis Ortega', email: 'luis@example.com', age: 34, fitnessGoal: 'Lose weight', level: 'Beginner' },
        { name: 'Mina Patel', email: 'mina@example.com', age: 27, fitnessGoal: 'Increase strength', level: 'Advanced' },
    ]);
    const teams = await team_1.Team.insertMany([
        { name: 'River Runners', sport: 'Running', members: [users[0].id, users[1].id], focus: 'Endurance' },
        { name: 'Iron Crew', sport: 'CrossFit', members: [users[2].id], focus: 'Strength' },
    ]);
    const activities = await activity_1.Activity.insertMany([
        { userId: users[0].id, type: 'Run', durationMinutes: 45, caloriesBurned: 480, date: new Date('2026-06-20') },
        { userId: users[1].id, type: 'Cycling', durationMinutes: 30, caloriesBurned: 320, date: new Date('2026-06-21') },
        { userId: users[2].id, type: 'Strength', durationMinutes: 60, caloriesBurned: 590, date: new Date('2026-06-22') },
    ]);
    await leaderboard_1.LeaderboardEntry.insertMany([
        { userId: users[0].id, name: users[0].name, score: 980, rank: 1 },
        { userId: users[1].id, name: users[1].name, score: 840, rank: 2 },
        { userId: users[2].id, name: users[2].name, score: 1020, rank: 3 },
    ]);
    await workout_1.Workout.insertMany([
        { name: 'Tempo Run', focus: 'Cardio', difficulty: 'Intermediate', durationMinutes: 35, equipment: ['Shoes'] },
        { name: 'Upper Body Blast', focus: 'Strength', difficulty: 'Beginner', durationMinutes: 40, equipment: ['Dumbbells'] },
        { name: 'Yoga Flow', focus: 'Recovery', difficulty: 'Intermediate', durationMinutes: 25, equipment: ['Mat'] },
    ]);
    console.log('Seeded users, teams, activities, leaderboard, and workouts');
    await mongoose_1.default.disconnect();
}
seed().catch((error) => {
    console.error('Seeding failed', error);
    process.exit(1);
});
