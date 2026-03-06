let n = parseInt(prompt("Nhập số phần tử n (<=50):"));

if (n > 50 || n <= 0) {
    alert("Số phần tử không hợp lệ!");
} else {

    let a = [];
    let b = [];


    for (let i = 0; i < n; i++) {
        a[i] = parseInt(prompt("Nhập phần tử thứ " + i));
    }


    function isPrime(num) {
        if (num < 2) return false;

        for (let i = 2; i <= Math.sqrt(num); i++) {
            if (num % i === 0) {
                return false;
            }
        }
        return true;
    }


    for (let i = 0; i < a.length; i++) {
        if (isPrime(a[i])) {
            b.push(a[i]);
        }
    }

    // hiển thị kết quả
    document.write("Mảng a: " + a + "<br>");
    document.write("Mảng số nguyên tố b: " + b);
}