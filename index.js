/* 
=========================================================
RELATÓRIO DE AUDITORIA (DESIGN PATTERN - SINGLETON)
Auditores: [Luana Geronute Golembewshi]

1. O que é um "Design Pattern" (Padrão de Projeto) e, especificamente, o que o padrão Singleton garante para a nossa aplicação?
R: Um Design Pattern é uma solução reutilizável para um problema recorrente na arquitetura de software. O padrão Singleton garante especificamente duas coisas.
1) que existirá apenas uma única instância de uma classe em toda a aplicação 
2) que haverá um ponto de acesso global e centralizado para essa instância. No sistema ele garantiu que todas as zonas usassem a mesma pista física.

2. O que a palavra-chave 'static' (estático) faz em uma classe JavaScript? Qual a diferença de uma variável estática para uma variável comum (this)?
R: A palavra-chave static vincula uma propriedade ou método diretamente a CLASSE ("a planta do projeto"), e não aos objetos gerados por ela. 
Uma variável comum (this) pertence a cada objeto/instância individualmente (cada um tem o seu valor próprio). Já a variável estática pertence a classe em si, 
existindo em um único lugar na memória antes mesmo de qualquer instância ser criada.

3. Como você comprova no código que 'torreSetorNorte' e 'torreSetorSul' são exatamente o mesmo objeto na memória após a correção? (Dica: tente fazer console.log(torreSetorNorte === torreSetorSul)).
R: Ao executar console.log(torreSetorNorte === torreSetorSul), o resultado impresso no terminal é true. O operador de igualdade estrita (`===`) no JavaScript verifica a referência
de memória. O retorno true comprova que torreSetorSul não criou um novo objeto, mas sim recebeu a mesma referência de memória que já estava armazenada na variável estática
torreSetorNorte.
=========================================================
*/
// SISTEMA DE COMUNICAÇÃO - CORRIGIDO COM SINGLETON

class TorreDeControle {
    static instancia;

    constructor() {
        if (TorreDeControle.instancia) {
            return TorreDeControle.instancia;
        }

        this.pistaOcupada = false;
        this.nomeDaTorre = "Torre Central " + Math.floor(Math.random() * 1000); 

        TorreDeControle.instancia = this;
    }

    autorizarPouso(codigoVoo) {
        if (this.pistaOcupada) {
            console.log(`❌ [RECUSADO] Pista ocupada! Voo ${codigoVoo} aguarde.`);
        } else {
            this.pistaOcupada = true;
            console.log(`✅ [AUTORIZADO] Voo ${codigoVoo} pousando via ${this.nomeDaTorre}.`);
        }
    }
}


let torreSetorNorte = new TorreDeControle();


let torreSetorSul = new TorreDeControle();

console.log("--- INICIANDO APROXIMAÇÃO ---");

torreSetorNorte.autorizarPouso("LATAM-100"); 


torreSetorSul.autorizarPouso("GOL-200");