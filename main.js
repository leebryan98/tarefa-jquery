$(function() {

    $('ul').empty();

    $('#form-tarefas').on('submit', function(e){
        e.preventDefault();

        const novaTarefa =  $('#nova-tarefa').val();
        const novoItem = $('<li></li>');

        $(`<li>${novaTarefa}</li>`).appendTo(novoItem);
        $(novoItem).appendTo('ul');
        $('#nova-tarefa').val('');
    })

    $('#ul-text').on('click', 'li', function(){
        $(this).toggleClass('linha-riscada');
    })
});