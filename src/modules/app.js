import { todoModule } from "./todo.js";
import { projectModule } from "./project.js";
import { storageModule } from "./storage.js";

const appModule = (function () {
   
    const overallProjectArray = [];

    const getOverallProjectArray = function () {
        return(overallProjectArray);
    };

    const addProjectToOverall = function (object) {
        overallProjectArray.push(object);
    };

    const deleteProjectFromOverall = function (position) {
        overallProjectArray.splice(position-1, 1);
    };

    const deleteAllProjectFromOverall = function () {
        for (let i = 0; i < overallProjectArray.length; i++) {
            overallProjectArray.splice(i, overallProjectArray.length-1);
        }
    };

    const getStorage = function (){
        return storageModule.getStorage();
    }

    const getStorageOverallProjectArray = function (){
        return(storageModule.getStorageOverallProjectArray());
    }

    const setStorageItem = function (storageKey, storageValue){
        storageModule.setItem(storageKey, storageValue);
    }

    const getStorageItem = function (storageKey){
        storageModule.getItem(storageKey);
    }

    const pushItemToArray = function (array, object){
        storageModule.pushItem(array, object);
    }

    const createProject = function (projectName) {
        const project = projectModule.createProject(projectName);
        addProjectToOverall(project);
        return(project);
    };

    const createTodo = function (title, description, priority, dueDate) {
        const todo = todoModule.createTodo(title, description, priority, dueDate);
        return(todo);
    };

    const addTodoToProject = function (array, object) {
        projectModule.addTodoToProjectContent(array, object);
    };

    const deleteTodoFromProject = function (array, position) {
        projectModule.deleteTodoFromProjectContent(array, position);
    };

    const showAllTodosInProject = function (array) {
        const allTodos = projectModule.showProjectContent(array)
        return(allTodos);
    };

    const showEachTodosInProject = function (array, position) {
        const eachTodos = projectModule.showEachProjectContent(array, position)
        return(eachTodos);
    };

    const deleteAllTodosFromProject = function (array) {
        projectModule.clearProjectContent(array);
    };

    const showTodoTitlesInProject = function (array) {
        const arr = todoModule.getTodoTitles(array);
        return(arr);
    };

    const showTodoIdsInProject = function (array) {
        const arr = todoModule.getTodoIds(array);
        return(arr);
    };

    return{
        getOverallProjectArray,
        deleteProjectFromOverall,
        deleteAllProjectFromOverall,

        getStorage,
        getStorageOverallProjectArray,
        setStorageItem,
        getStorageItem,
        pushItemToArray,

        createProject,

        createTodo,
        addTodoToProject,
        deleteTodoFromProject,
        showAllTodosInProject,
        deleteAllTodosFromProject,
        showEachTodosInProject,
        showTodoTitlesInProject,
        showTodoIdsInProject
    }
    
})();

export{appModule};