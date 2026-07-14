 document.getElementById('calculateBtn').addEventListener('click', calculateLoan) ;
    function calculateLoan(){ 

 const loanAmount = document.getElementById('loanamount').value;
 const interestRate = document.getElementById('intrestrate').value;
 const loanTerm = document.getElementById('loanterm').value;


 if(isNaN(loanAmount) || isNaN(interestRate) || isNaN(loanTerm)){
    alert("Please enter valid numbers for all the Fields");
 }

 const monthlyInterest = interestRate /100/ 12;
 const totalPayment = loanTerm;
 const monthlyPayment = (loanAmount * monthlyInterest)/(1-Math.pow(1 + monthlyInterest, -totalPayment));
 const totalInterest = (monthlyPayment * totalPayment) - loanAmount;

 displayResult(monthlyPayment,totalInterest);
 }

 function displayResult(monthlyPayment, totalIntrest){
   
    const resultDiv = document.getElementById("result");

    resultDiv.innerHTML = `
     <p><strong>Monthly Payment: ${monthlyPayment.toFixed(2)}</strong></p>
     <p><strong>Total Interest: ${totalIntrest.toFixed(2)}</strong></p>  
     `;
}
