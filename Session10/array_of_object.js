// Tạo mảng chứa danh sách các sản phẩm (từng sản phẩm là 1 đối tượng)
const products = [
    {
        id: 1,
        productName: "cam",
        price: 12000,
    },
    {
        id: 2,
        productName: "xoài",
        price: 15000,
    },
    {
        id: 3,
        productName: "quýt",
        price: 20000,
    },
]

const formatCurrency = (price) => {
    return price.toLocaleString("it_IT", {style: "currency", currency: "VND"})
}

// 1. Thao tác duyệt danh sách sản phẩm 
products.forEach((product) => {
    console.log("product:",product);
    //  Id: 1 - ProductName: Cam - Price: 12000
    console.log(
        `Id: ${product.id} - ProductName: ${product.productName} - Price: ${product.price}`
    );
    
})

//2. Thao tác thêm phần tử vào mảng đối tượng product
const newProduct = {
    id: 4,
    productName: "Mít",
    price: 50000,
}
products.push(newProduct)

console.log("Mảng sau khi thêm: ",products);

// 3. Thao tác cập nhật thông tin sản phẩm
products[0].productName = "Dưa hấu"
products[0].price = 60000
console.log("Danh sách sản phẩm sau khi cập nhật: ",products);

// 4. Thao tác xóa sản phẩm khỏi mảng
products.splice(2,1)

console.log("Danh sách sản phẩm sau khi xóa: ",products);

// 5. Thao tác sắp xếp các sản phẩm theo giá
//tăng dần
const productSort = products.sort((a,b) => a.price - b.price)
console.log("Danh sách sản phầm sau khi sắp xếp", productSort);
// 6. Thao tác tìm kiếm theo tên 
const productFiltereds = productSort.filter((product) => {
    return product.productName.toLowerCase().includes(keyword.toLowerCase())
})

console.log("productFiltereds: ",productFiltereds);

