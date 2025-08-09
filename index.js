const express = require('express');
const app = express();
app.use(express.json());



// Dummy Data
const items = [
    {
        id: 1,
        title: "iPhone 16 Pro",
        description: "Apple company phone",
        price: 90000
    },
    {
        id: 2,
        title: "Samsung Pro",
        description: "Samsung company phone",
        price: 75000
    }
];

const discounts = [
    {
        id: 1,
        itemId: 1,
        discountPercentage: 10
    },
    {
        id: 2,
        itemId: 2,
        discountPercentage: 15
    }
];

const categories = [
    { id: 1, name: "Smartphones" },
    { id: 2, name: "Electronics" }
];

// Route: Get all items
app.get('/items', (request, response) => {
    response.json({
        status: 200,
        message: "Items fetched successfully",
        data: items
    });
});

// Route: Get item details by query param ?itemId=1
app.get('/item-details', (request, response) => {
    const itemId = parseInt(request.query.itemId);
    const item = items.find(item => item.id === itemId);

    if (item.length>0) {
        response.json({
            status: 200,
            message: "Item details fetched successfully",
            data: item
        });
    } else {
        response.status(404).json({
            status: 404,
            message: "Item not found"
        });
    }
});

// Route: Get discounts
app.get('/discount', (request, response) => {
    response.json({
        status: 200,
        message: "Discounts fetched successfully",
        data: discounts
    });
});

// Route: Get categories
app.get('/category', (request, response) => {
    response.json({
        status: 200,
        message: "Categories fetched successfully",
        data: categories
    });
});

app.post('/address',(request,response)=>
{
    const name=request.body.name;
    const addr=request.body.address;
    const pincode =request.body.pincode;
    const city=request.body.city;
    const state=request.body.state;
    const country=request.body.country;

   address={
        name:name,
        address:addr,
        pincode:pincode,
        city:city,
        state:state,
        country:country

    }
    response.send("updated address successfully")
})


app.delete('/address',(request,response)=>
{
    address =null
    response.send("deleted address successfully")
})


app.
// Start server
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
