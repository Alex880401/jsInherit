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

console.log(car);

car.getFullInfo()

