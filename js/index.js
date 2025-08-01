var productName = document.getElementById("productName");
var productPrice = document.getElementById("productPrice");
var productCat = document.getElementById("productCat");
var productDesc = document.getElementById("productDesc");
var productImg = document.getElementById("productImg");
var row = document.getElementById("row");
var productList;
var addButton = document.getElementById("addButton");
var updateButton = document.getElementById("updateButton");

if (localStorage.getItem("productList")) {
    productList = JSON.parse(localStorage.getItem("productList"))
    displayProduct(productList)

}
else { productList = [] }

function addProduct() {
    var product = {
        name: productName.value,
        price: productPrice.value,
        cat: productCat.value,
        desc: productDesc.value,
        image: productImg.files[0].name
    }
    productList.push(product)
    displayProduct(productList);
    saveToLocalStorage()
    clearInput()

}


function displayProduct(pList) {
    console.log(pList);

    var cartoona = "";
    for (var i = 0; i < pList.length; i++) {
        cartoona += `<div class="col-md-3">
        <img src="images/${pList[i].image}" class="w-100" alt="">

      <p>product Name: ${pList[i].name}</p>
      <p>product Price: ${pList[i].price}</p>
      <p>product Category: ${pList[i].cat}</p>
      <p>product Description: ${pList[i].desc}</p> 
      <button onclick="setFormToUpdate(${i})" class="btn btn-outline-success w-100 my-1 ">Update</button>
  <button onclick="deleteProduct(${i})" class="btn btn-outline-danger w-100 my-1 ">Delete</button> 
     
      </div >`}
    row.innerHTML = cartoona;
};

function clearInput() {
    productName.value = null
    productPrice.value = null
    productCat.value = null
    productDesc.value = null

};


function deleteProduct(index) {
    productList.splice(index, 1)
    displayProduct(productList)
    saveToLocalStorage()
};
function saveToLocalStorage() {
    localStorage.setItem("productList", JSON.stringify(productList))
};

function setFormToUpdate(index){
    globalIndex = index
    productName.value = productList[index].name
    productPrice.value = productList[index].price
    productCat.value = productList[index].cat
    productDesc.value = productList[index].desc

    updateButton.classList.remove("d-none")
    addButton.classList.add("d-none")

} 

function updateProduct() {
    productList[globalIndex].name =productName.value
    productList[globalIndex].price =productPrice.value
    productList[globalIndex].cat =productCat.value
    productList[globalIndex].desc =productDesc.value
    displayProduct(productList);
    saveToLocalStorage()

    
    updateButton.classList.add("d-none")
    addButton.classList.remove("d-none")
}