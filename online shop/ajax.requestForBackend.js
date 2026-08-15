// We are using ajax api calls for getting and displaying data in cart page
// We are doing in this way instead of handling in backend so that
// we don't have to reload the site to change the data on the page
// instead we change it from static js file through ajax call, check public/scripts folder

// one is used in cart.ejs
// one is used in product.ejs

// frontend js file -> ajax request to controller with header and body -> request to model -> request to db -> send data back to model
// -> send data back to controller -> send data back to js file(using response.json)
