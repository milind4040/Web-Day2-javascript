document.querySelector('button').onclick = function () {
    let unit1 = document.getElementById('x1').value
    let Amount = document.getElementById('x2').value

    let unit2 = document.getElementById('x3').value

    let Amount2 = document.getElementById('x4').value

    console.log(unit1, unit2, Amount1, Amount2);

    if (unit1 == "" || unit2 == "" || Amount1 == "" ||
        Amount2 == "" || isNaN(unit1) || isNaN(unit2) ||
        isNaN(Amount1) || isNaN(unit2)) {
        document.querySelector('p').innerHTML = 'Invalid data';
    }

    else {

        unit1 = parseInt(unit1);
        unit2 = parseInt(unit2);
        Amount1 = parseFloat(Amount1);
        Amount2 = parseFloat(Amount2);


        let total = (unit1 * Amount1) +
            (unit2 * Amount2);
        let totalStocks = unit1 + unit2;
        let avgValue = total / totalStocks;

        document.querySelector('p').innerHTML = `
        TOTAL PURCHASE VALUE: &#8377; ${total}<br/>
        TOTAL UNIT VALUE : ${totalStocks} <br/>
        AVERAGE VALUE : ${avgValue} <br/>
        `;
    }



}