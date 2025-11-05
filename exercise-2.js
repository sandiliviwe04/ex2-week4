function sum(n) {
    if (typeof n !== 'number' || n % 1 !== 0) {
        return "The value passed is not a number!";
    }
    let total = 0;
    for (let i = 0; i <= n; i++) {
        total += i;
    }
    return total;
}

function factorial(n) {
    if (typeof n !== 'number' || n % 1 !==0 || n < 0) {
        return "The value passd is not a valid number!";
    }
    let result = 1;
    for (let i = n; i > 0; i--) {
        result *= i;
    }
    return result;
}

function funkyMath(...args) {
    if (args.length === 2) {
        return args[1] - args[0];
    } else if (args.length === 3) {
        return args[0] + [1] + args[2];
    } else if (args.length === 4) {
        return (args[0] + args[1]) / (args[2] + args[3]);
    } else {
        return "Invalid number of arguments!";
    }
}

let numbers = [1, 2, 33, 45, 6, 44];
let oddNumbers = [];

for (let i = numbers.length - 1; i >= 0; i--) {
    if (numbers[i] % 2 !== 0) {
        oddNumbers.push(numbers.splice(i, 1)[0]);
    }
}

oddNumbers.sort((a, b) => a -b);

let me = {
    firstName: 'Liviwe',
    lastName: 'Sandi',
    age: '21',
    favouriteColour: 'White',
    dreamCar: 'BMW G80 M3 Competition Sedan with M xDrive'
};

me.favouriteFood = 'Sweet-Chilli, Chicken Wrap';

delete me.age;