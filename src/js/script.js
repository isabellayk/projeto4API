//DECLARAÇÕES DOS ELEMENTOS HTML PARA O DOM
const videoElemento = document.getElementById("video");
const botaoScanear = document.getElementById("btn-texto");
const resultado = document.getElementById("saida");
const canvas = document.getElementById("canvas");

async function configurarCamera(){
    try{
        //solicita a perssao para acessar a camera do usuario
        const midia= await navigator.mediaDevices.getUserMedia({
            video:{ facingMode:"environment"},
            audio: false
        });
        videoElemento.srcObject = midia;
    }catch(erro){
        resultado.innerText = "Erro ao acessar a câmera", erro;

    }
    
}
//executa a funcao
configurarCamera();


//capturar e ler o texto 

botaoScanear.onclick = async()=>{
    //desativa o botao para evitar multiplos cliques
    botaoScanear.disable = true;
    resultado.innerText = "fazendo a leitura... aguarde";

    //captura a imagem(foto)
    const contexto = canvas.getContext("2d");

    //ajusta o tamanho do canvas interno para ser igual
    // a o video
    canvas.width = videoElemento.videoWidth;
    canvas.height = videoElemento.videoHeight;

    //desenha o frame atual
    //do video dentro do canvas

    contexto.drawImage(videoElemento,0,0,canvas,canvas.height);
    try{
        //função do tesserect
        const {data:{text}}= await Tesseract.recognize(
            canvas, //a imagem que acabou de capturar
            'por', // idioma em portugues
            {looger: m=>console.log(m)} //mostra no log
        )
        resultado.innerText = text.trim().length > 0 ? text : "Não foi possivel identificar o texto";

    }catch(erro){
        //resultado caso apresente um erro
        resultado.innerText="Erro no processamento",erro.message;
    }
    finally{
        //habilita o botão para uma nova leitura
        botaoScanear.disabled=false;
    }


}