class Account{

    #balance = 0; // Truly private field, cannot be accessed outside the class

    constructor(owner, initialBalance = 0) {
        this.owner = owner;
        this.#balance = initialBalance;
    }

    deposit(amount) {
        if (amount <= 0) {
            throw new Error("Deposit amount must be positive");
        }
        this.#balance += amount;
    }
    getBalance() {
        return this.#balance;
    }   
}

class BusinessAccount extends Account {
    constructor(owner, initialBalance = 0, businessName) {
        super(owner, initialBalance);
        this.companyName =businessName;
    }
}

const acc= new BusinessAccount("Yasin", 1000, "Automation Lab");
console.log("Owner:", acc.owner);
console.log("Company Name:", acc.companyName);
acc.deposit(500);
console.log(`${acc.companyName} balance: €${acc.getBalance()}`);
