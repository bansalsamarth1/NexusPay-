const mongoose = require('mongoose');

/**
 * Ledger Schema
 * 
 * Represents an immutable entry in the accounting ledger.
 * In a double-entry accounting system, every transaction creates at least two ledger entries:
 * a DEBIT for the source account and a CREDIT for the destination account.
 */
const ledgerSchema = new mongoose.Schema({
    // Reference to the account this ledger entry is associated with
    account: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "account",
        required: [true, "Ledger must be associated with an account"],
        index: true,
        immutable: true // Account reference cannot be changed after creation
    },

    // The monetary value of the ledger entry
    amount: {
        type: Number,
        required: [true, "Amount is required for creating a ledger entry"],
        immutable: true // The amount is fixed once the entry is created
    },

    // Reference to the parent transaction that triggered this ledger entry
    transaction: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "transaction",
        required: [true, "Ledger must be associated with a transaction"],
        index: true,
        immutable: true // The parent transaction reference is permanent
    },

    // Specifies the nature of the entry (CREDIT adds to balance, DEBIT subtracts)
    type: {
        type: String,
        enum: {
            values: ["CREDIT", "DEBIT"],
            message: "Type can be either CREDIT or DEBIT",
        },
        required: [true, "Ledger type is required"],
        immutable: true // The type of entry cannot be altered
    }
}, {
    timestamps: true // Added timestamps to track when the ledger entry was created
});

/**
 * Ledger Immutability Middleware
 * 
 * Financial ledgers must be strictly append-only. 
 * This function throws an error to prevent any updates or deletions 
 * of existing ledger entries, maintaining a tamper-proof audit trail.
 */
function preventLedgerModification() {
    throw new Error("Ledger entries are immutable and cannot be modified or deleted");
}

// Attach the immutability middleware to all update and delete Mongoose operations
ledgerSchema.pre('findOneAndUpdate', preventLedgerModification);
ledgerSchema.pre('updateOne', preventLedgerModification);
ledgerSchema.pre('deleteOne', preventLedgerModification);
ledgerSchema.pre('remove', preventLedgerModification);
ledgerSchema.pre('deleteMany', preventLedgerModification);
ledgerSchema.pre('updateMany', preventLedgerModification);
ledgerSchema.pre('findOneAndReplace', preventLedgerModification);
ledgerSchema.pre('findOneAndDelete', preventLedgerModification);

const ledgerModel = mongoose.model('ledger', ledgerSchema);

module.exports = ledgerModel;
