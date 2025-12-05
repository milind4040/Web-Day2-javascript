function calculate() {
    //alert(111);                //msg box
    //confirm('delete?');        //confirmation box
    //prompt('Enter Number');    //prompt box

    let Amount = document.getElementById('x1').value;

    let ROI = document.getElementById('x2').value;

    let duration = document.getElementById('x3').value;

    console.log(Amount, ROI, duration);

    console.log(isNaN(Amount));

    if (Amount == "" || isNaN(Amount) || Amount <= 0) {
        document.querySelector('p').
            innerHTML = 'Invalid Amount';
        document.querySelector('p').style.color = 'red';
    }

    else if (ROI == "" || isNaN(ROI) || ROI <= 0) {
        document.querySelector('p').
            innerHTML = 'Invalid ROI';
        document.querySelector('p').style.color = 'red';
    }

    else if (duration == "" || isNaN(duration) || duration <= 0) {
        document.querySelector('p').
            innerHTML = 'Invalid Duration';
        document.querySelector('p').style.color = 'red';
    }

    else {
        console.log(typeof Amount);
        //typecasting type conversion
        Amount = parseFloat(Amount);
        ROI = Number(ROI);
        duration = duration * 12;

        let p = Amount;
        let R = ROI / 12 / 100;
        let N = duration;

        let emi = p * R * (1 + R) ** N / ((1 + R) ** N - 1)
        console.log(emi, Math.round(emi));

        console.log(document.getElementsByTagName('span'));

        document.getElementsByTagName('span')[0].
            innerHTML = `EMI : ${emi.toFixed(2)}`;

        document.getElementsByTagName('span')[1].
            innerHTML = `Total paid : ${emi * N.toFixed(2)}`;

        document.getElementsByTagName('span')[2].
            innerHTML = `Interset Paid : ${emi * N - p.toFixed(2)}`;

        document.getElementsByTagName('span')[3].
            innerHTML = `Loan Amount : ${p.toFixed(2)}`;

    }
}
