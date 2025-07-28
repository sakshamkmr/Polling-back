// queue.js
const { Queue } = require('bullmq');

const questionQueue = new Queue('question-queue', { connection: {
    host: '127.0.0.1',
    port: 6379,
    maxRetriesPerRequest: null, // BullMQ requires this to be null
  }});
module.exports = questionQueue;
