//efeito de esconder formulário de cadastro
$(document).ready(function(){

    $("#botao-cadastrar").click(function(){
        //Inverte show/hide de cadastro x login
        $("#form-cadastrar").slideToggle("slow");
        $("#section-login").slideToggle("slow");

        $("#botao-cadastrar").hide();

    });

});