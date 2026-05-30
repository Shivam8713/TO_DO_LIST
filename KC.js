function addtask() {
    //let tasklist=document.getElementById("add task").value;
    let input = document.getElementById("taskinput").value;

    if (input) {


        let taskli = document.createElement("li");
        taskli.innerText = input;

        let listoftasks = document.getElementById("tasklist");
        console.log(listoftasks);
        listoftasks.appendChild(taskli);
        let del = document.createElement("button");

        taskli.appendChild(del);
        del.innerText = "DELETE";

        del.onclick = function () {
            taskli.remove();
        }

        let mad = document.createElement("button");
        taskli.appendChild(mad);
        mad.innerText = "MARK AS DONE";
        mad.onclick = function () {
            taskli.classList.toggle("marker");




        }



        console.log(del);

        taskli.appendChild(del);
        del.innerText = "DELETE";
        taskli.appendChild(mad);
        mad.innerText = "MARK AS DONE";
        document.getElementById("taskinput").value="";



    }
    else {
        alert("please enter a task");
    }
    document.getElementById("input").value = "";
}
