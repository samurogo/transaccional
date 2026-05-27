class TransactionModel {
    constructor(id, description, amount, type) {
        this.id = id;                  // String
        this.description = description; // String
        this.amount = amount;          // Number (float)
        this.type = type;              // String ('Ingreso' o 'Egreso')
    }
}

module.exports = TransactionModel;