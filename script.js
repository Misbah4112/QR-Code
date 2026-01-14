let myid = localStorage.getItem("myid");
if (!myid) {
    myid = "users-"+Math.floor(Math.random()*10000);
    localStorage.setItem("myid", myid);

}

new QRCode(document.getElementById("qrcode"), myid);

let friends = JSON.parse(localStorage.getItem("friends") || "[]");

function saveFriends(){
    localStorage.setItem("friends", JSON.stringify(friends));

}

function renderFriends(){
    document.getElementById("friends").innerHTML = friends
    .map(f => `<p>Friend ID: ${f}</p>`)
    .join("");
}

renderFriends();

const scanner = new Html5Qrcode("reader");
scanner.start(
    { facingMode: "environment" },
    {
        fps:10,
        qrbox:250
    },

    qrCodeMessage => {
        if(!friends.includes(qrCodeMessage) && qrCodeMessage !== myid){

            friends.push(qrCodeMessage);
            saveFriends();
            renderFriends();
            alert("Friend Added: " + qrCodeMessage);

        } else {
            alert("Friend already added or invalid QR code.");
        }
    },
    errorMessage => {
        console.log("Scan Error: ", errorMessage);
    }
);