
import dayjs from 'dayjs';
import Subscription from '../Models/subscriptionModel.js';
import { createRequire } from 'module';
import { sendReminderEmail } from '../utils/send-emails.js';

const require = createRequire(import.meta.url);
const { serve } = require('@upstash/workflow/express');

const Reminders = [7, 5, 2, 1];

export const sendReminders = serve(async (context) => {
    const { subscriptionId } = context.requestPayload;

    const subscription = await fetchSubscription(context, subscriptionId);

    if (!subscription || subscription.status !== 'active') {
        return;
    }

    const renewalDate = dayjs(subscription.renewalDate);

    if (renewalDate.isBefore(dayjs())) {
        return;
    }

    for (const daysBefore of Reminders) {
        const reminderDate = renewalDate.subtract(daysBefore, 'day');

        if (reminderDate.isAfter(dayjs())) {
            await sleepUntilReminder(
                context,
                `Reminder ${daysBefore} days before`,
                reminderDate
            );
        }

        if (dayjs().isSame(reminderDate, 'day')) {
            await triggerReminder(
                context,
                `${daysBefore} days before reminder`,
                subscription
            );
        }
    }
});

const fetchSubscription = async (context, subscriptionId) => {
    return await context.run('get subscription', async () => {
        const subscription = await Subscription
            .findById(subscriptionId)
            .populate('User', 'name email')
            .lean()
            .exec();

        if (!subscription) {
            return null;
        }

        return {
            _id: subscription._id.toString(),
            name: subscription.name,
            status: subscription.status,
            renewalDate: subscription.renewalDate,
            price: subscription.price,
            currency: subscription.currency,
            frequency: subscription.frequency,
            payment: subscription.payment,
            User: subscription.User
                ? {
                    name: subscription.User.name,
                    email: subscription.User.email
                }
                : null
        };
    });
};

const sleepUntilReminder = async (context, label, date) => {
    console.log(`Scheduling ${label} at ${date.toDate().toISOString()}`);

    await context.sleepUntil(label, date.toDate());
};

const triggerReminder = async (context, label, subscription) => {
    return await context.run(label, async () => {
        console.log(`Sending ${label} for ${subscription.name}`);

        await sendReminderEmail({
            to: subscription.User.email,
            type: label,
            subscription
        });
    });
};
