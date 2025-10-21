import apiRequest from './api.js'

$(() => {
  const URL = 'http://localhost:8080/students';
  var btnGet = $('#btnGet');
  var btnPost = $("#btnPost");
  var btnPut = $("#btnPut");
  var btnDelete = $("#btnDelete");

  $(btnGet).click(function (e) {
    e.preventDefault();
    $.get(URL,
      function (data) {
        showData(data)
      },
    );
  });

  $(btnPost).click(function (e) {
    e.preventDefault();
    const data = getData();
    data ?
      apiRequest(URL, 'POST', data, function (res) { console.log(res) }) : null;
  });
  $(btnPut).click(function (e) {
    e.preventDefault();
    const id = getDataPrompt();
    const data = getData();
    const idURL = URL+'?id='+id
    data ?
      apiRequest(idURL, 'PUT', data, function (res) { console.log(res) }) : null;
  });
  $(btnDelete).click(function (e) {
    e.preventDefault();
    const id = getDataPrompt();
    const idURL = URL+'?id='+id
    idURL ?
      apiRequest(idURL, 'DELETE', id, function (res) { console.log(res) }) : null;
  });
});

const showData = data => {
  let output = $('#output')
  console.log(data)
  data.forEach(i => {
    $(output).append(`<ul><li>Nome: ${i.name}</li> <li>Email: ${i.email}</li> <li>Idade: ${i.age}</li> <ul>`);
  });
}

const getData = () => {
  let name = $('#textInput').val();
  let mail = $('#emailInput').val();
  let age = $('#ageInput').val();

  if (name == '' || mail == '' || age == '') {
    alert('The input are empty');
    return;
  }
    return { 'age': age, 'email': mail, 'name': name }
}

const getDataPrompt = () => {
  let id = parseInt(prompt('Digite o id'));
  return id;
}