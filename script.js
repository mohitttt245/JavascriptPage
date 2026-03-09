function onclickred(){
    const red= document.getElementById('box-1');
    red.style.backgroundColor="red";
}

function onclickblue(){
    const red= document.getElementById('box-2');
    red.style.backgroundColor="blue";
}

function onclickgreen(){
    const red= document.getElementById('box-3');
    red.style.backgroundColor="green";
}

function onclickyellow(){
    const red= document.getElementById('box-4');
    red.style.backgroundColor="yellow";
}

function headingappend(){
    let name = document.getElementById('input').value;
    document.getElementById('heading').innerText="Hello "+name;

}
