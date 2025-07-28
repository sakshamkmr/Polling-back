// worker.js
const { Worker } = require('bullmq');
const IORedis = require('ioredis');
const mongoose = require('mongoose');
const Question = require('./schemas/question'); // your Mongoose model
require("dotenv").config();

const connection = {
    host: '127.0.0.1',
    port: 6379,
    maxRetriesPerRequest: null, // BullMQ requires this to be null
  };

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
const worker = new Worker(
  'question-queue',
  async job => {
    const { questionId } = job.data;

    const question = await Question.findById(questionId);
    if (!question) return;

    if (job.name === 'go-live') {
      question.status = 'active';
      console.log(`Marked question ${questionId} as active`);
    } else if (job.name === 'go-past') {
      question.status = 'past';
      console.log(`Marked question ${questionId} as past`);
    }
    await question.save();
  },
  { connection }
);
