import { Router } from "express";

import authorize from "../Middlewares/authMiddleware.js";

import {
    cancelSubscription,
    createSubscription,
    deleteSubscription,
    getAllSubscriptions,
    getSubscription,
    getUpcomingRenewals,
    getUserSubscription,
    updateSubscription
} from "../Controllers/subscriptionController.js";

const subcriptionRouter = Router();

// Get all subscriptions
subcriptionRouter.get('/', authorize, getAllSubscriptions);

// Create subscription
subcriptionRouter.post('/', authorize, createSubscription);

// Specific route BEFORE /:id
subcriptionRouter.get('/upcoming-renewals', authorize, getUpcomingRenewals);

// Get subscriptions belonging to a user
subcriptionRouter.get('/user/:id', authorize, getUserSubscription);

// Cancel subscription
subcriptionRouter.put('/:id/cancel', authorize, cancelSubscription);

// Update subscription
subcriptionRouter.put('/:id', authorize, updateSubscription);

// Delete subscription
subcriptionRouter.delete('/:id', authorize, deleteSubscription);

// Get one subscription
subcriptionRouter.get('/:id', authorize, getSubscription);

export default subcriptionRouter;