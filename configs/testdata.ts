export const testData = {

    registration: {
        name: 'Gangadhar',
        email: 'gangadhar321@gmail.com',
        password: 'Change@123',
        day: '21',
        month: 'July',
        year: '1997',
        lastname: 'b',
        companyName: "craft",
        address: 'gandhinagar',
        address2: 'gandhinagar2',
        state: 'KA',
        city: 'Bengaluru',
        zipcode: '560097',
        mobilenumber: '7869754321'

    },
    login:
    {
        invalidEmail: 'ganag212@gmail.com',
        invalidpassword: 'Pass@123'

    },
    product: {
        productId: 1,
        productName: 'Blue Top',
        category: 'Women > Tops',
        price: 'Rs. 500',
        availability: 'In Stock',
        condition: 'New',
        brand: 'Polo'
    }

};


export const getRandomEmail = (): string => {
    const randomNumber = Math.floor(Math.random() * 1000000);
    return `testuser${randomNumber}@gmail.com`;
}