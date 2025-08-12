class Flower {
    constructor({ type, color, amount, inStores }) {
        this.type = type;
        this.color = color;
        this.amount = amount;
        this.inStores = inStores;
    }
    changeAmount(newAmount) {
        if (typeof newAmount === "number" && !isNaN(newAmount)) {
            this.amount = newAmount;
            return this;
        } else {
            console.error("Invalid amount: must be a number");
        }
    }
    changeColor(color) {
        if (typeof color === "string") {
            this.color = color;
            return this;
        } else {
            console.error("Invalid color: must be a string");
        }
    }

    toggleInStore() {
        this.inStores = !this.inStores;
        return this;
    }

    toString() {
        let inStores = this.inStores ? "Yes" : "No";
        return `Flower: (type: ${this.type}, Color: ${this.color}, Amount: ${this.amount}, inStore: ${inStores})`;
    }
}

const rose = new Flower({ type: "Rose", color: "Red", amount: 5, inStores: true });

console.log(rose.toString());

rose.changeAmount(3)
    .changeColor("Yellow")
    .toggleInStore();

console.log(rose.toString());