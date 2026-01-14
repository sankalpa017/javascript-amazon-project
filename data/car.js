class Car {
  #brand;
  #model;
  speed = 0;
  isTrunkOpen = false;

  constructor(carDetails) {
    this.#brand = carDetails.brand;
    this.#model = carDetails.model; 
  }

  displayInfo() {
    console.log(`${this.#brand} ${this.#model} ${this.speed}km/h ${this.isTrunkOpen ? 'Trunk is open' : 'Trunk is closed'}`)
  }

  go() {
    if(!this.isTrunkOpen) {
      if(this.speed + 5 <= 200) {
        this.speed += 5;
      }
    }
  }

  brake() {
    if (this.speed - 5 >= 0) {
      this.speed -= 5;
    }
  }

  openTrunk() {
    if (this.speed === 0) {
      this.isTrunkOpen = true;
    }
  }

  closeTrunk() {
    this.isTrunkOpen = false;
  }
}

class RaceCar extends Car {
  #brand;
  #model;
  acceleration;

  constructor(carDetails) {
    super(carDetails);
    this.#brand = carDetails.brand;
    this.#model = carDetails.model;
    this.acceleration = carDetails.acceleration;
  }

  go() {
    if (this.speed + this.acceleration <= 300) {
      this.speed += this.acceleration;
    }
  }

  openTrunk() {
    console.log('Race car donot have a trunk')
  }

  closeTrunk() {
    console.log('Race car donot have a trunk')
  }

  displayInfo() {
    console.log(`${this.#brand} ${this.#model} ${this.speed}km/h`)
  }

}

const toyotaCar = new Car({
  brand: 'Toyota',
  model: 'Corolla'
})

const teslaCar = new Car({
  brand: 'Tesla',
  model: 'Model 3'
})

const mclarenCar = new RaceCar({
  brand: 'McLaren',
  model: 'F1',
  acceleration: 20
})

toyotaCar.go();
toyotaCar.go();
toyotaCar.go();
toyotaCar.brake();
teslaCar.go();
teslaCar.openTrunk();
teslaCar.brake();
teslaCar.openTrunk();
teslaCar.go();
teslaCar.closeTrunk();
teslaCar.go();
toyotaCar.displayInfo();
teslaCar.displayInfo();

mclarenCar.displayInfo();
mclarenCar.go();
mclarenCar.go();
mclarenCar.displayInfo();
mclarenCar.brake();
mclarenCar.displayInfo();