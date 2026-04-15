import { appModule } from "./app.js";

const uiModule = (function () {

    const getHtmlNodes = {
        newProjectBTN : document.querySelector("#newProjectBTN"),

        projectSectionDefault : document.querySelector("#projectSectionDefault"),
        projectSectionOthers : document.querySelector("#projectSectionOthers"),
        projectSectionCreateBTNDiv : document.querySelector("#projectSectionCreateBTNDiv"),

        todoSectionInnerDiv : document.querySelector("#todoSectionInnerDiv"),
        todoDetailDiv : document.querySelector("#todoDetailDiv"),
        formSectionInnerDiv : document.querySelector("#formSectionInnerDiv"),

        title : document.querySelector("#title"),
        description : document.querySelector("#description"),
        priority : document.querySelector("#priority"),
        dueDate : document.querySelector("#dueDate"),
    };

    const createProjectForm = function () {
        getHtmlNodes.newProjectBTN.addEventListener("click", function () {
            getHtmlNodes.formSectionInnerDiv.replaceChildren();
            getHtmlNodes.todoSectionInnerDiv.replaceChildren();
            getHtmlNodes.title.textContent = "";
            getHtmlNodes.description.textContent = "";
            getHtmlNodes.priority.textContent = "";
            getHtmlNodes.dueDate.textContent = "";
            const projectNameLabel = document.createElement("label");
            const br1 = document.createElement("br");
            const projectNameInput = document.createElement("input");
            const br2 = document.createElement("br");
            const projectNameCreateBTN = document.createElement("button");
            const br3 = document.createElement("br");
            const projectNameCancelBTN = document.createElement("button");

            projectNameLabel.textContent = "Project Name:";
            projectNameCreateBTN.textContent = "Create";
            projectNameCancelBTN.textContent = "Cancel";

            const storage = appModule.getStorage();
            const storageItem = storage.getItem("storageOverall");
            const parsify = JSON.parse(storageItem);

            projectNameCreateBTN.addEventListener("click", function () {
                const storageItemKey = "storageOverall";
                const projectName = projectNameInput.value;
                const projectObject = appModule.createProject(projectName);

                projectNameInput.value = "";
                appModule.pushItemToArray(parsify, projectObject);

                const stringify = JSON.stringify(parsify);
                appModule.setStorageItem(storageItemKey, stringify);
                console.log(storage);

                getHtmlNodes.todoSectionInnerDiv.replaceChildren();
                getHtmlNodes.title.textContent = "";
                getHtmlNodes.description.textContent = "";
                getHtmlNodes.priority.textContent = "";
                getHtmlNodes.dueDate.textContent = "";
                getHtmlNodes.todoSectionInnerDiv.textContent = `You Have Added "${projectName}" As A New project`;

                const projectNameBigDiv = document.createElement("div");
                const projectNameDiv = document.createElement("div");
                const projectNameDivDeleteBTN = document.createElement("button");

                projectNameDivDeleteBTN.textContent = "Delete";
                projectNameDivDeleteBTN.className = "projectNameDivDeleteBTN";
                projectNameBigDiv.className = "projectNameBigDiv";
                projectNameDiv.className = "projectNameDiv";
                projectNameDiv.textContent = projectName;

                projectNameDiv.addEventListener("click", function () {
                    getHtmlNodes.formSectionInnerDiv.replaceChildren();
                    getHtmlNodes.title.textContent = "";
                    getHtmlNodes.description.textContent = "";
                    getHtmlNodes.priority.textContent = "";
                    getHtmlNodes.dueDate.textContent = "";

                    const projectNameLabel = document.createElement("label");
                    const br11 = document.createElement("br");
                    const projectNameInput = document.createElement("input");
                    const br22 = document.createElement("br");
                    const todoTitleLabel = document.createElement("label");
                    const br1 = document.createElement("br");
                    const todoTitleInput = document.createElement("input");
                    const br2 = document.createElement("br");
                    const todoDescriptionLabel = document.createElement("label");
                    const br3 = document.createElement("br");
                    const todoDescriptionInput = document.createElement("textarea");
                    const br4 = document.createElement("br");
                    const todoPriorityLabel = document.createElement("label");
                    const br5 = document.createElement("br");
                    const todoPriorityInput = document.createElement("select");
                    const todoPriorityInputOption1 = document.createElement("option");
                    const todoPriorityInputOption2 = document.createElement("option");
                    const todoPriorityInputOption3 = document.createElement("option");
                    const br6 = document.createElement("br");
                    const todoDueDateLabel = document.createElement("label");
                    const br7 = document.createElement("br");
                    const todoDueDateInput = document.createElement("input");
                    const br8 = document.createElement("br");
                    const todoAddBTN = document.createElement("button");
                    const br9 = document.createElement("br");
                    const todoCancelBTN = document.createElement("button");

                    projectNameLabel.textContent = "Project Name:";
                    projectNameInput.value = projectName;
                    todoTitleLabel.textContent = "Title:";
                    todoDescriptionLabel.textContent = "Description:";

                    todoPriorityLabel.textContent = "Priority:";
                    todoPriorityInputOption1.textContent = "High";
                    todoPriorityInputOption2.textContent = "Medium";
                    todoPriorityInputOption3.textContent = "Low";

                    todoPriorityInput.addEventListener("click", function (e) {
                        if (todoPriorityInput.value === "High") {
                            todoPriorityInput.style.borderColor = "red";
                            todoPriorityInput.style.color = "red";
                        }
                        else if (todoPriorityInput.value === "Medium") {
                            todoPriorityInput.style.borderColor = "orange";
                            todoPriorityInput.style.color = "orange";
                        }
                        else if (todoPriorityInput.value === "Low") {
                            todoPriorityInput.style.borderColor = "green";
                            todoPriorityInput.style.color = "green";
                        }
                    })

                    todoDueDateLabel.textContent = "Due Date:";
                    todoDueDateInput.setAttribute("type", "datetime-local");

                    todoAddBTN.textContent = "Add Todo";
                    todoCancelBTN.textContent = "Cancel";

                    todoCancelBTN.addEventListener("click", function () {
                        getHtmlNodes.formSectionInnerDiv.textContent = "You Did Not Add Any TODO...";
                    });

                    todoAddBTN.addEventListener("click", function () {
                        const projectName = projectNameInput.value;
                        const title = todoTitleInput.value;
                        const description = todoDescriptionInput.value;
                        const priority = todoPriorityInput.value;
                        const dueDate = todoDueDateInput.value;

                        const todo = appModule.createTodo(title, description, priority, dueDate);
                        
                        for (const key in parsify) {
                            if (projectName === parsify[key].projectName) {
                                appModule.addTodoToProject(parsify[key].projectContent, todo);
                                console.log(parsify);
                                const stringify = JSON.stringify(parsify);
                                console.log(stringify);
                                storage.setItem(storageItemKey, stringify);

                                todoTitleInput.value = "";
                                todoDescriptionInput.value = "";
                                todoPriorityInput.value = "";
                                todoDueDateInput.value = "";

                                getHtmlNodes.todoSectionInnerDiv.textContent = `"${title}" todo has been added to ${projectName}`;
                            }
                        }
                    });

                    todoPriorityInput.append(
                        todoPriorityInputOption1,
                        todoPriorityInputOption2,
                        todoPriorityInputOption3
                    )

                    getHtmlNodes.formSectionInnerDiv.append(
                        projectNameLabel, br11, projectNameInput, br22,
                        todoTitleLabel, br1, todoTitleInput, br2,
                        todoDescriptionLabel, br3, todoDescriptionInput, br4,
                        todoPriorityLabel, br5, todoPriorityInput, br6,
                        todoDueDateLabel, br7, todoDueDateInput, br8,
                        todoAddBTN, br9, todoCancelBTN,
                    );

                    getHtmlNodes.todoSectionInnerDiv.replaceChildren();
                    for (const key in parsify) {
                        const index = parsify.indexOf(parsify[key]);
                        if (projectName === parsify[index].projectName) {
                            for (const indexX in parsify[index].projectContent) {
                                const todoBigDiv = document.createElement("div");
                                const todoDiv = document.createElement("div");
                                const todoDivBTN = document.createElement("button");
                                todoDiv.className = "todoDiv";
                                todoBigDiv.className = "todoBigDiv";
                                todoDivBTN.className = "todoDivBTN";
                                todoDivBTN.textContent = "Delete";
                                todoDiv.textContent = parsify[index].projectContent[indexX].title;
                                todoBigDiv.append(todoDiv, todoDivBTN);
                                getHtmlNodes.todoSectionInnerDiv.append(todoBigDiv);

                                todoDiv.addEventListener("click", function () {
                                    for (const key in parsify[index].projectContent[indexX]) {
                                        getHtmlNodes.title.textContent = parsify[index].projectContent[indexX].title;
                                        getHtmlNodes.description.textContent = parsify[index].projectContent[indexX].description;
                                        getHtmlNodes.priority.textContent = "Task Priority Is: " + parsify[index].projectContent[indexX].priority;
                                        getHtmlNodes.dueDate.textContent = parsify[index].projectContent[indexX].dueDate;

                                        if (parsify[index].projectContent[indexX].priority === "High") {
                                            getHtmlNodes.priority.style.color = "red";
                                        }
                                        else if (parsify[index].projectContent[indexX].priority === "Medium") {
                                            getHtmlNodes.priority.style.color = "orange";
                                        }
                                        else {
                                            getHtmlNodes.priority.style.color = "green";
                                        }
                                    }
                                });

                                todoDivBTN.addEventListener("click", function () {
                                    for (let i = 0; i < storage.length; i++) {
                                        if (storage.key(i) === storageItemKey) {
                                            const retrieved = storage.getItem(storage.key(i));
                                            const parsifyY = JSON.parse(retrieved);
                                            
                                            for (let i = 0; i < parsifyY.length; i++) {
                                                for (let j = 0; j < parsifyY[i].projectContent.length; j++) {
                                                    const index = j;
                                                    if (parsifyY[i].projectContent[j].title === todoDiv.textContent) {
                                                        parsifyY[i].projectContent.splice(index, 1);
                                                        const stringifyY = JSON.stringify(parsifyY);
                                                        storage.setItem(storageItemKey, stringifyY);
                                                        console.log(storage);
                                                        getHtmlNodes.todoSectionInnerDiv.removeChild(todoBigDiv);
                                                        getHtmlNodes.title.textContent = "";
                                                        getHtmlNodes.description.textContent = "";
                                                        getHtmlNodes.priority.textContent = "";
                                                        getHtmlNodes.dueDate.textContent = "";
                                                    }
                                                
                                                }
                                            }
                                        }
                                    }
                                });
                            }
                        }
                    }
                });

                projectNameBigDiv.append(projectNameDiv, projectNameDivDeleteBTN);
                getHtmlNodes.projectSectionOthers.append(projectNameBigDiv);
            });

            projectNameCancelBTN.addEventListener("click", function () {
                getHtmlNodes.formSectionInnerDiv.textContent = "THANK YOU FOR YOUR TIME\nPERHARPS TWAS A MISTAKE.\nHA..HA..HAAAA!!!!";
            });

            getHtmlNodes.formSectionInnerDiv.append(projectNameLabel, br1, projectNameInput, br2, projectNameCreateBTN, br3, projectNameCancelBTN);
        })
    };
    
    const displayDefaultProject = function () {
        const storage = appModule.getStorage();
        const storageItemKey = "storageOverall";
        const storageOverall = appModule.getStorageOverallProjectArray();

        if (storage.getItem(storageItemKey) === null) {

            const projectNameDiv = document.createElement("div");
            const createProjectBTNDiv = document.createElement("div");
            const createProjectBTN = document.createElement("button");

            const defaultProject = appModule.createProject("DEFAULT PROJECT");
            const projectName = defaultProject.projectName;
            const defaultTodo = appModule.createTodo("Personal", "Having My Quiet Time For God Having My Quiet Time For God Having My Quiet Time For God", "High", "September 1st");
            const projectContent = defaultProject.projectContent;
            appModule.addTodoToProject(projectContent, defaultTodo);
            appModule.pushItemToArray(storageOverall, defaultProject);

            const stringify = JSON.stringify(storageOverall);
            storage.setItem(storageItemKey, stringify);

            const retrivedDefaultProject = storage.getItem(storageItemKey);
            const parsify = JSON.parse(retrivedDefaultProject);
            const storageProjectName = parsify[0].projectName;

            projectNameDiv.className = "defaultProjectDiv";
            projectNameDiv.textContent = storageProjectName;
            createProjectBTNDiv.className = "createProjectBTNDiv";
            createProjectBTN.className = "createProjectBTN";
            createProjectBTN.textContent = "+ New Project";

            projectNameDiv.addEventListener("click", function () {
                getHtmlNodes.todoSectionInnerDiv.replaceChildren();
                getHtmlNodes.title.textContent = "";
                getHtmlNodes.description.textContent = "";
                getHtmlNodes.priority.textContent = "";
                getHtmlNodes.dueDate.textContent = "";

                for (const index in parsify[0].projectContent) {
                    
                    const todoDefaultDiv = document.createElement("div");
                    todoDefaultDiv.className = "todoDefaultDiv"
                    todoDefaultDiv.textContent = parsify[0].projectContent[index].title;
                    getHtmlNodes.todoSectionInnerDiv.appendChild(todoDefaultDiv);

                    todoDefaultDiv.addEventListener("click", function () {
                        for (const key in parsify[0].projectContent[index]) {
                            getHtmlNodes.title.textContent = parsify[0].projectContent[index].title;
                            getHtmlNodes.description.textContent = parsify[0].projectContent[index].description;
                            getHtmlNodes.priority.textContent = parsify[0].projectContent[index].priority;
                            getHtmlNodes.dueDate.textContent = parsify[0].projectContent[index].dueDate;

                            if (parsify[0].projectContent[index].priority === "High") {
                                getHtmlNodes.priority.style.color = "red";
                            }
                            else if (parsify[0].projectContent[index].priority === "Medium") {
                                getHtmlNodes.priority.style.color = "orange";
                            }
                            else {
                                getHtmlNodes.priority.style.color = "green";
                            }
                        }
                    });
                }
            });

            createProjectBTN.addEventListener("click", function () {
                getHtmlNodes.formSectionInnerDiv.replaceChildren();
                getHtmlNodes.todoSectionInnerDiv.replaceChildren();
                getHtmlNodes.title.textContent = "";
                getHtmlNodes.description.textContent = "";
                getHtmlNodes.priority.textContent = "";
                getHtmlNodes.dueDate.textContent = "";
                const projectNameLabel = document.createElement("label");
                const br1 = document.createElement("br");
                const projectNameInput = document.createElement("input");
                const br2 = document.createElement("br");
                const projectNameCreateBTN = document.createElement("button");
                const br3 = document.createElement("br");
                const projectNameCancelBTN = document.createElement("button");

                projectNameLabel.textContent = "Project Name:";
                projectNameCreateBTN.textContent = "Create";
                projectNameCancelBTN.textContent = "Cancel";

                const storage = appModule.getStorage();
                const storageItem = storage.getItem("storageOverall");
                const parsify = JSON.parse(storageItem);

                projectNameCreateBTN.addEventListener("click", function () {
                    const storageItemKey = "storageOverall";
                    const projectName = projectNameInput.value;
                    const projectObject = appModule.createProject(projectName);

                    projectNameInput.value = "";
                    appModule.pushItemToArray(parsify, projectObject);

                    const stringify = JSON.stringify(parsify);
                    appModule.setStorageItem(storageItemKey, stringify);
                    console.log(storage);

                    getHtmlNodes.todoSectionInnerDiv.replaceChildren();
                    getHtmlNodes.title.textContent = "";
                    getHtmlNodes.description.textContent = "";
                    getHtmlNodes.priority.textContent = "";
                    getHtmlNodes.dueDate.textContent = "";
                    getHtmlNodes.todoSectionInnerDiv.textContent = `You Have Added "${projectName}" As A New project`;

                    const projectNameBigDiv = document.createElement("div");
                    const projectNameDiv = document.createElement("div");
                    const projectNameDivDeleteBTN = document.createElement("button");

                    projectNameDivDeleteBTN.textContent = "Delete";
                    projectNameDivDeleteBTN.className = "projectNameDivDeleteBTN";
                    projectNameBigDiv.className = "projectNameBigDiv";
                    projectNameDiv.className = "projectNameDiv";
                    projectNameDiv.textContent = projectName;

                    projectNameDiv.addEventListener("click", function () {
                        getHtmlNodes.formSectionInnerDiv.replaceChildren();
                        getHtmlNodes.title.textContent = "";
                        getHtmlNodes.description.textContent = "";
                        getHtmlNodes.priority.textContent = "";
                        getHtmlNodes.dueDate.textContent = "";

                        const projectNameLabel = document.createElement("label");
                        const br11 = document.createElement("br");
                        const projectNameInput = document.createElement("input");
                        const br22 = document.createElement("br");
                        const todoTitleLabel = document.createElement("label");
                        const br1 = document.createElement("br");
                        const todoTitleInput = document.createElement("input");
                        const br2 = document.createElement("br");
                        const todoDescriptionLabel = document.createElement("label");
                        const br3 = document.createElement("br");
                        const todoDescriptionInput = document.createElement("textarea");
                        const br4 = document.createElement("br");
                        const todoPriorityLabel = document.createElement("label");
                        const br5 = document.createElement("br");
                        const todoPriorityInput = document.createElement("select");
                        const todoPriorityInputOption1 = document.createElement("option");
                        const todoPriorityInputOption2 = document.createElement("option");
                        const todoPriorityInputOption3 = document.createElement("option");
                        const br6 = document.createElement("br");
                        const todoDueDateLabel = document.createElement("label");
                        const br7 = document.createElement("br");
                        const todoDueDateInput = document.createElement("input");
                        const br8 = document.createElement("br");
                        const todoAddBTN = document.createElement("button");
                        const br9 = document.createElement("br");
                        const todoCancelBTN = document.createElement("button");

                        projectNameLabel.textContent = "Project Name:";
                        projectNameInput.value = projectName;
                        todoTitleLabel.textContent = "Title:";
                        todoDescriptionLabel.textContent = "Description:";

                        todoPriorityLabel.textContent = "Priority:";
                        todoPriorityInputOption1.textContent = "High";
                        todoPriorityInputOption2.textContent = "Medium";
                        todoPriorityInputOption3.textContent = "Low";

                        todoPriorityInput.addEventListener("click", function (e) {
                            if (todoPriorityInput.value === "High") {
                                todoPriorityInput.style.borderColor = "red";
                                todoPriorityInput.style.color = "red";
                            }
                            else if (todoPriorityInput.value === "Medium") {
                                todoPriorityInput.style.borderColor = "orange";
                                todoPriorityInput.style.color = "orange";
                            }
                            else if (todoPriorityInput.value === "Low") {
                                todoPriorityInput.style.borderColor = "green";
                                todoPriorityInput.style.color = "green";
                            }
                        })

                        todoDueDateLabel.textContent = "Due Date:";
                        todoDueDateInput.setAttribute("type", "datetime-local");

                        todoAddBTN.textContent = "Add Todo";
                        todoCancelBTN.textContent = "Cancel";

                        todoCancelBTN.addEventListener("click", function () {
                            getHtmlNodes.formSectionInnerDiv.textContent = "You Did Not Add Any TODO...";
                        });

                        todoAddBTN.addEventListener("click", function () {
                            const projectName = projectNameInput.value;
                            const title = todoTitleInput.value;
                            const description = todoDescriptionInput.value;
                            const priority = todoPriorityInput.value;
                            const dueDate = todoDueDateInput.value;

                            const todo = appModule.createTodo(title, description, priority, dueDate);
                            
                            for (const key in parsify) {
                                if (projectName === parsify[key].projectName) {
                                    appModule.addTodoToProject(parsify[key].projectContent, todo);
                                    console.log(parsify);
                                    const stringify = JSON.stringify(parsify);
                                    console.log(stringify);
                                    storage.setItem(storageItemKey, stringify);

                                    todoTitleInput.value = "";
                                    todoDescriptionInput.value = "";
                                    todoPriorityInput.value = "";
                                    todoDueDateInput.value = "";
                                    getHtmlNodes.todoSectionInnerDiv.textContent = `"${title}" todo has been added to ${projectName}`;
                                }
                            }
                        });

                        todoPriorityInput.append(
                            todoPriorityInputOption1,
                            todoPriorityInputOption2,
                            todoPriorityInputOption3
                        )

                        getHtmlNodes.formSectionInnerDiv.append(
                            projectNameLabel, br11, projectNameInput, br22,
                            todoTitleLabel, br1, todoTitleInput, br2,
                            todoDescriptionLabel, br3, todoDescriptionInput, br4,
                            todoPriorityLabel, br5, todoPriorityInput, br6,
                            todoDueDateLabel, br7, todoDueDateInput, br8,
                            todoAddBTN, br9, todoCancelBTN,
                        );

                        getHtmlNodes.todoSectionInnerDiv.replaceChildren();
                        for (const key in parsify) {
                            const index = parsify.indexOf(parsify[key]);
                            if (projectName === parsify[index].projectName) {
                                for (const indexX in parsify[index].projectContent) {
                                    const todoBigDiv = document.createElement("div");
                                    const todoDiv = document.createElement("div");
                                    const todoDivBTN = document.createElement("button");
                                    todoDiv.className = "todoDiv";
                                    todoBigDiv.className = "todoBigDiv";
                                    todoDivBTN.className = "todoDivBTN";
                                    todoDivBTN.textContent = "Delete";
                                    todoDiv.textContent = parsify[index].projectContent[indexX].title;
                                    todoBigDiv.append(todoDiv, todoDivBTN);
                                    getHtmlNodes.todoSectionInnerDiv.append(todoBigDiv);

                                    todoDiv.addEventListener("click", function () {
                                        for (const key in parsify[index].projectContent[indexX]) {
                                            getHtmlNodes.title.textContent = parsify[index].projectContent[indexX].title;
                                            getHtmlNodes.description.textContent = parsify[index].projectContent[indexX].description;
                                            getHtmlNodes.priority.textContent = "Task Priority Is: " + parsify[index].projectContent[indexX].priority;
                                            getHtmlNodes.dueDate.textContent = parsify[index].projectContent[indexX].dueDate;

                                            if (parsify[index].projectContent[indexX].priority === "High") {
                                                getHtmlNodes.priority.style.color = "red";
                                            }
                                            else if (parsify[index].projectContent[indexX].priority === "Medium") {
                                                getHtmlNodes.priority.style.color = "orange";
                                            }
                                            else {
                                                getHtmlNodes.priority.style.color = "green";
                                            }
                                        }
                                    });

                                    todoDivBTN.addEventListener("click", function () {
                                        for (let i = 0; i < storage.length; i++) {
                                            if (storage.key(i) === storageItemKey) {
                                                const retrieved = storage.getItem(storage.key(i));
                                                const parsifyY = JSON.parse(retrieved);
                                                
                                                for (let i = 0; i < parsifyY.length; i++) {
                                                    for (let j = 0; j < parsifyY[i].projectContent.length; j++) {
                                                            const index = j;
                                                        if (parsifyY[i].projectContent[j].title === todoDiv.textContent) {
                                                            parsifyY[i].projectContent.splice(index, 1);
                                                            const stringifyY = JSON.stringify(parsifyY);
                                                            storage.setItem(storageItemKey, stringifyY);
                                                            console.log(storage);
                                                            getHtmlNodes.todoSectionInnerDiv.removeChild(todoBigDiv);
                                                            getHtmlNodes.title.textContent = "";
                                                            getHtmlNodes.description.textContent = "";
                                                            getHtmlNodes.priority.textContent = "";
                                                            getHtmlNodes.dueDate.textContent = "";
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    });
                                }
                            }
                        }
                    });

                    projectNameDivDeleteBTN.addEventListener("click", function () {
                        for (let i = 0; i < storage.length; i++) {
                            if (storage.key(i) === storageItemKey) {
                                const retrieved = storage.getItem(storage.key(i));
                                const parsifyY = JSON.parse(retrieved);
                                for (let i = 0; i < parsifyY.length; i++) {
                                    if (parsifyY[i].projectName === projectName) {
                                        const index = i;
                                        console.log(index);
                                        parsifyY.splice(index, 1);
                                        const stringifyY = JSON.stringify(parsifyY);
                                        storage.setItem(storageItemKey, stringifyY);
                                        console.log(storage);
                                        getHtmlNodes.todoSectionInnerDiv.replaceChildren();
                                        getHtmlNodes.formSectionInnerDiv.replaceChildren();
                                        getHtmlNodes.projectSectionOthers.removeChild(projectNameBigDiv);
                                        getHtmlNodes.title.textContent = "";
                                        getHtmlNodes.description.textContent = "";
                                        getHtmlNodes.priority.textContent = "";
                                        getHtmlNodes.dueDate.textContent = "";
                                    }
                                }
                            }
                        }
                    });

                    projectNameBigDiv.append(projectNameDiv, projectNameDivDeleteBTN);
                    getHtmlNodes.projectSectionOthers.append(projectNameBigDiv);
                });

                projectNameCancelBTN.addEventListener("click", function () {
                    getHtmlNodes.formSectionInnerDiv.textContent = "THANK YOU FOR YOUR TIME\nPERHARPS TWAS A MISTAKE.\nHA..HA..HAAAA!!!!";
                });

                getHtmlNodes.formSectionInnerDiv.append(projectNameLabel, br1, projectNameInput, br2, projectNameCreateBTN, br3, projectNameCancelBTN);
            });

            createProjectBTNDiv.appendChild(createProjectBTN);
            getHtmlNodes.projectSectionCreateBTNDiv.appendChild(createProjectBTNDiv);
            getHtmlNodes.projectSectionDefault.append(projectNameDiv);

            createProjectForm();
            displayOtherProject();
        }
        else{
            console.log("YIPEEEEEEEEEEEEEEEEEEE");
            const projectNameDiv = document.createElement("div");
            const createProjectBTNDiv = document.createElement("div");
            const createProjectBTN = document.createElement("button");

            const retrivedDefaultProject = storage.getItem(storageItemKey);
            const parsify = JSON.parse(retrivedDefaultProject);
            const storageProjectName = parsify[0].projectName;
            projectNameDiv.className = "defaultProjectDiv";
            projectNameDiv.textContent = storageProjectName;
            createProjectBTNDiv.className = "createProjectBTNDiv";
            createProjectBTN.className = "createProjectBTN";
            createProjectBTN.textContent = "+ New Project";

            projectNameDiv.addEventListener("click", function () {
                getHtmlNodes.todoSectionInnerDiv.replaceChildren();
                getHtmlNodes.title.textContent = "";
                getHtmlNodes.description.textContent = "";
                getHtmlNodes.priority.textContent = "";
                getHtmlNodes.dueDate.textContent = "";

                for (const index in parsify[0].projectContent) {
                    
                    const todoDefaultDiv = document.createElement("div");
                    todoDefaultDiv.className = "todoDefaultDiv"
                    todoDefaultDiv.textContent = parsify[0].projectContent[index].title;
                    getHtmlNodes.todoSectionInnerDiv.appendChild(todoDefaultDiv);

                    todoDefaultDiv.addEventListener("click", function () {
                        for (const key in parsify[0].projectContent[index]) {
                            getHtmlNodes.title.textContent = parsify[0].projectContent[index].title;
                            getHtmlNodes.description.textContent = parsify[0].projectContent[index].description;
                            getHtmlNodes.priority.textContent = parsify[0].projectContent[index].priority;
                            getHtmlNodes.dueDate.textContent = parsify[0].projectContent[index].dueDate;

                            if (parsify[0].projectContent[index].priority === "High") {
                                getHtmlNodes.priority.style.color = "red";
                            }
                            else if (parsify[0].projectContent[index].priority === "Medium") {
                                getHtmlNodes.priority.style.color = "orange";
                            }
                            else {
                                getHtmlNodes.priority.style.color = "green";
                            }
                        }
                    });
                }
            });

            createProjectBTN.addEventListener("click", function () {
                getHtmlNodes.formSectionInnerDiv.replaceChildren();
                getHtmlNodes.todoSectionInnerDiv.replaceChildren();
                getHtmlNodes.title.textContent = "";
                getHtmlNodes.description.textContent = "";
                getHtmlNodes.priority.textContent = "";
                getHtmlNodes.dueDate.textContent = "";
                const projectNameLabel = document.createElement("label");
                const br1 = document.createElement("br");
                const projectNameInput = document.createElement("input");
                const br2 = document.createElement("br");
                const projectNameCreateBTN = document.createElement("button");
                const br3 = document.createElement("br");
                const projectNameCancelBTN = document.createElement("button");

                projectNameLabel.textContent = "Project Name:";
                projectNameCreateBTN.textContent = "Create";
                projectNameCancelBTN.textContent = "Cancel";

                const storage = appModule.getStorage();
                const storageItem = storage.getItem("storageOverall");
                const parsify = JSON.parse(storageItem);

                projectNameCreateBTN.addEventListener("click", function () {
                    const storageItemKey = "storageOverall";
                    const projectName = projectNameInput.value;
                    const projectObject = appModule.createProject(projectName);

                    projectNameInput.value = "";
                    appModule.pushItemToArray(parsify, projectObject);

                    const stringify = JSON.stringify(parsify);
                    appModule.setStorageItem(storageItemKey, stringify);
                    console.log(storage);

                    getHtmlNodes.todoSectionInnerDiv.replaceChildren();
                    getHtmlNodes.title.textContent = "";
                    getHtmlNodes.description.textContent = "";
                    getHtmlNodes.priority.textContent = "";
                    getHtmlNodes.dueDate.textContent = "";
                    getHtmlNodes.todoSectionInnerDiv.textContent = `You Have Added "${projectName}" As A New project`;

                    const projectNameBigDiv = document.createElement("div");
                    const projectNameDiv = document.createElement("div");
                    const projectNameDivDeleteBTN = document.createElement("button");

                    projectNameDivDeleteBTN.textContent = "Delete";
                    projectNameDivDeleteBTN.className = "projectNameDivDeleteBTN";
                    projectNameBigDiv.className = "projectNameBigDiv";
                    projectNameDiv.className = "projectNameDiv";
                    projectNameDiv.textContent = projectName;

                    projectNameDiv.addEventListener("click", function () {
                        getHtmlNodes.formSectionInnerDiv.replaceChildren();
                        getHtmlNodes.title.textContent = "";
                        getHtmlNodes.description.textContent = "";
                        getHtmlNodes.priority.textContent = "";
                        getHtmlNodes.dueDate.textContent = "";

                        const projectNameLabel = document.createElement("label");
                        const br11 = document.createElement("br");
                        const projectNameInput = document.createElement("input");
                        const br22 = document.createElement("br");
                        const todoTitleLabel = document.createElement("label");
                        const br1 = document.createElement("br");
                        const todoTitleInput = document.createElement("input");
                        const br2 = document.createElement("br");
                        const todoDescriptionLabel = document.createElement("label");
                        const br3 = document.createElement("br");
                        const todoDescriptionInput = document.createElement("textarea");
                        const br4 = document.createElement("br");
                        const todoPriorityLabel = document.createElement("label");
                        const br5 = document.createElement("br");
                        const todoPriorityInput = document.createElement("select");
                        const todoPriorityInputOption1 = document.createElement("option");
                        const todoPriorityInputOption2 = document.createElement("option");
                        const todoPriorityInputOption3 = document.createElement("option");
                        const br6 = document.createElement("br");
                        const todoDueDateLabel = document.createElement("label");
                        const br7 = document.createElement("br");
                        const todoDueDateInput = document.createElement("input");
                        const br8 = document.createElement("br");
                        const todoAddBTN = document.createElement("button");
                        const br9 = document.createElement("br");
                        const todoCancelBTN = document.createElement("button");

                        projectNameLabel.textContent = "Project Name:";
                        projectNameInput.value = projectName;
                        todoTitleLabel.textContent = "Title:";
                        todoDescriptionLabel.textContent = "Description:";

                        todoPriorityLabel.textContent = "Priority:";
                        todoPriorityInputOption1.textContent = "High";
                        todoPriorityInputOption2.textContent = "Medium";
                        todoPriorityInputOption3.textContent = "Low";

                        todoPriorityInput.addEventListener("click", function (e) {
                            if (todoPriorityInput.value === "High") {
                                todoPriorityInput.style.borderColor = "red";
                                todoPriorityInput.style.color = "red";
                            }
                            else if (todoPriorityInput.value === "Medium") {
                                todoPriorityInput.style.borderColor = "orange";
                                todoPriorityInput.style.color = "orange";
                            }
                            else if (todoPriorityInput.value === "Low") {
                                todoPriorityInput.style.borderColor = "green";
                                todoPriorityInput.style.color = "green";
                            }
                        })

                        todoDueDateLabel.textContent = "Due Date:";
                        todoDueDateInput.setAttribute("type", "datetime-local");

                        todoAddBTN.textContent = "Add Todo";
                        todoCancelBTN.textContent = "Cancel";

                        todoCancelBTN.addEventListener("click", function () {
                            getHtmlNodes.formSectionInnerDiv.textContent = "You Did Not Add Any TODO...";
                        });

                        todoAddBTN.addEventListener("click", function () {
                            const projectName = projectNameInput.value;
                            const title = todoTitleInput.value;
                            const description = todoDescriptionInput.value;
                            const priority = todoPriorityInput.value;
                            const dueDate = todoDueDateInput.value;

                            const todo = appModule.createTodo(title, description, priority, dueDate);
                            
                            for (const key in parsify) {
                                if (projectName === parsify[key].projectName) {
                                    appModule.addTodoToProject(parsify[key].projectContent, todo);
                                    console.log(parsify);
                                    const stringify = JSON.stringify(parsify);
                                    console.log(stringify);
                                    storage.setItem(storageItemKey, stringify);

                                    todoTitleInput.value = "";
                                    todoDescriptionInput.value = "";
                                    todoPriorityInput.value = "";
                                    todoDueDateInput.value = "";
                                    getHtmlNodes.todoSectionInnerDiv.textContent = `"${title}" todo has been added to ${projectName}`;
                                }
                            }
                        });

                        todoPriorityInput.append(
                            todoPriorityInputOption1,
                            todoPriorityInputOption2,
                            todoPriorityInputOption3
                        )

                        getHtmlNodes.formSectionInnerDiv.append(
                            projectNameLabel, br11, projectNameInput, br22,
                            todoTitleLabel, br1, todoTitleInput, br2,
                            todoDescriptionLabel, br3, todoDescriptionInput, br4,
                            todoPriorityLabel, br5, todoPriorityInput, br6,
                            todoDueDateLabel, br7, todoDueDateInput, br8,
                            todoAddBTN, br9, todoCancelBTN,
                        );

                        getHtmlNodes.todoSectionInnerDiv.replaceChildren();
                        for (const key in parsify) {
                            const index = parsify.indexOf(parsify[key]);
                            if (projectName === parsify[index].projectName) {
                                for (const indexX in parsify[index].projectContent) {
                                    const todoBigDiv = document.createElement("div");
                                    const todoDiv = document.createElement("div");
                                    const todoDivBTN = document.createElement("button");
                                    todoDiv.className = "todoDiv";
                                    todoBigDiv.className = "todoBigDiv";
                                    todoDivBTN.className = "todoDivBTN";
                                    todoDivBTN.textContent = "Delete";
                                    todoDiv.textContent = parsify[index].projectContent[indexX].title;
                                    todoBigDiv.append(todoDiv, todoDivBTN);
                                    getHtmlNodes.todoSectionInnerDiv.append(todoBigDiv);

                                    todoDiv.addEventListener("click", function () {
                                        for (const key in parsify[index].projectContent[indexX]) {
                                            getHtmlNodes.title.textContent = parsify[index].projectContent[indexX].title;
                                            getHtmlNodes.description.textContent = parsify[index].projectContent[indexX].description;
                                            getHtmlNodes.priority.textContent = "Task Priority Is: " + parsify[index].projectContent[indexX].priority;
                                            getHtmlNodes.dueDate.textContent = parsify[index].projectContent[indexX].dueDate;

                                            if (parsify[index].projectContent[indexX].priority === "High") {
                                                getHtmlNodes.priority.style.color = "red";
                                            }
                                            else if (parsify[index].projectContent[indexX].priority === "Medium") {
                                                getHtmlNodes.priority.style.color = "orange";
                                            }
                                            else {
                                                getHtmlNodes.priority.style.color = "green";
                                            }
                                        }
                                    });

                                    todoDivBTN.addEventListener("click", function () {
                                        for (let i = 0; i < storage.length; i++) {
                                            if (storage.key(i) === storageItemKey) {
                                                const retrieved = storage.getItem(storage.key(i));
                                                const parsifyY = JSON.parse(retrieved);
                                                
                                                for (let i = 0; i < parsifyY.length; i++) {
                                                    for (let j = 0; j < parsifyY[i].projectContent.length; j++) {
                                                            const index = j;
                                                        if (parsifyY[i].projectContent[j].title === todoDiv.textContent) {
                                                            parsifyY[i].projectContent.splice(index, 1);
                                                            const stringifyY = JSON.stringify(parsifyY);
                                                            storage.setItem(storageItemKey, stringifyY);
                                                            console.log(storage);
                                                            getHtmlNodes.todoSectionInnerDiv.removeChild(todoBigDiv);
                                                            getHtmlNodes.title.textContent = "";
                                                            getHtmlNodes.description.textContent = "";
                                                            getHtmlNodes.priority.textContent = "";
                                                            getHtmlNodes.dueDate.textContent = "";
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    });
                                }
                            }
                        }
                    });

                    projectNameDivDeleteBTN.addEventListener("click", function () {
                        for (let i = 0; i < storage.length; i++) {
                            if (storage.key(i) === storageItemKey) {
                                const retrieved = storage.getItem(storage.key(i));
                                const parsifyY = JSON.parse(retrieved);
                                for (let i = 0; i < parsifyY.length; i++) {
                                    if (parsifyY[i].projectName === projectName) {
                                        const index = i;
                                        console.log(index);
                                        parsifyY.splice(index, 1);
                                        const stringifyY = JSON.stringify(parsifyY);
                                        storage.setItem(storageItemKey, stringifyY);
                                        console.log(storage);
                                        getHtmlNodes.todoSectionInnerDiv.replaceChildren();
                                        getHtmlNodes.formSectionInnerDiv.replaceChildren();
                                        getHtmlNodes.projectSectionOthers.removeChild(projectNameBigDiv);
                                        getHtmlNodes.title.textContent = "";
                                        getHtmlNodes.description.textContent = "";
                                        getHtmlNodes.priority.textContent = "";
                                        getHtmlNodes.dueDate.textContent = "";
                                    }
                                }
                            }
                        }
                    });

                    projectNameBigDiv.append(projectNameDiv, projectNameDivDeleteBTN);
                    getHtmlNodes.projectSectionOthers.append(projectNameBigDiv);
                });

                projectNameCancelBTN.addEventListener("click", function () {
                    getHtmlNodes.formSectionInnerDiv.textContent = "THANK YOU FOR YOUR TIME\nPERHARPS TWAS A MISTAKE.\nHA..HA..HAAAA!!!!";
                });

                getHtmlNodes.formSectionInnerDiv.append(projectNameLabel, br1, projectNameInput, br2, projectNameCreateBTN, br3, projectNameCancelBTN);
            });

            createProjectBTNDiv.appendChild(createProjectBTN);
            getHtmlNodes.projectSectionCreateBTNDiv.appendChild(createProjectBTNDiv);
            getHtmlNodes.projectSectionDefault.append(projectNameDiv);

            createProjectForm();
            displayOtherProject();
        }
    };

    const displayOtherProject = function () {

        const storage = appModule.getStorage();
        const storageItem = storage.getItem("storageOverall");
        const storageItemKey = "storageOverall";
        const parsify = JSON.parse(storageItem);

        for (let i = 1; i < parsify.length; i++) {
            const projectName = parsify[i].projectName;
            const projectNameBigDiv = document.createElement("div");
            const projectNameDiv = document.createElement("div");
            const projectNameDivDeleteBTN = document.createElement("button");

            projectNameDivDeleteBTN.textContent = "Delete";
            projectNameDivDeleteBTN.className = "projectNameDivDeleteBTN";
            projectNameBigDiv.className = "projectNameBigDiv";
            projectNameDiv.className = "projectNameDiv";
            projectNameDiv.textContent = projectName;

            projectNameDiv.addEventListener("click", function () {
                getHtmlNodes.formSectionInnerDiv.replaceChildren();
                getHtmlNodes.title.textContent = "";
                getHtmlNodes.description.textContent = "";
                getHtmlNodes.priority.textContent = "";
                getHtmlNodes.dueDate.textContent = "";

                const projectNameLabel = document.createElement("label");
                const br11 = document.createElement("br");
                const projectNameInput = document.createElement("input");
                const br22 = document.createElement("br");
                const todoTitleLabel = document.createElement("label");
                const br1 = document.createElement("br");
                const todoTitleInput = document.createElement("input");
                const br2 = document.createElement("br");
                const todoDescriptionLabel = document.createElement("label");
                const br3 = document.createElement("br");
                const todoDescriptionInput = document.createElement("textarea");
                const br4 = document.createElement("br");
                const todoPriorityLabel = document.createElement("label");
                const br5 = document.createElement("br");
                const todoPriorityInput = document.createElement("select");
                const todoPriorityInputOption1 = document.createElement("option");
                const todoPriorityInputOption2 = document.createElement("option");
                const todoPriorityInputOption3 = document.createElement("option");
                const br6 = document.createElement("br");
                const todoDueDateLabel = document.createElement("label");
                const br7 = document.createElement("br");
                const todoDueDateInput = document.createElement("input");
                const br8 = document.createElement("br");
                const todoAddBTN = document.createElement("button");
                const br9 = document.createElement("br");
                const todoCancelBTN = document.createElement("button");

                projectNameLabel.textContent = "Project Name:";
                projectNameInput.value = projectName;
                todoTitleLabel.textContent = "Title:";
                todoDescriptionLabel.textContent = "Description:";

                todoPriorityLabel.textContent = "Priority:";
                todoPriorityInputOption1.textContent = "High";
                todoPriorityInputOption2.textContent = "Medium";
                todoPriorityInputOption3.textContent = "Low";

                todoPriorityInput.addEventListener("click", function (e) {
                    if (todoPriorityInput.value === "High") {
                        todoPriorityInput.style.borderColor = "red";
                        todoPriorityInput.style.color = "red";
                    }
                    else if (todoPriorityInput.value === "Medium") {
                        todoPriorityInput.style.borderColor = "orange";
                        todoPriorityInput.style.color = "orange";
                    }
                    else if (todoPriorityInput.value === "Low") {
                        todoPriorityInput.style.borderColor = "green";
                        todoPriorityInput.style.color = "green";
                    }
                })

                todoDueDateLabel.textContent = "Due Date:";
                todoDueDateInput.setAttribute("type", "datetime-local");

                todoAddBTN.textContent = "Add Todo";
                todoCancelBTN.textContent = "Cancel";

                todoCancelBTN.addEventListener("click", function () {
                    getHtmlNodes.formSectionInnerDiv.textContent = "You Did Not Add Any TODO...";
                });

                todoAddBTN.addEventListener("click", function () {
                    const projectName = projectNameInput.value;
                    const title = todoTitleInput.value;
                    const description = todoDescriptionInput.value;
                    const priority = todoPriorityInput.value;
                    const dueDate = todoDueDateInput.value;

                    const todo = appModule.createTodo(title, description, priority, dueDate);
                    
                    for (const key in parsify) {
                        if (projectName === parsify[key].projectName) {
                            appModule.addTodoToProject(parsify[key].projectContent, todo);
                            console.log(parsify);
                            const stringify = JSON.stringify(parsify);
                            console.log(stringify);
                            storage.setItem(storageItemKey, stringify);

                            todoTitleInput.value = "";
                            todoDescriptionInput.value = "";
                            todoPriorityInput.value = "";
                            todoDueDateInput.value = "";
                            getHtmlNodes.todoSectionInnerDiv.textContent = `"${title}" todo has been added to ${projectName}`;
                        }
                    }
                });

                todoPriorityInput.append(
                    todoPriorityInputOption1,
                    todoPriorityInputOption2,
                    todoPriorityInputOption3
                )

                getHtmlNodes.formSectionInnerDiv.append(
                    projectNameLabel, br11, projectNameInput, br22,
                    todoTitleLabel, br1, todoTitleInput, br2,
                    todoDescriptionLabel, br3, todoDescriptionInput, br4,
                    todoPriorityLabel, br5, todoPriorityInput, br6,
                    todoDueDateLabel, br7, todoDueDateInput, br8,
                    todoAddBTN, br9, todoCancelBTN,
                );

                getHtmlNodes.todoSectionInnerDiv.replaceChildren();
                for (const key in parsify) {
                    const index = parsify.indexOf(parsify[key]);
                    if (projectName === parsify[index].projectName) {
                        for (const indexX in parsify[index].projectContent) {
                            const todoBigDiv = document.createElement("div");
                            const todoDiv = document.createElement("div");
                            const todoDivBTN = document.createElement("button");
                            todoDiv.className = "todoDiv";
                            todoBigDiv.className = "todoBigDiv";
                            todoDivBTN.className = "todoDivBTN";
                            todoDivBTN.textContent = "Delete";
                            todoDiv.textContent = parsify[index].projectContent[indexX].title;
                            todoBigDiv.append(todoDiv, todoDivBTN);
                            getHtmlNodes.todoSectionInnerDiv.append(todoBigDiv);

                            todoDiv.addEventListener("click", function () {
                                for (const key in parsify[index].projectContent[indexX]) {
                                    getHtmlNodes.title.textContent = parsify[index].projectContent[indexX].title;
                                    getHtmlNodes.description.textContent = parsify[index].projectContent[indexX].description;
                                    getHtmlNodes.priority.textContent = "Task Priority Is: " + parsify[index].projectContent[indexX].priority;
                                    getHtmlNodes.dueDate.textContent = parsify[index].projectContent[indexX].dueDate;

                                    if (parsify[index].projectContent[indexX].priority === "High") {
                                        getHtmlNodes.priority.style.color = "red";
                                    }
                                    else if (parsify[index].projectContent[indexX].priority === "Medium") {
                                        getHtmlNodes.priority.style.color = "orange";
                                    }
                                    else {
                                        getHtmlNodes.priority.style.color = "green";
                                    }
                                }
                            });

                            todoDivBTN.addEventListener("click", function () {
                                for (let i = 0; i < storage.length; i++) {
                                    if (storage.key(i) === storageItemKey) {
                                        const retrieved = storage.getItem(storage.key(i));
                                        const parsifyY = JSON.parse(retrieved);
                                        
                                        for (let i = 0; i < parsifyY.length; i++) {
                                            for (let j = 0; j < parsifyY[i].projectContent.length; j++) {
                                                    const index = j;
                                                if (parsifyY[i].projectContent[j].title === todoDiv.textContent) {
                                                    parsifyY[i].projectContent.splice(index, 1);
                                                    const stringifyY = JSON.stringify(parsifyY);
                                                    storage.setItem(storageItemKey, stringifyY);
                                                    console.log(storage);
                                                    getHtmlNodes.todoSectionInnerDiv.removeChild(todoBigDiv);
                                                    getHtmlNodes.title.textContent = "";
                                                    getHtmlNodes.description.textContent = "";
                                                    getHtmlNodes.priority.textContent = "";
                                                    getHtmlNodes.dueDate.textContent = "";
                                                }
                                            }
                                        }
                                    }
                                }
                            });
                        }
                    }
                }
            });

            projectNameDivDeleteBTN.addEventListener("click", function () {
                for (let i = 0; i < storage.length; i++) {
                    if (storage.key(i) === storageItemKey) {
                        const retrieved = storage.getItem(storage.key(i));
                        const parsifyY = JSON.parse(retrieved);
                        for (let i = 0; i < parsifyY.length; i++) {
                            if (parsifyY[i].projectName === projectName) {
                                const index = i;
                                console.log(index);
                                parsifyY.splice(index, 1);
                                const stringifyY = JSON.stringify(parsifyY);
                                storage.setItem(storageItemKey, stringifyY);
                                console.log(storage);
                                getHtmlNodes.todoSectionInnerDiv.replaceChildren();
                                getHtmlNodes.formSectionInnerDiv.replaceChildren();
                                getHtmlNodes.projectSectionOthers.removeChild(projectNameBigDiv);
                                getHtmlNodes.title.textContent = "";
                                getHtmlNodes.description.textContent = "";
                                getHtmlNodes.priority.textContent = "";
                                getHtmlNodes.dueDate.textContent = "";
                            }
                        }
                    }
                }
            });

            projectNameBigDiv.append(projectNameDiv, projectNameDivDeleteBTN);
            getHtmlNodes.projectSectionOthers.append(projectNameBigDiv);
        }
    };

    const displayProjects = function () {
        displayDefaultProject();
    };

    return{
        displayProjects
    }
})();

export{uiModule};