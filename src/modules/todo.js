const todoModule = (function () {

    const createTodo = function (title, description, priority, dueDate){
        const id = crypto.randomUUID();
        return {title, description, priority, dueDate, id};
    }

    const getTodoTitles = function (array) {
        let arr = [];
        for (let i = 0; i < array.length; i++) {
            arr.push(array[i].title);
        }
        return arr;
    };

    const getTodoIds = function (array) {
        let arr = [];
        for (let i = 0; i < array.length; i++) {
            arr.push(array[i].id);
        }
        return arr;
    };

    return {
        createTodo,
        getTodoTitles,
        getTodoIds
    };
    
})();

export{todoModule};