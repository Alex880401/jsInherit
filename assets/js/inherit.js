class Vehicle {
    constructor(length, width, height, brand, model, manufactureDate) {
        this._dimensions = {
            vehicleLength: length,
            vehicleWidth: width,
            vehicleHeight: height
        };
        this._brand = brand;
        this._model = model;
        this._manufactureDate = new Date(manufactureDate);
    };

    get getAge() {
        return new Date().getFullYear() - this._manufactureDate.getFullYear()
    };

    getFullInfo() {
        console.log(`brand: ${this._brand}, model ${this._model}, age in years: ${this.getAge}`);
    };
};

const car = new Vehicle(5, 3, 2,'111', '222', '04.01.1988');

class PassengerTransport extends Vehicle {
    constructor(length, width, height, brand, model, manufactureDate, passengerLimit, passengerCount) {
        super(length, width, height, brand, model, manufactureDate);
        this._passengerLimit = passengerLimit;
        this._passengerCount = passengerCount;
    };

    addPassenger() {
        if(this._passengerCount < this._passengerLimit) {
            this._passengerCount ++;
            return true;
        } else {
            return false;
        };
    };

    getFullInfo() {
        console.log(`brand: ${this._brand}, model ${this._model}, age in years: ${this.getAge}, maximum amount of passengers: ${this._passengerLimit}`);
    };
};

const bus = new PassengerTransport (10, 3, 3,'777', '555', '04.01.2000', 40, 39);

// bus.addPassenger();

// console.log(bus.addPassenger());

// bus.getFullInfo();
