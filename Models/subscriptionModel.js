import mongoose from 'mongoose';

const subscriptionsSchema =  new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide subscription name'],
        trim: true,
        minLength: 3,
        MaxLength: 100
    },

    price: {
        type: Number,
        required: [true, 'Please enter subscription price'],
        min: [0, 'Price must be greater than 0']
    },
    
    currency: {
        type: String,
        enum: ['USD', 'EUR', 'PKR'],
        default: 'USD'
    },

    frequency : {
        type: String,
        enum: ['daily', 'monthly', 'yearly']
    },

    category: {
        type: String,
        enum: ['Sports','entertainment','news','technology', 'lifestyle','others'],
        required: true
    },

    payment: {
        type: String,
        required: true,
        trim: true
    },

    status: {
        type: String,
        enum: ['active','cancelled','expired'],
        default: 'active'
    },

    startDate: {
        type: Date,
        required: true,
        validate: {
            validator: (value) => value <= new Date(),
            message: "Start date must be in the past",
        }
    },
    
    renewalDate: {
        type: Date,
        validate: {
            validator: function (value) {return value > this.startDate},
            message: "Renewal date must be after the start date",
        }
    },

    User: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
        index: true
    }

}, {timestamps: true})

subscriptionsSchema.pre('save', async function() {

    if (!this.renewalDate) {
        const renewalPeriod = {
            daily: 1,
            weekly: 7,
            monthly: 30,
            yearly: 365
        }

        this.renewalDate = new Date(this.startDate);

        this.renewalDate.setDate(
            this.renewalDate.getDate() + renewalPeriod[this.frequency]
        )
    }

    if (this.renewalDate < new Date()) {
        this.status = 'expired'
    }

})

const Subscription = mongoose.model('Subscription', subscriptionsSchema);
export default Subscription;