Alert("Welcome to Sunrise Hotel Menu!");

function filterMenu(category){
    let items = document.getElementsByClassName("item");

    for(let i=0;i<items.length;i++){
        if(category == "all"){
            items[i].style.display = "block";
        }
        else if(items[i].classList.contains(category)){
            items[i].style.display = "block";
        }
        else{
            items[i].style.display = "none";
        }
    }
}

function showPrice(button,price){
    alert("Price: " + price);
}

function searchFood(){
    let input = document.getElementById("search").value.toLowerCase();
    let items = document.getElementsByClassName("item");

    for(let i=0;i<items.length;i++){
        let name = items[i].getElementsByTagName("h3")[0].innerText.toLowerCase();

        if(name.includes(input)){
            items[i].style.display="block";
        }else{
            items[i].style.display="none";
        }
    }
}