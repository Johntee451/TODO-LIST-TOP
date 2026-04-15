const projectModule = (function () {

    const createProject = function (projectName){
        const object = {};
        object.projectName = projectName;
        object.projectContent = [];
        return(object);
    }

    const addTodoToProjectContent = function (array, object) {
        array.push(object);
    };

    const deleteTodoFromProjectContent = function (array, position) {
        array.splice(position-1, 1);
    };

    const showProjectContent = function (array) {
        return(array);
    };

    const showEachProjectContent = function (array, position) {
        const obj = array[position];
        const title = obj.title;
        const description = obj.description;
        const priority = obj.priority;
        const dueDate = obj.dueDate;

        return{
            title,
            description,
            priority,
            dueDate
        }

        /* return (`${title}  ${description}  ${priority}  ${dueDate}`); */
    };

    const clearProjectContent = function (array) {
        for (let i = array.length+1; i > array.length; i--) {
            array.pop();
        }
        return(array);
    };
    
    return {
        createProject,
        addTodoToProjectContent,
        deleteTodoFromProjectContent,
        showProjectContent,
        showEachProjectContent,
        clearProjectContent
    };
    
})();

export{projectModule};