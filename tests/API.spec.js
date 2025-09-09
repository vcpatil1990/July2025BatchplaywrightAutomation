const { test, expect } = require('@playwright/test')
var userid;
test.only('Get Data [Get]', async ({ request }) => {

    const Response = await request.get("https://api.restful-api.dev/objects/2")
    console.log(await Response.json());
    expect(Response.status()).toBe(200);
})
test('Create Data[Post]', async ({ request }) => {
    const response = await request.post("https://api.restful-api.dev/objects",
        {
            data: {
                "name": "Apple Book Pro 18",
                "data": {
                    "year": 2020,
                    "price": 1004.45,
                    "CPU model": "Intel Core i9",
                    "Hard disk size": "1 TB"
                }
            }, headers: {
                "Accept": "Application/json"
            }
        })
    console.log(await response.json())
    expect(response.status()).toBe(200)
    var res = await response.json();
    userid = res.id;
})

test('update data[put]', async ({ request }) => {

   const response =await request.put("https://api.restful-api.dev/objects/" + 
    'ff8081819782e69e019929f248547f64',
        {
            data: {
                "name": "samsung 150",
                "data": {
                    "year": 2050,
                    "price": 5000.50,
                    "CPU model": "Intel Core B12",
                    "Hard disk size": "5 TB",
                    "color": "red"
                }
            }, headers: {
                "Accept": "application/json"
            }
        })
    console.log(await response.json())
    expect(response.status()).toBe(200);
})

test("delete data",async({request})=>{
const response= await request.delete("https://api.restful-api.dev/objects/"+
    "ff8081819782e69e019929f248547f64")
expect(response.status()).toBe(200);

})
