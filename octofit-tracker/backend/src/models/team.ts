import mongoose, { Schema, type Document } from 'mongoose';

export interface ITeam extends Document {
  name: string;
  sport: string;
  members: string[];
  focus: string;
}

const teamSchema = new Schema<ITeam>({
  name: { type: String, required: true },
  sport: { type: String, required: true },
  members: [{ type: String }],
  focus: { type: String, required: true },
});

export const Team = mongoose.model<ITeam>('Team', teamSchema);
