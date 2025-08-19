import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import { v4 as uuid } from 'uuid';
import Session from './models/Session.js';
import { QUESTION_FLOW, getNextKey, getQuestionByKey, needsClarification } from './logic/questions.js';
import { buildResumeModel, asDocxBuffer, asPdfBuffer } from './logic/resume.js';

const app = express();
app.use(cors());
app.use(bodyParser.json());

mongoose.connect(process.env.MONGO_URI).then(() => console.log('✅ Mongo connected'));

app.post('/api/start', async (req, res) => {
  const sessionId = uuid();
  const nextKey = QUESTION_FLOW[0].key;
  const s = await Session.create({ sessionId, answers: {}, currentKey: nextKey });
  return res.json({ sessionId, question: getQuestionByKey(nextKey) });
});

app.post('/api/answer', async (req, res) => {
  const { sessionId, text } = req.body;
  const s = await Session.findOne({ sessionId });
  if (!s) return res.status(404).json({ error: 'Session not found' });

  let key = s.currentKey || getNextKey(s.answers);
  if (!key) return res.json({ done: true });

  s.answers[key] = text;

  const clarification = needsClarification(key, text);
  if (clarification) {
    await s.save();
    return res.json({ question: clarification });
  }

  const nextKey = getNextKey(s.answers);
  if (!nextKey) {
    s.completed = true;
    s.currentKey = null;
    await s.save();
    return res.json({ done: true, message: 'All set! Ready to generate your resume.' });
  } else {
    s.currentKey = nextKey;
    await s.save();
    return res.json({ question: getQuestionByKey(nextKey) });
  }
});

app.get('/api/export/:sessionId', async (req, res) => {
  const { sessionId } = req.params;
  const { format = 'pdf' } = req.query;
  const s = await Session.findOne({ sessionId });
  if (!s) return res.status(404).json({ error: 'Session not found' });

  const model = buildResumeModel(s.answers || {});
  const filename = `resume_${sessionId}.${format}`;

  try {
    if (format === 'docx') {
      const buf = await asDocxBuffer(model);
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      return res.send(buf);
    } else {
      const buf = await asPdfBuffer(model);
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      return res.send(buf);
    }
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Failed to generate resume' });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Server listening on http://localhost:${PORT}`));
