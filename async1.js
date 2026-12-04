const data = {
    id: 1,
    name: "Mark",
    role: "Developer"
};
const myPromise = new Promise((resolve, reject) => {
    const success = true;

    if (success){
        setTimeout(() => {
            resolve("Data loaded!");
        }, 2000);
    }else{
        reject("Something went wrong");
    }
});
myPromise
    .then(result => console.log(result))
    .catch(error => console.log(error));
