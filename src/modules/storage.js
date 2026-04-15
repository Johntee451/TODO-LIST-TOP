const storageModule = (function () {

    const storageOverallProjectArray = [];

    const getStorage = function (){
        return(localStorage);
    }

    const getStorageOverallProjectArray = function (){
        return(storageOverallProjectArray);
    }

    const setItem = function (storageKey, storageValue){
        localStorage.setItem(storageKey, storageValue);
    }

    const getItem = function (storageKey){
        localStorage.getItem(storageKey);
    }

    const pushItem = function (array, object){
        array.splice(array.length, 0, object);
        //array.push(object);
    }

    return{
        getStorage,
        getStorageOverallProjectArray,
        setItem,
        getItem,
        pushItem,
    }

})();

export{storageModule};

























































