
$(document).ready(function(){
$("#btnLogin").click(function(){
let email=$("#email").val();
let senha=$("#senha").val();
if(email==""||senha==""){
$("#msg").text("Preencha todos os campos!");
}else{
$("#msg").text("Login realizado com sucesso!");
}
});
});
