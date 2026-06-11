// Aguarda o carregamento do documento HTML para registrar as funções
document.addEventListener('DOMContentLoaded', function() {

    // Captura os elementos do HTML que serão manipulados
    const botaoEscanear = document.getElementById('botao-escanear');
    const painelResultado = document.getElementById('painel-resultado');

    // Cria o evento que escuta o clique no botão do simulador
    botaoEscanear.addEventListener('click', function() {
        
        // Verifica se o painel está oculto analisando a classe CSS atual
        if (painelResultado.className === 'resultado-oculto') {
            
            // Ativa o resultado mudando a classe CSS
            painelResultado.className = 'resultado-visivel';
            
            // Altera o texto e a cor do botão para modo "Limpar"
            botaoEscanear.textContent = 'Limpar Consulta';
            botaoEscanear.style.backgroundColor = '#6E473B'; // Muda o botão para Marrom Terra
            
        } else {
            
            // Oculta novamente o painel mudando para a classe inicial
            painelResultado.className = 'resultado-oculto';
            
            // Restaura as configurações originais do botão
            botaoEscanear.textContent = 'Simular Leitura de QR Code';
            botaoEscanear.style.backgroundColor = '#2A5C36'; // Retorna para o Verde Folha
        }
    });

});