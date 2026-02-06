import Task from '../models/taskModel';
import catchAsync from '../utils/catchAsync';
import AppError from '../utils/appError';

export const createTask = catchAsync(async (req, res, next) => {
  if (!req.body.owner) req.body.owner = req.user.id;

  const newTask = await Task.create(req.body);

  res.status(201).json({
    status: 'success',
    data: {
      task: newTask
    }
  });
});

export const getAllTasks = catchAsync(async (req, res, next) => {
  const tasks = await Task.find({ owner: req.user.id });

  res.status(200).json({
    status: 'success',
    results: tasks.length,
    data: {
      tasks
    }
  });
});

export const deleteTask = catchAsync(async (req, res, next) => {
  const task = await Task.findOneAndDelete({
    _id: req.params.id,
    owner: req.user.id
  });

  if (!task) {
    return next(new AppError('No task found with that ID belonging to you', 404));
  }

  res.status(204).json({
    status: 'success',
    data: null
  });
});
