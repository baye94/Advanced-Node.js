import { Schema, model } from 'mongoose';

const taskSchema = new Schema({
  description: {
    type: String,
    required: [true, 'A task must have a description'],
    trim: true
  },
  completed: {
    type: Boolean,
    default: false
  },
  owner: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'A task must belong to a user']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Task = model('Task', taskSchema);

export default Task;
