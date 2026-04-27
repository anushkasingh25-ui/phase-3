function calculate() {

    let bill = document.getElementById("bill").value;
    let tipPercent = document.getElementById("tip").value;
    let people = document.getElementById("people").value;

    bill = Number(bill);
    tipPercent = Number(tipPercent);
    people = Number(people);

    let totalTip = (bill * tipPercent) / 100;
    let totalBill = bill + totalTip;
    let perPerson = totalBill / people;

    document.getElementById("totalTip").innerText = totalTip;
    document.getElementById("totalBill").innerText = totalBill;
    document.getElementById("perPerson").innerText = perPerson.toFixed(2);
}