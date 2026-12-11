import express from 'express';
import Place from './taskModel';
import asyncHandler from 'express-async-handler';
import User from '../users/userModel';

const router = express.Router(); // eslint-disable-line

// Get a user's places
router.get('/', async (req, res) => {
    const filter = {userId: req.user._id};

    if (req.query.visited === 'true' || req.query.visited ==='false') {
        filter.visited = req.query.visited === 'true';
    }

    const places = await Place.find(filter);
    res.status(200).json(places);
});

// Gets a user's Saved Places list
router.get('/list', async (req, res) => {
    const user = await User.findById(req.user._id).populate('savedPlaces');

    res.status(200).json(user.savedPlaces);
})

// Saves a place to list.
router.post('/list/:placeId', async (req, res) => {
    await User.updateOne(
        { _id: req.user._id},
        { $addToSet: { savedPlaces: req.params.placeId}}
    );

    res.status(201).json({success: true});
})

// Removes from saved places List
router.delete('/list/:placeId', async (req, res) => {
    await User.updateOne(
    { _id: req.user._id },
    { $pull: { savedPlaces: req.params.placeId } }
  );

  res.status(204).json();
})

// Create a place
router.post('/', asyncHandler(async (req, res) => {
    const newPlace = req.body;
    newPlace.userId = req.user._id;
    const place = await Place(newPlace).save();
    res.status(201).json(place);
}));


// Update a place
router.put('/:id', async (req, res) => {
    const updates = { ...req.body };
    delete updates._id;
    delete updates.userId;
    const result = await Place.updateOne({
        _id: req.params.id,
        userId: req.user._id,
    }, updates);
    if (result.matchedCount) {
        res.status(200).json({ code:200, msg: 'Place Updated Successfully' });
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Place' });
    }
});

// Delete a place
router.delete('/:id', async (req, res) => {
    const result = await Place.deleteOne({
        _id: req.params.id,
        userId: req.user._id,
    });
    if (result.deletedCount) {
        res.status(204).json();
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Place' });
    }
});


export default router;
