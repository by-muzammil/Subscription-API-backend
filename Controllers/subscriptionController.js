import Subscription from "../Models/subscriptionModel.js";
import {workflowClient} from '../config/upstash.js'
import { SERVER_URL } from '../config/env.js';
export const createSubscription = async (req, res, next) => {
    try {
        const subscription = await Subscription.create({
            ...req.body,
            User: req.user._id
        })
        
        const workflow = await workflowClient.trigger({
            url: `${SERVER_URL}/api/v1/workflows/subscription/reminder`,
            body: {
                subscriptionId: subscription.id
            },
            headers: {
                'content-type': 'application/json',
            }, 
            retries: 0
        })

        res.status(200).json({
            success : true, 
            data: subscription,
            workflowId: workflow.workflowRunId 
        })
    } catch (error) {
        next(error)
    }
}

export const getUserSubscription = async (req, res, next ) => {
    try {
        // check if the user is the same as in the token 
        if(req.user.id !== req.params.id) {
            const error = new Error('You are not the owner of this account')
            error.statusCode = 401
            throw error 
        }

        const subscription = await Subscription.find({User: req.params.id})
        res.status(200).json({success: true, data: subscription})
    } catch (error) {
        next(error)
    }
}

export const getAllSubscriptions = async (req, res, next) => {
    try {
        const subscriptions = await Subscription.find();

        res.status(200).json({
            success: true,
            message: 'All subscriptions fetched successfully',
            data: subscriptions
        });

    } catch (error) {
        next(error);
    }
};

export const getSubscription = async (req, res, next) => {
    try {
        const subscription = await Subscription.findById(req.params.id);

        if (!subscription) {
            const error = new Error('Subscription not found');
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            success: true,
            message: 'Subscription fetched successfully',
            data: subscription
        });

    } catch (error) {
        next(error);
    }
};

export const updateSubscription = async (req, res, next) => {
    try {
        const subscription = await Subscription.findOne({
            _id: req.params.id,
            User: req.user._id
        });

        if (!subscription) {
            const error = new Error('Subscription not found');
            error.statusCode = 404;
            throw error;
        }

        const allowedFields = [
            'name',
            'price',
            'currency',
            'frequency',
            'category',
            'payment',
            'startDate'
        ];

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                subscription[field] = req.body[field];
            }
        });

        await subscription.save();

        res.status(200).json({
            success: true,
            message: 'Subscription updated successfully',
            data: subscription
        });

    } catch (error) {
        next(error);
    }
};

export const deleteSubscription = async (req, res, next) => {
    try {
        const subscription = await Subscription.findOneAndDelete({
            _id: req.params.id,
            User: req.user._id
        });

        if (!subscription) {
            const error = new Error('Subscription not found');
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            success: true,
            message: 'Subscription deleted successfully'
        });

    } catch (error) {
        next(error);
    }
};

export const cancelSubscription = async (req, res, next) => {
    try {
        const subscription = await Subscription.findOne({
            _id: req.params.id,
            User: req.user._id
        });

        if (!subscription) {
            const error = new Error('Subscription not found');
            error.statusCode = 404;
            throw error;
        }

        subscription.status = 'cancelled';

        await subscription.save();

        res.status(200).json({
            success: true,
            message: 'Subscription cancelled successfully',
            data: subscription
        });

    } catch (error) {
        next(error);
    }
};

export const getUpcomingRenewals = async (req, res, next) => {
    try {
        const today = new Date();

        const nextWeek = new Date();
        nextWeek.setDate(today.getDate() + 7);

        const subscriptions = await Subscription.find({
            User: req.user.id,
            status: 'active',
            renewalDate: {
                $gte: today,
                $lte: nextWeek
            }
        });

        res.status(200).json({
            success: true,
            message: 'Upcoming renewals fetched successfully',
            data: subscriptions
        });

    } catch (error) {
        next(error);
    }
};

