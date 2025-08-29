
// heart button fill red and count features 
const heartBtns = document.getElementsByClassName("card-heart");
const countHeartBtn = document.getElementById("count-heart");
let count = parseInt(countHeartBtn.innerText);

for (let btn of heartBtns) {
    btn.addEventListener("click", function () {
        if (btn.getAttribute("fill") === "none") {
            btn.setAttribute("fill", "red");
            count++;
        } else {
            btn.setAttribute("fill", "none");
            count--;
        }
        countHeartBtn.innerText = count;
    });
}




// calling features 
let countCoin = parseInt(document.getElementById("count-coin").innerText);
const countCoinBtn = document.getElementById("count-coin");
const callBtns = document.getElementsByClassName("call-btn");


for (let btn of callBtns) {
    btn.addEventListener("click", function () {
        const serviceName = btn.parentNode.parentNode.querySelector(".service-name").innerText;
        const serviceNumber = btn.parentNode.parentNode.querySelector(".service-number").innerText;

        alert(serviceName + "   " + serviceNumber)

        countCoin = countCoin - 20
        countCoinBtn.innerText = countCoin

        if (countCoin < 20) {
            alert("Not enough coin")
        }




        let now = new Date();
        let time = now.toLocaleTimeString();

        const callHistory = document.getElementById("call-history");
        const newHistory = document.createElement("div");
        newHistory.innerHTML = ` 
         <div class="flex  bg-gray-300 rounded-lg gap-3 p-2 mb-3">
                        <div class="mr-5">
                            <h1 class="font-semibold text-[14px]">${serviceName}</h1>
                            <p>${serviceNumber}</p>
                        </div>
                        <p>${time}</p>
                    </div>
        `
       callHistory.append(newHistory);

        

       const clearBtn = document.getElementById("clear-btn").addEventListener("click",function(){
          callHistory.remove(newHistory);
       })


    })
}





// copy button features and count 
const copyBtns = document.getElementsByClassName("copy-btn");
const countCopyBtn = document.getElementById("count-copy")
let copyCount = parseInt(countCopyBtn.innerText)


for (let btn of copyBtns){
btn.addEventListener("click", function(){

const textToCopy = btn.parentNode.parentNode.querySelector(".service-number").innerText;


navigator.clipboard.writeText(textToCopy).then(() => {
    alert("Copied successfully!");
    
    copyCount++;
    countCopyBtn.innerText = copyCount;

});

})
}