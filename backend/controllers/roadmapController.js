import asyncHandler from 'express-async-handler';
import Roadmap from '../models/Roadmap.js';
export const getRoadmap = asyncHandler(async (req, res) => {
  const roadmap = await Roadmap.findOne().sort({ createdAt: -1 });

  if (roadmap) {
    res.json(roadmap);
  } else {
    res.status(404);
    throw new Error('Roadmap not found');
  }
});

export const createRoadmap = asyncHandler(async (req, res) => {
  const { link } = req.body;

  if (!link) {
    res.status(400);
    throw new Error('Roadmap link is required');
  }

  const roadmap = new Roadmap({ link });
  const createdRoadmap = await roadmap.save();
  res.status(201).json(createdRoadmap);
});

export const updateRoadmap = asyncHandler(async (req, res) => {
  const { link } = req.body;

  const roadmap = await Roadmap.findById(req.params.id);

  if (roadmap) {
    roadmap.link = link || roadmap.link;
    const updatedRoadmap = await roadmap.save();
    res.json(updatedRoadmap);
  } else {
    res.status(404);
    throw new Error('Roadmap not found');
  }
});
export const deleteRoadmap = asyncHandler(async (req, res) => {
  const roadmap = await Roadmap.findById(req.params.id);

  if (roadmap) {
    await roadmap.remove();
    res.json({ message: 'Roadmap removed' });
  } else {
    res.status(404);
    throw new Error('Roadmap not found');   
  }
});
