function fizzBuzz(numbers) {
    let answer = [];

    for (let i = 0; i < numbers.length; i++) {

        let num = numbers[i];

        if (num % 3 === 0 && num % 5 === 0) {
            answer.push("FizzBuzz");
        }
        else if (num % 3 === 0) {
            answer.push("Fizz");
        }
        else if (num % 5 === 0) {
            answer.push("Buzz");
        }
        else {
            answer.push(num);
        }
    }

    return answer;
}


console.log(fizzBuzz(15));
console.log(fizzBuzz([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]));
