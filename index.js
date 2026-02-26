let number = Number(prompt("Nhập số cần kiểm tra"));
isPrime(number);
function isPrime(number) {
    let isPrime = true;
    if (number < 2) {
        isPrime = false;
    }
    for (let i=2; i<number; i++){
        if (number % i === 0){
            isPrime = false;
        }
    }
    if (isPrime){
        alert(number + " Là số nguyên tố");
    } else {
        alert(number + " Không phải số nguyên tố");
    }
}