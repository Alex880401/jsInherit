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
        console.log(`brand: ${this._brand}, model: ${this._model}, age in years: ${this.getAge}`);
    };
};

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
        console.log(`brand: ${this._brand}, model: ${this._model}, age in years: ${this.getAge}, maximum amount of passengers: ${this._passengerLimit}`);
    };
};

class FreightTransport extends Vehicle{
    constructor(length, width, height, brand, model, manufactureDate, capacity) {
        super(length, width, height, brand, model, manufactureDate);
        this._capacity = capacity;
    };

    checkLoadingPossibility(weight) {
        if(weight <= this._capacity) {
            return true;
        } else {
            return false;
        };
    };

    getFullInfo() {
        console.log(`brand: ${this._brand}, model: ${this._model}, age in years: ${this.getAge}, maximum load capacity: ${this._capacity}`);
    };
};

const car = new Vehicle(4.2, 1.8, 1.6,'KIA', 'Soul', '10.13.2010');

const bus = new PassengerTransport(7.4, 2, 3,'Mercedes', 'Sprinter', '05.18.2006', 26, 25);

const truck = new FreightTransport(6.7, 2.5, 2.5,'ZiL', '131', '04.01.1980', 5);

console.log(car.getAge);
console.log(bus.getAge);
console.log(truck.getAge);

car.getFullInfo();
bus.getFullInfo();
truck.getFullInfo();

bus.addPassenger();
//console.log(bus.addPassenger());

console.log(truck.checkLoadingPossibility(6));